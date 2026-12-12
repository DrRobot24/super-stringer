# Aggiornamento banca dati — Risposte definitive commissione

**Data:** 07/09/2026 · **Fonte:** `risposte_definitive_esame_tecnico.xlsx` · **Versione data.json:** 3.0-definitiva

> **Superato dalla versione 4.0** ([AGGIORNAMENTO_09_2026.md](AGGIORNAMENTO_09_2026.md)). I numeri in questo documento seguono la numerazione 3.0: il campo `n_precedente` di `data.json` dà la corrispondenza con i numeri attuali.

---

## 1. Esito del confronto

| Controllo | Risultato |
|---|---|
| Domande nel file definitivo | **360 / 360** |
| Match con `data.json` (testo domanda) | **360 / 360**, similarità minima 0.87 |
| Match delle 4 opzioni per domanda | **1440 / 1440**, similarità minima 0.76 |
| **Risposte modificate** | **29** |
| Risposte confermate | 331 |
| Anomalie nel file sorgente | 2 (vedi §4) |

Il file definitivo copre **tutte** le 360 domande: la verifica delle ~120 domande a confidenza *Media* contro le slide **non serve più**. Tutte le domande passano a `confidenza: "Alta"`, tranne la N.200.

---

## 2. Le 29 risposte modificate

| N. | Mod. | Cambio | Nuova risposta corretta | Conf. prec. |
|---:|:---:|:---:|---|:---:|
| **2** | 1 | `A` → `B` | possiedono un modulo elastico che rimane costante con il crescere del caric | Alta |
| **6** | 4 | `D` → `C` | non possiamo tendere le corde verticali più di 2kg rispetto alle corde oriz | Alta |
| **28** | 3 | `B` → `A` | favorisce lo spostamento della corda verticale rispetto alla corda orizzont | Alta |
| **33** | 3 | `B` → `C` | aiuta a migliorare la durata | Alta |
| **68** | 4 | `C` → `D` | 16-20kg | Media |
| **77** | 3 | `C` → `A` | starting clamp | Alta |
| **78** | 1 | `A` → `B` | kevlar - poliestere - multifilamento - syntgut - budello | Alta |
| **89** | 2 | `C` → `B` | Di prestare attenzione alla tecnica di gioco ed alla dotazione tecnica (rac | Alta |
| **120** | 4 | `A` → `C` | irrigidendo la corda può creare qualche problema alle articolazioni | Media |
| **135** | 1 | `C` → `D` | la palla gialla no-pressure / training | Alta |
| **136** | 3 | `D` → `C` | si deve porre attenzione a posizionare la starting a 1-2mm dal telaio o del | Media |
| **140** | 3 | `A` → `B` | apro la base e quindi sblocco la pinza | Media |
| **182** | 3 | `D` → `B` | non aiuta a migliorare la potenza percepita (profondiità delle traiettorie) | Alta |
| **208** | 2 | `B` → `D` | una racchetta realizzata con la combinazione di carbonio e alluminio incoll | Media |
| **210** | 4 | `D` → `B` | non possiamo tendere le corde orizzontali più di 2kg rispetto alle corde ve | Media |
| **225** | 4 | `B` → `A` | Di adottare una racchetta con maggiore propensione alla spinta | Alta |
| **244** | 1 | `C` → `A` | Si perché aiuta a mordere maggiormente la palla - frizione palla/corda | Alta |
| **248** | 4 | `B` → `D` | nessuna delle precedenti | Media |
| **262** | 3 | `C` → `A` | ad avere maggiore controllo | Alta |
| **271** | 1 | `A` → `B` | 0,4-0,6kg/mm | Alta |
| **272** | 3 | `A` → `B` | non favorisce lo spostamento della corda verticale rispetto alla corda oriz | Alta |
| **273** | 2 | `B` → `A` | 265-275g | Media |
| **292** | 3 | `B` → `D` | aiuta a migliorare il controllo assoluto sulle giocate piatte | Alta |
| **310** | 4 | `A` → `B` | non è necessario l'utilizzo di un pattern ATW | Media |
| **322** | 3 | `B` → `C` | ad avere maggiore potenza percepita e presa di rotazioni | Alta |
| **333** | 3 | `B` → `D` | aiuta a migliorare il controllo assoluto sulle giocate piatte | Alta |
| **334** | 1 | `A` → `C` | potrebbe presentare problemi correlati allo shock da impatto | Alta |
| **341** | 4 | `B` → `A` | La lascio così, non incordo e avverto il cliente | Media |
| **352** | 4 | `C` → `D` | in modo non apprezzabile se il telaio è fissato sul piatto in modo corretto | Alta |

---

## 3. Conflitti con le decisioni del gruppo di studio (sessione 2026)

Il file della commissione **smentisce il gruppo** su 3 domande e ne **risolve 2** che nel file del gruppo avevano due crocette:

| N. | `data.json` v2 | Gruppo 2026 | **Commissione** | Note |
|---:|:---:|:---:|:---:|---|
| 2 | A | C | **B** | Tre risposte diverse in tre fonti. Vince la commissione. |
| 10 | A | A/D (ambigua) | **A** | Ambiguità risolta, nessuna modifica necessaria. |
| 210 | D | D | **B** | Il gruppo aveva confermato "nessuna delle precedenti". |
| 262 | C | C | **A** | Il gruppo aveva confermato "potenza e rotazioni". |
| 322 | B | A/B (ambigua) | **C** | Nessuna delle due ipotesi del gruppo. |

---

## 4. Anomalie del file sorgente

**N.200 — doppia crocetta.** *"il budello naturale viene proposto in set da:"* ha la X sia su `6-7m` sia su `12-13m`. L'errore è presente identico anche nei file 2025 e 2026, quindi non è un refuso di questa versione. Ho mantenuto **B (12-13m)** = set standard per una racchetta, mentre 6-7m è il mezzo set da ibrido, e ho lasciato `confidenza: "Media"` come unica domanda non certa dell'intera banca dati. **Da chiedere in commissione.**

**N.221 — numero disallineato.** Alla riga 1321 del foglio il testo della domanda *"una racchetta con passacorde di tipo largo..."* non ha il numero in colonna A: il "221" è finito una riga sotto, sulla prima opzione. Il parser lo agganciava alla domanda 220 come quinta opzione. L'ho corretto in fase di parsing; la risposta ufficiale (`A`) coincide già con quella in banca dati.

---

## 5. Il pattern nascosto: la regola ufficiale dei calibri differenziati

Otto delle 29 modifiche (N.28, 33, 182, 262, 272, 292, 322, 333) riguardano gli ibridi mono-mono a calibri differenziati. Prese singolarmente sembrano correzioni sparse; messe insieme **rivelano un modello perfettamente coerente**, che però è *invertito* rispetto alla teoria dello snap-back con cui erano state ragionate prima:

> **Calibro maggiore sulle VERTICALI** → verticali che si spostano di più → **potenza percepita e rotazioni**
> **Calibro maggiore sulle ORIZZONTALI** → verticali bloccate → **durata e controllo** (incluso il controllo sulle giocate piatte)

Verificato su tutte e otto le domande: N.28 e N.272 sono la coppia speculare sullo spostamento, N.262 e N.322 la coppia speculare su controllo/potenza, N.33-182-292-333 sono la stessa domanda con quattro set di opzioni diversi e danno tutte durata+controllo per le orizzontali grosse. **Impara la regola, non le otto risposte.**

---

## 6. Altri accorpamenti utili

- **N.6 + N.210** → regola unica: massimo **2kg di differenza** fra verticali e orizzontali, in entrambi i sensi.
- **N.89 + N.225 + N.334** → la triade "spalla". Ufficialmente: la spalla è correlata allo **shock da impatto** (334), si interviene su **tecnica + racchetta** (89, senza le corde) e si consiglia una racchetta con **maggiore propensione alla spinta** (225). Le tre risposte non sono del tutto coerenti fra loro sul piano fisico: qui conviene la memoria pura, non il ragionamento.
- **N.2** → il poliestere secondo la commissione ha modulo elastico **costante**. Fisicamente discutibile, ma è la risposta che passa l'esame.

---

## 7. Cosa è cambiato nel file

- `risposta` aggiornata sulle 29 domande.
- `motivazione` **riscritta** su tutte e 29: le vecchie motivazioni argomentavano la risposta precedente e sarebbero rimaste in contraddizione con la nuova. Ogni motivazione termina con `[Fonte: risposte definitive commissione. Precedente in banca dati: X]`.
- `confidenza` → `"Alta"` su 359 domande, `"Media"` solo sulla N.200.
- Nuovo campo `fonte` su ogni domanda. È additivo: il motore del quiz che legge `domanda`/`opzioni`/`risposta` lo ignora, ma ti permette di filtrarlo in futuro.
- `meta` aggiornato a versione `3.0-definitiva`.
