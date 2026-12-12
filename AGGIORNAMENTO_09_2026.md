# Aggiornamento banca dati: Excel 09/2026

**Data:** 12/12/2026 · **Fonte:** `public/federico genovese 09 2026.xlsx` (creato e modificato il 09/09/2026) · **Versione data.json:** 4.0-09-2026

---

## 1. Il file è chiaro?

Sì nella struttura, con qualche risposta da verificare.

| Controllo | Esito |
|---|---|
| Domande | **360**, numerate 1-360 senza buchi, 4 opzioni ciascuna |
| Struttura | regolare: 6 righe per domanda (testo, 4 opzioni, riga vuota), nessun numero fuori posto |
| Crocette | **due colonne**: C (visibile, una crocetta per domanda) e F (nelle colonne E-G nascoste, 9 domande con due crocette) |
| Colori di riga | solo decorativi: 6 colori a rotazione, 60 domande ciascuno |
| Commento | uno solo, vuoto (cella B1467, N.245) |
| Domande doppie | **N.105 = N.106** (identiche), **N.153 = N.345** (identiche, come già 292 = 333 nella vecchia banca) |

### Quale colonna è la chiave: C

- C è visibile e ha una sola crocetta per domanda; F è nascosta e in 9 domande ne ha due.
- Sulle domande rimaste uguali (o quasi) dove C e F danno risposte diverse, C coincide con la commissione del 07/09/2026 in 5 casi (N.107, 199, 202, 301, 347), F solo in 2 (N.8 e N.185, ora fra le dubbie).
- Sulle N.202 e N.347 F riporta la risposta di **prima** della commissione: F sembra un set di crocette più vecchio.

L'app usa quindi la **colonna C**. F è servita solo a segnalare i dubbi qui sotto.

---

## 2. Cosa è cambiato rispetto alla banca 3.0

La numerazione è nuova: l'Excel ha un ordine suo, con gli argomenti mescolati.

| | Domande |
|---|---:|
| Identiche alla 3.0 (testo, opzioni e risposta) | 262 |
| Riformulate (stessa domanda, opzioni o testo cambiati) | 57 |
| Nuove | 39 |
| Testo quasi uguale ma senso o crocetta cambiati | 2 |
| Con corrispondente nella 3.0 (`n_precedente`) | 312 |

Le due del penultimo rigo: la **N.104** chiede la palla che trasmette il *minore* shock (prima chiedeva il maggiore), la **N.185** è identica ma ha la crocetta su un'altra risposta. Fra le riformulate, cambiano risposta anche la **N.2** e la **N.8** (vedi §3).

Le domande nuove insistono su alcuni temi: calibri differenziati negli ibridi (N.4-7), reattività contro potenza (N.158, 166, 341, 342, 358, 360), spostamento delle corde (N.108, 293, 319), suono e frequenza delle corde (N.254, 314, 318), peso del telaio per età e genere (N.37, 132).

La vecchia N.200 (budello naturale in set da...), che aveva due crocette, ora è la **N.189** con una sola crocetta su B (12-13m): non è più dubbia.

---

## 3. Le 14 risposte da verificare

Hanno `confidenza: "Media"`: compaiono più spesso nei quiz e si allenano da sole con il filtro **"Solo da rivedere"**. In ognuna la motivazione spiega il dubbio. L'app usa sempre la risposta della colonna C.

| N. | Domanda | Colonna C (usata) | Alternativa | Perché è dubbia |
|---:|---|---|---|---|
| 2 | poliestere, modulo elastico | C: cresce con il carico | B: costante (commissione 07/09), F: A+B | cambia rispetto alla commissione |
| 8 | colore della corda e percezione | C: solo sui monofilamenti | A: sì, psicologica e reale (F) | vecchia banca e slide p.148: anche sui multi |
| 19 | ibrido, spostamento reciproco | D: potenza - controllo - durata | B: potenza - spin - confort (F) | contraddice N.18, 108, 293 e 319 |
| 37 | da che età differenziare il peso del telaio M/F | C: da 6-8-10 anni | D: post-puberale 14-16 anni (F) | la N.132 parla di età post-puberale |
| 79 | aumentare la reattività del piatto | A: corde morbide a bassa tensione | C: corde più rigide (F) | contraddice N.158, 166, 358 e 360 |
| 102 | lunghezza giusta della racchetta di un bambino | A: tocca terra | B: arriva al malleolo (F) | C e F divergono |
| 142 | funzione nodo della macchina | C: tensione finale > nominale | B: si limita la perdita (F) | contraddice N.84 e N.118 |
| 185 | umidità, "dalla maggiore alla minore" | D: kevlar → budello | C: budello → kevlar (commissione, F) | D è l'ordine inverso rispetto alla parentesi |
| 201 | cos'è il "gourmet" | C: i passacorde | D: nessuno dei precedenti (F) | refuso per "grommet" o trabocchetto? |
| 202 | la corda sagomata favorisce le rotazioni? | A: sì, morde la palla | C: non in termini assoluti (F) | contraddice N.179 |
| 235 | junior 25" alluminio con multi/syntgut | B: 16-18kg | D: 12-14kg (F) | C e F divergono |
| 241 | ibrido sagomato su tondo | B: ...aumentando la durata | A: ...a discapito della durata (F) | le opzioni differiscono solo sulla durata |
| 341 | più reattiva a parità di tensione | B: corda elastica | A: corda rigida (F) | contraddice N.342, 358 e 360 |
| 343 | per attingere alla potenza della corda | D: solo deformazione laterale | B: affondamento + laterale (F) | contraddice N.70 e N.322 |

Il blocco più importante è la **reattività**: N.79 e N.341 dicono "morbida/elastica", mentre N.342, 358 e 360 dicono "rigida". Non possono essere giuste tutte. Conviene chiarirlo prima dell'esame.

---

## 4. Refusi del file (testo lasciato com'è)

Il testo delle domande è riportato come nell'Excel, refusi compresi, così coincide con il file d'esame: "gourmet" (N.201), "PRE-STRECH" (N.109), "stattica", "diamica" e "portenza" (N.358, 360), "impartto" (N.193), "incmpleta" (N.328), "teorema di di Clock" (N.237).

---

## 5. Cosa è cambiato nel progetto

- `data.json` sostituito con la versione **4.0-09-2026**: risposte dalla colonna C, testi dall'Excel, numerazione dell'Excel.
- **Motivazioni:** riprese dalla 3.0 sulle domande invariate, con i rimandi `N.xxx` rinumerati. Riscritte su 76 domande nuove o cambiate e marcate `[Fonte: Excel 09/2026, colonna C]`. Le motivazioni nuove spiegano la risposta ufficiale in coerenza con il resto della banca: non sono state ricontrollate pagina per pagina sulle dispense.
- **Argomento** assegnato a mano alle 39 domande nuove. Nuova ripartizione: 127 / 48 / 66 / 103 / 16.
- Nuovo campo **`n_precedente`** sulle 312 domande con un corrispondente nella 3.0.
- **Progressi salvati:** al primo avvio l'app rinumera i progressi locali; i progressi cloud vengono rinumerati quando si carica il codice sync. Lo storico delle domande nuove o cambiate si perde. `api/progress.js` ora conserva il marcatore `bank`, che impedisce una doppia rinumerazione.
- Cache-buster `data.json?v=18` e `app.js?v=18`, altrimenti i browser continuerebbero a servire la banca vecchia.
