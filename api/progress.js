import { Redis } from "@upstash/redis";

// L'integrazione Vercel di Upstash inietta KV_REST_API_URL / KV_REST_API_TOKEN;
// i nomi UPSTASH_REDIS_REST_* valgono se il database e' collegato a mano.
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = REDIS_URL && REDIS_TOKEN ? new Redis({ url: REDIS_URL, token: REDIS_TOKEN }) : null;

// Messaggio d'errore che dice il tipo di guasto senza esporre host o token.
function describeError(err) {
  const msg = String((err && err.message) || "");
  if (/ENOTFOUND|EAI_AGAIN|fetch failed|ECONNREFUSED/i.test(msg)) return "database non raggiungibile";
  if (/WRONGPASS|unauthori[sz]ed|invalid.*token|401/i.test(msg)) return "credenziali database non valide";
  return "errore server";
}

// Codice sync: 2+ gruppi minuscoli separati da trattino, con cifre finali.
// Es. "tennis-corda-4821". Blocca chiavi arbitrarie / injection.
const CODE_RE = /^[a-z0-9]+(-[a-z0-9]+){1,4}$/;
const MAX_BODY_BYTES = 200 * 1024; // 200 KB: i progressi sono piccoli
const TTL_SECONDS = 60 * 60 * 24 * 365; // 1 anno; rinnovato a ogni salvataggio

function keyFor(code) {
  return "progress:" + code;
}

function isValidCode(code) {
  return typeof code === "string" && code.length >= 4 && code.length <= 60 && CODE_RE.test(code);
}

// Ripulisce il payload progressi accettando solo la forma attesa e tipi
// primitivi coercizzati. I dati sono indicizzati da un codice sync condiviso
// in chiaro: chiunque conosca il codice puo' scrivere, quindi non fidarsi mai
// del contenuto (difesa contro XSS stored / payload malevoli).
function sanitizeProgress(data) {
  const out = { perQuestion: {}, history: [] };
  // Versione della numerazione domande: senza, il client rinumererebbe di
  // nuovo progressi gia' migrati. Solo stringhe brevi e innocue.
  if (typeof data.bank === "string" && /^[\w.-]{1,40}$/.test(data.bank)) {
    out.bank = data.bank;
  }
  const pq = data.perQuestion;
  if (pq && typeof pq === "object") {
    for (const id of Object.keys(pq)) {
      if (!/^\d+$/.test(id)) continue; // gli id domanda sono numerici
      const e = pq[id];
      if (!e || typeof e !== "object") continue;
      out.perQuestion[id] = {
        seen: Math.max(0, Number(e.seen) || 0),
        wrong: Math.max(0, Number(e.wrong) || 0),
      };
    }
  }
  const hist = Array.isArray(data.history) ? data.history : [];
  for (const h of hist.slice(0, 200)) {
    if (!h || typeof h !== "object") continue;
    const ids = Array.isArray(h.ids)
      ? h.ids.map((x) => parseInt(x, 10)).filter(Number.isInteger).slice(0, 400)
      : [];
    out.history.push({
      date: typeof h.date === "string" ? h.date.slice(0, 40) : "",
      score: Number(h.score) || 0,
      total: Number(h.total) || 0,
      ids,
      timed: !!h.timed,
      timeLimitSec: Number(h.timeLimitSec) || 0,
    });
  }
  return out;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (!redis) {
    return res.status(503).json({ error: "database non configurato" });
  }

  try {
    if (req.method === "GET") {
      const code = String(req.query.code || "").trim();
      if (!isValidCode(code)) {
        return res.status(400).json({ error: "codice non valido" });
      }
      const data = await redis.get(keyFor(code));
      // Upstash deserializza automaticamente il JSON salvato come oggetto.
      return res.status(200).json({ code, data: data || null });
    }

    if (req.method === "POST") {
      const body = req.body || {};
      const code = String(body.code || "").trim();
      if (!isValidCode(code)) {
        return res.status(400).json({ error: "codice non valido" });
      }
      const rawData = body.data;
      if (rawData === undefined || rawData === null || typeof rawData !== "object") {
        return res.status(400).json({ error: "dati mancanti" });
      }
      const serialized = JSON.stringify(rawData);
      if (serialized.length > MAX_BODY_BYTES) {
        return res.status(413).json({ error: "dati troppo grandi" });
      }
      // Normalizza a forma/tipi attesi prima di persistere.
      const data = sanitizeProgress(rawData);
      await redis.set(keyFor(code), data, { ex: TTL_SECONDS });
      return res.status(200).json({ ok: true, code });
    }

    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "metodo non consentito" });
  } catch (err) {
    console.error("progress api error", err);
    return res.status(500).json({ error: describeError(err) });
  }
}
