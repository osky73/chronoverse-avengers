# CHRONOVERSE

Cronologia interattiva degli Avengers (sito statico + una funzione serverless).

## Domande con AI (Gemini)
- Variabile d'ambiente su Vercel: `GEMINI_API_KEY` (opzionale `GEMINI_MODEL`, default gemini-3.8-flash).
- Dopo aver modificato i dati in `index.html` esegui `node scripts/build-context.js` e fai commit di `api/_context.js`.
- Senza chiave o in caso di errore il campo domande usa la ricerca locale.
