# Passaggio di consegne per la nuova sessione

Aggiornato il 16/12/2026, ore 00:50. Sei il coordinatore: riparti da qui, non da capo.

## Leggi in quest'ordine
1. `PROMPT-SITO-VELOCCP.md`: il mandato dell'utente, vale per intero.
2. Questo file, poi `lavoro/compiti.md` (compiti e dipendenze) e `lavoro/da-definire.md` (risposte che mancano).
3. `materiali-veloccp/`, poi `.claude/agents/` (istruzioni dei quattro agenti, con i proprietari dei file).

## Decisioni e risposte dell'utente
- Il software è finito: tutte le funzioni della sezione 1 sono disponibili.
- Logo vettoriale e schermate vere li metterà più avanti in `materiali-veloccp/`. Fino ad allora quelli presenti sono provvisori.
- Ogni agente scrive solo nei propri file: regola tassativa, tabella in `.claude/agents/`.
- Ha chiesto di seguire https://code.claude.com/docs/en/agent-teams.
- **15/12/2026, notte: ok dell'utente ad apertura 1 e a completare tutte le sezioni.** Ha chiesto di proseguire e migliorare il sito tutta la notte, ripartendo da soli dopo ogni limite.
- Pubblicare il sito, creare account, spedire email vere, comprare: solo con il suo sì.

- Il repository GitHub è **pubblico per scelta dell'utente**: mai metterci password, chiavi, dati di clienti veri o la sua email.

## A che punto siamo
- **Concorrenti:** fatto, 7 siti visti. Quasi tutti offrono prova gratuita o download; 5 su 7 mostrano i prezzi. Chiesto all'utente se c'è una prova gratuita: nessuna risposta.
- **Aperture:** fatte. Preferita la 1, «Vedi subito quali controlli HACCP mancano oggi». La scelta è dell'utente.
- **Modulo demo:** finito e provato dall'inizio alla fine nei tre browser con un server email finto; 63 test su 63.
- **`security: { checkOrigin: false }` in `astro.config.ts`:** approvato dal coordinatore, perché l'origine la controlla `src/server/protezioni.ts`. Serve all'invio senza JavaScript. Fatto e provato sulla build: stessa origine arriva ai controlli, altra origine 403.
- **Logo SVG:** pronto, `lavoro/verifica-1/logo-confronto.png`.
- **Apertura:** montata, immagini in `lavoro/verifica-1/apertura-*.png` (360, 390, 768, 1440, 1920). Il coordinatore ha guardato 1440 e 390: buone. Copia pulita: installazione, build e 58 test passano; nessuno scorrimento orizzontale né errori in console a sette larghezze in Chromium, Firefox e WebKit. `qualita` la sta provando a fondo.
- `npm audit`: 5 avvisi medi nella catena `css-what` → `svgo` → Astro. Da ricontrollare prima di pubblicare.

## Prossimo passo
**16/12/2026, mattina: l'utente ha fermato i quattro agenti e cambiato direzione.** Il controllo finale 4.3 è interrotto e non va ripreso su questa versione. Si passa a un sito a più pagine (Home, Servizi, Per chi è, Prezzi, Domande) con barra in vetro come nel software. Servizi è una presentazione che parte con uno scroll e scorre da sola: descrizione da un lato, schermate vere con i clic dall'altro, e in fondo la richiesta di demo. Schermate da catturare nel software vero con dati finti. Contesto in `PRODUCT.md`. **Progetto confermato: circa 40 secondi in tutto, sei scene** (controlli di oggi; fuori limite e non conformità; merce, lotti ed etichette; ricette e food cost; documenti e scadenze; preparazione all'ispezione). Il visitatore può sempre fermare la presentazione.

- Lavoro sul ramo `piu-pagine`. Fatte: Home, Per chi è, Prezzi, Domande e barra in vetro. **Manca `/servizi/`**: i collegamenti ci sono già, la pagina no. Vanno poi aggiornati `tests/sito/`, che descrivono ancora la pagina unica.
- Software vero: clonato in `~/softwarehaccp`, si avvia con `PATH=~/strumenti-veloccp/pnpm/node_modules/.bin:$PATH pnpm demo` (porta 5173, dati inventati). L'accesso come Marco lo fa l'utente nella finestra aperta da `~/strumenti-veloccp/cattura/accesso.mjs`: la password non la scriviamo noi. L'utente ha autorizzato i dati di prova che servono alle scene.
- Il software mostra ancora il vecchio nome: nelle schermate è già messo veloCCP, con il logo attuale.
- **Schermate delle sei scene: fatte**, in `src/schermate/servizi/` (passaggi veri, `scene.ts` con cursore e durate, 40,4 secondi). Si rifanno con `~/strumenti-veloccp/cattura/`: `entra.mjs marco`, `s12.mjs` (solo tra le 8:00 e le 10:00, o dopo `pnpm demo:reset`), `s36.mjs`, `consegna.mjs`.
- L'utente ha poi autorizzato l'accesso con la password di prova della demo e ha fatto ripartire i quattro agenti, con skill scelte dal coordinatore.
- Compiti in corso: `frontend` pagina Servizi; `copywriter` testi delle scene; `qualita` test per più pagine e barra in vetro; `backend` fatti dal software in `lavoro/software-fatti.md` e controllo di sicurezza. Il coordinatore tocca solo `src/schermate/servizi/` e i propri appunti in `lavoro/`.

**Ripreso il 16/12/2026, ore 08:07, su richiesta dell'utente.** Il PC si era spento: i quattro agenti sono stati ricreati. La ripresa automatica è spenta: rimetterla solo se l'utente la chiede.

Stato: giro 1 di 3 concluso sul commit 92eefdf, nessun problema bloccante o grave. Resta il 19 (minore), poi controllo finale 4.3 e consegna.

Alla ripresa, nell'ordine:
1. Vedere se i quattro agenti rispondono; se non ci sono più, ricrearli da `.claude/agents/`.
2. `frontend` è stato interrotto durante il controllo finale della sua consegna: deve confermare che cosa ha corretto (consulente, pulsante nella pagina demo, vuoto nelle card, titolo «Invio non confermato», problema 7) e chiudere i problemi 8 e 10.
3. `backend`: problema 9.
4. `qualita`: finire il giro 1 da «Da fare alla ripresa» in `lavoro/qualita/problemi.md`.
5. Rimettere la ripresa automatica solo se l'utente la vuole ancora.
6. Consegna finale (sezione 6 del mandato), poi miglioramenti concreti.

Lavora una sola sessione per volta.

## Differenze tra il PC e il cloud
La sezione «Ambiente» degli agenti descrive il PC dell'utente (`/mnt/c/…`, `~/strumenti-veloccp`, cartella temporanea, «niente git»). Nel cloud va aggiornata: percorsi del repository, `npm ci`, Playwright e sharp da installare fuori dal progetto. Se gli agenti non possono scriversi tra loro, i messaggi passano dal coordinatore. Salva spesso con commit e push sul repository.

## Correzioni dell'utente alla pagina Servizi (16/12/2026)

La prima versione gli va bene. Ha chiesto: via le barre di avanzamento e il pulsante Avvia; parte da sola al primo scroll e, mentre corre, scorrere non ha effetto; unico comando una freccia in basso con scritto «Salta», che porta all'invito alla demo; testi che arrivano dal basso ed escono verso l'alto. Superano le regole precedenti (Pausa, stop con scroll o tocco). Le fa `frontend`, i testi `copywriter`, le prove `qualita`.

## Nuova grafica (16/12/2026, ramo `nuova-grafica`)

L'utente ha chiesto una ristrutturazione grafica di tutto il sito, «per renderlo meno AI», prendendo spunto dal template Lighter (lighter-template.webflow.io) e «mantenendo lo stile del sito attuale e del software». La fa `frontend`, che ora usa Fable 5.2 (`model: fable` nella sua definizione); gli altri agenti no.

- Restano: colori, Inter, logo, barra in vetro, schermate vere, testi, modulo, e il comportamento della presentazione di Servizi già approvato.
- Dal template si prendono idee di struttura e ritmo, mai codice, immagini o testi.
- Le foto del template sono in `~/strumenti-veloccp/riferimento-lighter/`, fuori dal repository.
- Secondo riferimento chiesto dall'utente: Agently (agentlyy.framer.ai), foto in `~/strumenti-veloccp/riferimento-agently/`.
- La versione precedente è intatta nel ramo `piu-pagine`.

## Punto della situazione, 16/12/2026 ore 13:40 (PC in sospensione, possibile riavvio)

**Ramo attivo: `nuova-grafica`**, su GitHub. `piu-pagine` ha la grafica precedente, `main` la versione a pagina unica. Niente è pubblicato.

Fatto:
- Nuova grafica su tutte le pagine (Lighter e Agently come riferimenti, stile veloCCP), commit `02d2728`. Aperta all'utente: **si aspetta il suo parere**.
- Servizi con le regole volute dall'utente: parte al primo scroll, gesti senza effetto, solo «Salta», testi dal basso verso l'alto, circa 42 secondi.
- `frontend`: 491 prove passate nei tre browser. `backend`: 82 richieste su 82 arrivate; tetto di 30 conferme all'ora. `copywriter`: testi fermi.

Da fare:
1. `qualita`: finire Home, Per chi è e Servizi sulla versione finale (Lighthouse, axe, contrasti, problemi 4, 5 e 6). Stato in `lavoro/qualita/problemi.md`.
2. Revisione finale di impeccable (`impeccable-finish-reviewer`), poi `DESIGN.md` con `impeccable-documenter`. Il rilevatore segnala soprattutto `src/schermate/prodotto.html`, che è il modello delle schermate e non una pagina del sito.
3. `backend`: segnalare nei log se il servizio di posta accetta solo uno dei due destinatari (oggi non succede niente).
4. Unire `nuova-grafica` in `main` solo dopo il sì dell'utente.
5. Dati dell'utente ancora mancanti: vedi `lavoro/da-definire.md`.

Per ripartire dopo un riavvio:
- Gli agenti non ci sono più: si ricreano da `.claude/agents/`. `frontend` usa Fable (`model: fable`); gli altri il modello normale. Skill assegnate: frontend `impeccable`, copywriter `impeccable clarify` e `seo`, qualita `e2e-testing` e `accessibility`, backend `ecc-security-review`.
- Ognuno tocca solo i propri file; commit e push li fa il coordinatore.
- Anteprima: copiare il progetto fuori da `/mnt/c`, `npm ci`, `npm run build`, poi `HOST=127.0.0.1 PORT=4400 npm start`. Le copie in `/tmp` si perdono.
- Riferimenti grafici in `~/strumenti-veloccp/riferimento-lighter/` e `riferimento-agently/`; strumenti per le schermate in `~/strumenti-veloccp/cattura/`. Non sono su GitHub, ma restano sul disco.
- Demo del software: `cd ~/softwarehaccp && PATH=~/strumenti-veloccp/pnpm/node_modules/.bin:$PATH pnpm demo`. Serve solo per nuove schermate.
- L'aggiornamento automatico di Claude Code è fallito: `claude update` a sessioni chiuse.

## Punto della situazione, 16/12/2026 ore 18:05

**Versione ferma: `nuova-grafica`, codice del sito nel commit `e44e3e3`.** Prove finite, nessun difetto aperto (`lavoro/qualita/problemi.md`). Sostituisce il punto delle 13:40.

Scelte dell'utente:
- Home identica a `02d2728`, tranne «Nello stesso menu trovi anche» (giro automatico ogni 4 secondi, senza Pausa né barre). Altezza delle sezioni e tastierino sopra gli orari non sono difetti da correggere.
- Sezioni intere nello schermo in Per chi è e Prezzi; effetto nel footer; «Salta» morbido; risposte animate.
- `frontend` è tornato su Opus.

In attesa dell'utente:
1. Ok alla grafica, poi unione in `main`.
2. Se mettere le schermate vere nella Home: cruscotto, documenti, telefono e chiusura vengono ancora da `prodotto.html`. Quelle vere sono in `src/schermate/vere/`.
3. Se cancellare i file non usati. Non toccare `cruscotto.png`, `documenti.png`, `telefono.png`: la Home li usa.
4. Dati di `lavoro/da-definire.md`.

Da fare dopo l'ok: `DESIGN.md` con `impeccable-documenter`, unione in `main`, `dist/`.

Anteprima sulla porta 4400: cartella `~/strumenti-veloccp/anteprima`, sul disco. Per riaprirla: `HOST=127.0.0.1 PORT=4400 npm start`. Le copie di prova vanno in `~/strumenti-veloccp/`, non in `/tmp`, che si era riempita.

## Punto della situazione, 17/12/2026

- Ok dell'utente alla grafica. Home con le schermate vere, stesso aspetto. Cancellati 18 file non usati (modello `prodotto.html`, immagini ricavate, «Come funziona»): i passaggi più sopra che li citano sono superati.
- Pagina Prezzi nuova: Base 19, Pro 39, Completo 69 € al mese; prova di 21 giorni attivata a mano; «In arrivo» solo AI. Punti aperti in `lavoro/da-definire.md`.
- `frontend` usa Fable.

### Aggiornamento, 17/12/2026 ore 10:20

- L'utente ha approvato grafica e pagina Prezzi e ha chiesto di fermare le prove: «va bene così per ora, faremo poi un check finale».
- `nuova-grafica` unita in `main`. Il lavoro riparte da `main`, sito non pubblicato.
- Controllo finale prima di pubblicare: elenco nel «Giro 6» di `lavoro/qualita/problemi.md`.
- Da fare da parte nostra: schermate rifatte dal programma aggiornato, `DESIGN.md`, controllo finale.
- Dall'utente: dati aziendali, email e servizio di invio, dominio e hosting, indirizzo di «Accedi», verifica legale, conferma dei prezzi (`lavoro/da-definire.md`).
