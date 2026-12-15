# Compiti del team

Lo aggiorna solo il coordinatore. Stati: da fare, in corso, fatto, bloccato. «Fatto» vuol dire controllato.

## Fase 1 · Base

| # | Chi | Compito | Consegna | Dipende da | Stato |
|---|---|---|---|---|---|
| 1.1 | qualita | Analisi dei concorrenti | `lavoro/qualita/concorrenti.md` | — | fatto |
| 1.2 | copywriter | Messaggi e tre aperture | `lavoro/testi/messaggi.md`, `aperture.md` | — | fatto |
| 1.3 | frontend | Progetto, variabili, componenti di base | `package.json`, `src/` | — | fatto |
| 1.4 | frontend | Logo in SVG e confronto | `lavoro/verifica-1/logo-confronto.png` | — | fatto |
| 1.5 | frontend | Schermate provvisorie | `src/schermate/` (provvisorie) | 1.4 | fatto |
| 1.6 | frontend | Prima apertura | `lavoro/verifica-1/apertura-*.png` | 1.2, 1.4, 1.5 | fatto |
| 1.7 | backend | Modulo, endpoint e test | `lavoro/modulo.md`, `src/server/`, `tests/api/` | 1.3 | fatto (58 test su 58, rilanciati dal coordinatore) |
| 1.8 | qualita | Prova di navigazione e apertura | `lavoro/qualita/problemi.md` | 1.6 | fatto: 6 problemi trovati e chiusi |

## Fase 2 · Verifica con l'utente

| # | Chi | Compito | Dipende da | Stato |
|---|---|---|---|---|
| 2.1 | coordinatore | Mostrare logo, tre aperture, prima schermata | fase 1 | fatto il 15/12, ore 23:15 |
| 2.2 | utente | Ok o correzioni | 2.1 | fatto: ok a logo, apertura 1 e prima schermata |

## Fase 3 · Costruzione

| # | Chi | Compito | Dipende da | Stato |
|---|---|---|---|---|
| 3.1 | copywriter | Navigazione, apertura, funzioni, come funziona | 2.2 | fatto, letto dal coordinatore |
| 3.2 | copywriter | Per chi è, prezzi, domande frequenti, invito, piè di pagina | 2.2 | fatto, letto dal coordinatore |
| 3.3 | copywriter | Modulo, errori, conferma, 404 | 1.7, 2.2 | fatto, letto dal coordinatore |
| 3.4 | copywriter | Meta tag e testi alternativi | 3.1, 3.2 | fatto, letto dal coordinatore |
| 3.5 | copywriter | Bozze di privacy e cookie | 1.7, 2.2 | fatto, letto dal coordinatore |
| 3.6 | frontend | Funzioni e come funziona | 3.1 | montato, guardato dal coordinatore |
| 3.7 | frontend | Per chi è, prezzi, domande, invito, piè di pagina | 3.2 | montato, guardato dal coordinatore |
| 3.8 | frontend | Pagina demo, privacy, cookie, 404 | 3.3, 3.5 | montato, guardato dal coordinatore |
| 3.9 | backend | Collegamento del modulo con `frontend` | 3.8 | fatto: percorso completo provato in tre browser |
| 3.10 | backend | Intestazioni, sitemap, robots, dati strutturati, guida | 3.4 | fatto |
| 3.11 | qualita | Test automatici in `tests/` | 1.7, 2.2 | pronti: 101 prove per browser, da lanciare sul sito montato |

## Fase 4 · Controllo (massimo 3 giri)

| # | Chi | Compito | Dipende da | Stato |
|---|---|---|---|---|
| 4.1 | qualita | Prova completa, sezione B | fase 3 | giro 1 sospeso, da finire |
| 4.2 | tutti | Correzioni, ognuno nei propri file | 4.1 | iniziate, aperti i problemi 7 (da riprovare), 8, 9, 10 |
| 4.3 | qualita | Riprova sulla versione finale | 4.2 | da fare |
