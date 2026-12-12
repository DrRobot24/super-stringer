import { Redis } from "@upstash/redis";
import { handleSchedule } from "@vercel/schedules";

// Il piano gratuito di Upstash cancella il database dopo 14 giorni senza
// comandi. Vercel Schedules lancia questa funzione ogni giorno (vedi
// "schedules" in vercel.json): scrive un timestamp e tiene attivo il
// database. E' una funzione privata, senza URL pubblico.
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const POST = handleSchedule(async (metadata) => {
  if (!REDIS_URL || !REDIS_TOKEN) {
    throw new Error("database non configurato");
  }
  const redis = new Redis({ url: REDIS_URL, token: REDIS_TOKEN });
  await redis.set("keepalive:last", metadata.scheduledAt.toISOString());
  console.log(`keepalive ${metadata.executionId} ok`);
});
