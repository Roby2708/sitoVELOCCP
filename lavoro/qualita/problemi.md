# Problemi trovati

Sito a più pagine, rami `piu-pagine` e `nuova-grafica`. Numerazione nuova, da 1. Schermate in `schermate-problemi/pagine/`.
Un problema si chiude solo dopo averlo riprovato.

| # | Gravità | A chi | Problema | Stato |
|---|---|---|---|---|
| 12 | Minore | copywriter | Home: il testo alternativo di «Documenti» descrive la schermata di prima | Chiuso in `cdfeedc`: riconfrontato con la schermata |
| 11 | Minore | frontend | Servizi ferma, da circa 1024 px: le schermate non hanno lo spazio riservato e la pagina si allunga quando arrivano | Corretto in `51006a1`: riprovato in Chromium e Firefox, **manca WebKit** |
| 10 | Minore | copywriter, con frontend per il posto | Per chi è: non c'è scritto in pagina che dati e valori sono di esempio | Chiuso in `e44e3e3`: riprovato, la nota si vede |
| 9 | Grave | frontend | Per chi è: tra i clienti della schermata c'è «Zafferano Bistrot», che sembra un locale vero | Chiuso in `e44e3e3`: riprovato, ora «Bar di Esempio» |
| 8 | Minore | copywriter | Home e Per chi è: testi alternativi che descrivono parti tagliate delle schermate | Chiuso in `e44e3e3`: riconfrontati testi alternativi e schermate |
| 7 | Minore | frontend | Home tra 400 e 560 px circa e tra 1024 e 1040 px: il tastierino copre gli orari di «Da fare» | Non si corregge: tornato con la Home di prima, per scelta dell'utente |
| 6 | Minore | copywriter, con frontend per i ritagli | Home: in tre punti l'immagine non conferma il testo accanto | Chiuso: riprovati i tre punti e i testi alternativi |
| 5 | Minore | frontend | Home: bordi interrotti negli angoli di etichetta e azione correttiva | Chiuso: riprovato, bordi interi |
| 4 | Minore | frontend | Home su telefono: ritagli di lotti e scadenze troppo piccoli per leggerli | Chiuso: riprovato a 360, 390 e 1440 px |
| 1 | Minore | frontend | Servizi: a fine corsa «Riprendi» si vede ma non fa niente | Chiuso: riprovato nei tre browser; poi il pulsante è stato tolto |
| 2 | Grave | frontend | Servizi: se lo script non si carica, le sei scene restano vuote | Chiuso: riprovato nei tre browser |
| 3 | Minore | frontend | Servizi: il codice QR nelle schermate porta a `localhost:5173` | Chiuso: riletto nelle sei schermate, ora contiene «Etichetta di esempio» |

## Giro 6, pagina Prezzi e schermate vere in Home: 17 dicembre 2026, commit `279d586`: FERMATO su richiesta dell'utente

Le misure su `279d586` sono complete. Due problemi nuovi, tutti e due minori: 11 e 12, già corretti. La riprova su `cdfeedc`, che contiene le correzioni, si è fermata a metà.

| Prova | Esito |
|---|---|
| Build, `astro check`, prove API | Senza errori; 90 su 90 |
| Prove del sito, tre browser in un giro solo | 672 superate, 8 saltate perché possibili solo in Chromium, 1 fallita: barra su /servizi/ a 1440 px in WebKit, spiegata sotto |
| Prove di Servizi in WebKit, 20 volte, una alla volta, senza altro in parallelo | «Tornati in cima» 20 su 20; barra a 1440 px 20 su 20 |
| Prezzi a occhio e in console, da 360 a 1920 px | Nessuno sbordo, nessun errore. Le tre schede stanno in una schermata a 1440×900 |
| Tabella di confronto | Una tabella, 4 intestazioni di colonna, 31 di riga e di gruppo, 81 celle tutte con un testo, a 360 e 1440 px. Intestazioni fisse sotto la barra per tutta la tabella, poi escono con lei |
| axe | Nessuna violazione in 129 controlli: dieci pagine, tre larghezze, tre browser, più prezzo annuale, domande aperte, errori del modulo e menu |
| Contrasto dei testi sui pixel, Prezzi, Home e Domande, tre browser | Minimo 4,62:1, «Tutto quello che c'è in Base, più» a 768 px |
| Testo al 200% in Prezzi | Nessun testo tagliato. A 360 e 390 px «Illimitati» e «Completo» vanno a capo sull'ultima lettera |
| Home rispetto a `7b8f54e` | Altezza di ogni sezione identica alle sette larghezze |
| Termini riservati | Niente nel sito compilato |
| Lighthouse su telefono, tre misure per pagina, otto pagine | Home 99, Servizi 99, le altre sei 100; accessibilità, buone pratiche e SEO sempre 100 |
| Riprova su `cdfeedc`: Servizi, barra, pagine e testi | Build senza errori. Chromium e Firefox: 304 superate, nessuna fallita, fino all'interruzione. WebKit: non iniziata |

### Da fare nel controllo finale, prima di pubblicare

1. Prove complete nei tre browser sulla versione da pubblicare, in un giro solo e senza altro in esecuzione.
2. Problema 11 in WebKit. `frontend` l'ha provato nei tre browser prima del commit; qui manca la riprova.
3. Lighthouse, axe, contrasti e altezza delle sezioni sulla versione finale: le misure sopra sono di `279d586`.
4. Ricerca dei termini riservati sul sito compilato e nei file pubblicati.
5. `[DA DEFINIRE]` rimasti: azienda nel piè di pagina, privacy, cookie, indirizzo di «Accedi».
6. Se cambiano le schermate: riconfrontarle con i testi alternativi e con i numeri della giornata in Home.
7. Mai provato: Safari, Firefox e telefoni veri, lettori di schermo veri, email vere, sito pubblicato.

Da valutare, non sono difetti bloccanti: in Prezzi, con il testo al 200% a 360 e 390 px, «Illimitati» e «Completo» vanno a capo sull'ultima lettera.

### Problema 11

`/servizi/` a 1440×800 con «meno movimento», o senza JavaScript: finché l'immagine non arriva, il riquadro della schermata è alto 16 px; poi 334–606. In tutto la pagina passa da 2989 a 5441 px, nei tre browser, e sposta ciò che si sta leggendo. A 390 e 768 px è a posto. C'era già prima di questo commit. Atteso: stessa altezza prima e dopo. Prova: `pagine.spec.ts`, «le immagini hanno già il loro spazio».

### Problema 12

`funzioni.ts`, `altDocumenti`: cita l'avviso di un contratto e i documenti modificati di recente, che nella schermata vera non ci sono. Atteso: 9 documenti divisi per tipo e l'elenco «In scadenza o scaduti» con 6 voci.

### Le due prove di Servizi che fallivano ogni tanto in WebKit

- **Barra a 1440 px** (1 fallita nel giro completo, 0 su 20 da sola): la prova leggeva l'altezza della pagina prima che arrivasse l'ultima immagine, e non raggiungeva il piè di pagina. La causa è il problema 11. Ora la prova rilegge l'altezza a ogni passo.
- **«Tornati in cima»:** errore della prova. Con la macchina carica WebKit disegna 4–5 fotogrammi al secondo e la prova prendeva per ferma la pagina tra due fotogrammi di «Salta». Riprodotto con il carico: 4 volte su 16. Rifatta contando i fotogrammi: 20 su 20 con lo stesso carico. La nuova versione è passata anche nel giro di Servizi nei tre browser su `279d586`.
- **Chi usa Safari:** in queste prove la presentazione è sempre partita al primo scroll, anche sotto carico, e «Salta» è sempre arrivato all'invito, a 390 e 1440 px, anche con immagini lente, meno movimento e senza JavaScript. Su un Safari vero non è stato provato.

## Giro 5, versione finale: CONCLUSO il 16 dicembre 2026

Commit `e44e3e3`. Nessun problema aperto. La Home è quella di `02d2728`, tranne «Nello stesso menu trovi anche» e «Sempre a portata di mano».

| Prova | Esito |
|---|---|
| Build, `astro check`, prove API | Senza errori; 90 su 90 |
| Prove del sito, tre browser in un giro solo, senza altro in parallelo | Su `7b8f54e`: 596 superate, 4 saltate perché possibili solo in Chromium, nessuna fallita. Comprendono modulo, Servizi, domande e la nuova `elenco.spec.ts` |
| Ripetute tutte su `e44e3e3`, in due tempi | 596 superate, 4 saltate, nessuna fallita: 421 per pagine, testi, navigazione, barra ed elenco; 175 per modulo, domande e Servizi |
| Lighthouse su telefono, tre misure per pagina | Home 98, Per chi è 99, Servizi 96–97, le altre cinque 100; accessibilità, buone pratiche e SEO sempre 100 |
| axe | Nessuna violazione: dieci pagine, tre larghezze, tre browser; più menu, domanda aperta, errori del modulo, invio respinto e, in Chromium, le sei scene di Servizi |
| Contrasto | Testi almeno 5,02:1, barra almeno 5,12:1, nei tre browser (soglia 4,5:1) |
| Schermi | Dieci pagine da 360 a 1920 px in Chromium: nessuno sbordo, nessun errore in console |
| Testo al 200% | Nessuno sbordo in sei pagine; nessun testo tagliato in Home e Per chi è |
| Altezza delle sezioni | A 1440×900, 1366×768 e 390×844 stanno nello schermo, tranne l'elenco delle domande, la presentazione di Servizi e, per scelta dell'utente, due sezioni della Home: apertura e «Controlli, lotti, etichette e documenti», quest'ultima solo su computer |

I tre fallimenti di Servizi visti nel giro 4 non si sono ripetuti. In quel momento giravano altre misure e `/tmp` era piena.

### Da sapere, non sono difetti aperti

- Home, per scelta dell'utente: il tastierino copre gli orari di «Da fare» a 1024–1040 px e, su telefono, nelle ultime righe.
- Per chi è, «I miei clienti»: le due aziende sono «da configurare», mentre il testo accanto promette controlli, non conformità e scadenze.
- Elenco della Home: un clic o un tocco lo ferma, ma niente in pagina lo dice.
- Restano i `[DA DEFINIRE]`: azienda nel piè di pagina, privacy, cookie, indirizzo di «Accedi».

Non provato: Safari, Firefox e telefoni veri, lettori di schermo, email vere, sito pubblicato.

## Giro 4, 16 dicembre 2026: INTERROTTO

Provata la versione delle 16:44 (poi commit `6da18a8`). Alle 17:08 il commit `7b8f54e` ha riportato la Home alla versione di prima, tranne l'elenco che scorre: **gli esiti sulla Home, tranne l'elenco, vanno rifatti**.

| Prova | Esito sulla versione delle 16:44 |
|---|---|
| Build, `astro check`, `npm audit`, prove API | Senza errori; 0 segnalazioni; 90 su 90 |
| Prove del sito, tre browser | **Non concluse**, interrotte dopo il cambio della Home. Fino a lì 3 fallite, tutte di Servizi in Chromium, mentre sulla stessa macchina giravano altre mie misure. Servizi ripetuta da sola in Chromium: 29 su 29. Servizi nei tre browser era passata sulla copia delle 16:35: 85 superate, 2 saltate |
| Lighthouse su telefono, tre misure per pagina | Home 98, Per chi è 99, Servizi 96–97, le altre cinque 100; accessibilità, buone pratiche e SEO sempre 100 |
| axe | Nessuna violazione: dieci pagine, tre larghezze, tre browser; più menu, domanda aperta, errori del modulo e le sei scene |
| Contrasto dei testi sui pixel | Minimo 5,01:1, dieci pagine, tre browser |
| Altezza delle sezioni | A 1440×900, 1366×768 e 390×844 ogni sezione sta nello schermo, tranne l'elenco delle domande e la presentazione di Servizi |
| Testo al 200% | Nessuno sbordo in sei pagine; nessun testo tagliato in Home (390 e 1440 px) e Per chi è (390 px). A 1440 px l'invito della Home diventa alto 1280 px, quasi vuoto |
| «Nello stesso menu trovi anche», tre browser | Cambia ogni 4 secondi. Si ferma con il mouse sul nome o sul testo e con la tastiera, poi riprende. Clic su nome o immagine: fermo del tutto. Con meno movimento non gira. Senza JavaScript si vedono sei testi e sei immagini. La pagina non si sposta, da 360 a 1440 px. Dito, solo in Chromium: un tocco su nome o testo lo ferma del tutto |
| Risposte, tre browser | Si aprono e si chiudono con l'animazione, una alla volta; reggono 7 clic rapidi; Invio e Spazio funzionano; con meno movimento cambiano di colpo |

Nuova prova nel progetto: `tests/sito/elenco.spec.ts`, eseguita nel giro 5.

**WCAG 2.2.2, elenco senza pulsante Pausa (scelta dell'utente).** Il criterio chiede un modo per fermare ciò che si muove da solo per più di 5 secondi. Passare sopra con il mouse da solo non basterebbe, perché al tocco non esiste. Il clic, il tocco o Invio su una voce fermano il giro del tutto: il modo c'è, con mouse, dito e tastiera. Resta un limite: niente in pagina lo dice.

## Giro 3, nuova grafica: CONCLUSO il 16 dicembre 2026

Commit `02d2728`. Nessun problema bloccante o grave; resta aperto il 7, minore.
**Vale solo per quel commit.** Alle 15:58 nella cartella c'erano già altre modifiche non salvate: componenti, testi, stili, schermate. Più il commit `46ff44e` sul modulo. Le parti cambiate vanno riprovate.

| Prova | Esito su `02d2728` |
|---|---|
| Build, `astro check`, prove API | Senza errori; 88 su 88 |
| Prove del sito, tre browser in un giro solo | 575 superate, 4 saltate perché possibili solo in Chromium, nessuna fallita |
| axe su Home, Per chi è e Servizi | Nessuna violazione: tre larghezze, tre browser; più le sei scene in corsa in Chromium |
| Contrasto dei testi sui pixel, stesse pagine | Minimo 5,02:1 nei tre browser (soglia 4,5:1) |
| Contrasto della barra | Minimo 5,12:1 |
| Lighthouse su telefono, tre misure per pagina | Home 98 (chiesto almeno 95), Per chi è 99, Servizi 97, Prezzi, Domande e modulo 100; accessibilità, buone pratiche e SEO sempre 100 |
| Servizi con lo script in ritardo | Tre browser, 390 e 1440 px. Chi scorre vede spazio vuoto al massimo per il primo secondo, poi le sei scene. Chi sta fermo non vede cambiare niente e, arrivato lo script, al primo scorrimento la presentazione parte |
| Servizi con meno movimento e senza JavaScript | Tre browser, 390 e 1440 px: sei scene su sei visibili; sotto «Dati, limiti e valori di esempio» restano 50 px su telefono e 96 su computer |
| Durata di Servizi | 42,2–42,3 s nei tre browser |
| Home con lo script in ritardo | Tre browser, 390 e 1440 px: non cambia niente, la Home non carica script esterni |
| Schermi | Dieci pagine a 360, 390, 768, 1024, 1440 e 1920 px in Chromium: nessuno sbordo, nessun errore in console |
| A occhio | Tutte le pagine da telefono a 1920 px, più le sei righe della Home aperte. Trovato il problema 7 |
| QR nei ritagli della Home | Contengono «Etichetta di esempio», nessun indirizzo |

**Prova del modulo che falliva in WebKit** (`modulo.spec.ts:300`): era un errore della configurazione delle prove. Un giro sui tre browser consuma circa 42 email di conferma e il tetto del sito è 30 all'ora. Con `CONFERME_ORA` a 1000 solo nelle prove non fallisce più. Il tetto vero resta 30 e lo controllano le prove API.

**Prove sospese.** Home, Per chi è, Prezzi, invito in fondo alle pagine e sfondi delle aperture cambiano ancora: vanno rifatti sulla versione ferma. Va rifatta anche Servizi, perché dopo `02d2728` sono cambiati il suo script (`presentazione.ts`) e gli stili comuni.

**Misure di tempo.** Tra le 15:37 e le 15:41 sulla stessa macchina girava un altro browser. Lighthouse è delle 13:28–13:30 e la durata di Servizi è stata misurata dopo le 15:43: non sono toccate.

Non provato: Safari, Firefox e telefoni veri, lettori di schermo, email vere, sito pubblicato.

## Giro 2, nuova grafica, 16 dicembre 2026

Commit `dfb558d`, ramo `nuova-grafica`. Dopo questo commit `frontend` sta ancora cambiando Home, Per chi è, alcuni ritagli e lo script di avvio di Servizi: per queste tre pagine gli esiti qui sotto vanno rifatti sulla versione finale.

| Prova | Esito su `dfb558d` |
|---|---|
| Build, `astro check`, `npm audit`, prove API | Senza errori; 0 segnalazioni; 88 su 88 |
| Prove del sito, tutte le pagine | Chromium 193 superate; Firefox 191 e WebKit 191, con 2 saltate ciascuno perché possibili solo in Chromium |
| Contrasto della barra | Minimo 5,12:1 nei tre browser (soglia 4,5:1) |
| Contrasto dei testi sui pixel, senza Home e Per chi è | Minimo 4,81:1, nel modulo; scene di Servizi in corsa in Chromium 5,46:1 |
| axe, senza Home e Per chi è | Nessuna violazione: otto pagine, tre larghezze, tre browser; più domanda aperta, menu, errori del modulo e invio respinto; più le sei scene in Chromium |
| Lighthouse su telefono, tre misure per pagina | Servizi 96–97; Prezzi, Domande, modulo, Privacy e Cookie 100; accessibilità, buone pratiche e SEO sempre 100 |
| Home con lo script in ritardo | Non cambia niente: gli script sono dentro la pagina. Chromium a 390 e 1440 px, Firefox a 390 px |
| Servizi con lo script in ritardo | Per circa 3 secondi chi scorre vede spazio vuoto, poi le scene compaiono tutte. Tre browser |
| Meno movimento, senza JavaScript | Tre browser: niente animazioni, titoli visibili, domande e menu si aprono |
| Meno trasparenza | Solo Chromium: nessuna sfocatura |
| A occhio su telefono | Titoli interi a 360 e 390 px. Problemi 4, 5 e 6, tutti nella Home |

## Giro 1, 16 dicembre 2026

Tutte le pagine tranne Servizi: commit `b86a7af`. Servizi: commit `3625c6e`, confrontato file per file con la copia provata.
La nuova grafica in arrivo cambia l'aspetto: contrasti, sbordi, axe, Lighthouse e controllo a occhio andranno rifatti.

| Prova | Esito |
|---|---|
| Build, `npm audit`, prove API | Senza errori; 0 segnalazioni; 88 su 88 |
| Prove del sito, pagine tranne Servizi | 433 superate, 2 saltate (una per browser in Firefox e WebKit: «meno trasparenza») |
| Prove di Servizi (`servizi.spec.ts`) | Superate nei tre browser; il dito si prova solo in Chromium. In Firefox una prova era fallita per un errore della prova stessa: corretta e ripetuta nei tre browser |
| Servizi dentro le altre prove (testi, sbordi, barra, menu) | 72 superate, insieme alla prova nuova sulla conferma respinta |
| Schermi e testo al 200% | Nessuno sbordo, sette larghezze, tre browser |
| Contrasto dei testi, misurato sui pixel | Minimo 4,76:1 (soglia 4,5:1); Servizi 5,18:1 |
| Barra in vetro al 72% | Minimo 5,14:1 sopra schermate, banner blu e piè di pagina; con meno trasparenza è bianca piena |
| axe | Nessuna violazione: dieci pagine, tre larghezze, tre browser; più domanda aperta, menu, errori del modulo e invio respinto; più le sei scene in Chromium |
| Lighthouse su telefono | Servizi 96 e 97, altre pagine 100; accessibilità, buone pratiche e SEO sempre 100 |
| Durata di Servizi | 42,1–42,3 s nei tre browser |
| «Richiesta ricevuta» e conferma non partita | Testi giusti. Provato anche con la posta che respinge davvero la conferma: la richiesta arriva, la pagina dice che la conferma non è partita |
| Vecchio nome | Assente in testi, titoli, meta, dati strutturati e file compilati, anche in minuscolo. Guardate una per una le 56 schermate di Servizi: assente |

In Lighthouse alcune misure escono senza punteggio di prestazioni, con l'errore `NO_NAVSTART`: è la registrazione dello strumento che fallisce, e chiede di rilanciare. Valgono le misure riuscite: almeno due per pagina.

**Dopo il giro:** le prove non dipendono più dalla disposizione, ma da ruoli, nomi e testi, così reggono alla nuova grafica. Rilanciate tutte sul commit `3625c6e`: 575 superate, 4 saltate, nessuna fallita; `astro check` senza errori.

### Da decidere, non sono errori

- **Servizi non si può mettere in pausa.** Chi legge piano non può fermarsi su una scena: può solo saltare e poi tornare indietro a mano. «Salta» ed Esc fermano il movimento, e con «meno movimento» le scene sono ferme. Per il criterio WCAG 2.2.2 basta un modo per fermare il movimento: «Salta» ed Esc lo sono, e funzionano da tastiera. La pausa sarebbe più comoda, ma non è obbligatoria. È la scelta dell'utente.
- Restano in pagina le voci `[DA DEFINIRE]`: azienda nel piè di pagina, privacy, cookie, indirizzo di «Accedi».

### Non provato

- Safari, Firefox e telefoni veri; lettori di schermo.
- Sfocatura della barra e fluidità della presentazione fuori da Chromium: qui WebKit disegna senza scheda grafica.
- Script di Servizi molto lento: `frontend` segnala che per 3 secondi chi scorre può vedere spazio vuoto. Ho provato solo lo script che non arriva.
- Scheda davvero in secondo piano: ho simulato il segnale che la pagina riceve.
- Dito sullo schermo in Firefox e WebKit: lo strumento non lo trascina.
- Invio di email vere, sito pubblicato.

## 10. Per chi è: manca la nota sui dati di esempio

- **Passi:** apri `/per-chi-e/` e cerca «esempio» nel testo visibile.
- **Atteso:** una nota come in Servizi, «Dati, limiti e valori di esempio.».
- **Ottenuto:** è scritto solo nei testi alternativi.
- **Schermata:** `pagine/09-clienti-1440.png`

## 9. Per chi è: un cliente che sembra vero

- **Passi:** `/per-chi-e/`, riquadro «Consulente HACCP», schermata «I miei clienti».
- **Atteso:** nomi chiaramente finti, come «Trattoria da Esempio». La regola è niente nomi di clienti inventati.
- **Ottenuto:** «Zafferano Bistrot». Non ho controllato se esiste. Inoltre i due clienti sono «da configurare», mentre il testo promette controlli, non conformità e scadenze di ognuno.
- **Schermata:** `pagine/09-clienti-1440.png`

## 8. Testi alternativi oltre la parte visibile

- **Passi:** a 1440 px confronta i testi alternativi con le immagini: elenco della Home, telefono in apertura, riquadro «Titolare».
- **Atteso:** l'alternativo descrive quello che si vede.
- **Ottenuto:** Food cost parla di margine e prezzo consigliato, Lotti della tracciabilità, Documenti del manuale, Ispezione dell'avviso sul pacchetto, i telefoni degli 11 controlli eseguiti: tutte parti tagliate.
- **Schermata:** `pagine/08-alt-food-cost-1440.png`

## 7. Home: il tastierino copre gli orari

- **Passi:** Home a 1024 px, oppure a 480 px. Guarda l'elenco accanto a «Sai che cosa resta da controllare oggi».
- **Atteso:** si leggono gli orari: il testo accanto dice «ogni controllo è in un elenco, con il suo orario».
- **Ottenuto:** il tastierino copre più di metà della larghezza dell'elenco. A 1024 px si legge intero solo l'orario della prima riga, a 480 px quelli delle prime due. Misurato: succede a 1024 e 1040 px, non più a 1060; su telefono cresce da 412 a 540 px, non più a 580.
- A 1024 px anche «Azione correttiva» è piccola: 245 px, contro i 348 a 1440 px.
- **Schermata:** `pagine/07-da-fare-1024.png`

## 6. Home: l'immagine non conferma il testo accanto

- **Passi:** apri la Home e confronta testo e ritaglio di «Sai che cosa resta da controllare oggi» e di «Scadenze».
- **Atteso:** l'immagine mostra quello che il testo promette.
- **Ottenuto:**
  - Scadenze: il testo dice «entro 30 giorni», l'elenco del 16/12/2026 arriva al 25/01/2027, 40 giorni dopo.
  - Controlli: il testo promette il locale e i controlli fatti; il ritaglio mostra solo nome, orario e controlli da fare.
  - I controlli da fare sono 7 in cima alla pagina e 21 nel ritaglio poco sotto.
- **Schermate:** `pagine/06-da-fare-360.png`, `pagine/04-scadenze-360.png`

## 5. Home: bordi interrotti negli angoli

- **Passi:** Home, ritagli dell'etichetta «Mozzarella» e di «Azione correttiva».
- **Atteso:** bordo intero, oppure nessun bordo.
- **Ottenuto:** il bordo nero dell'etichetta e quello rosso dell'azione correttiva sono tagliati agli angoli; nell'etichetta manca il lato in basso.
- **Schermate:** `pagine/05-bordi-360.png`, `pagine/04-lotti-360.png`

## 4. Home su telefono: ritagli troppo piccoli

- **Passi:** Home a 360 e 390 px, elenco dei lotti sotto «Stampi le etichette» ed elenco «In scadenza o scaduti».
- **Atteso:** scritte leggibili.
- **Ottenuto:** schermate del computer rimpicciolite, con scritte di circa 5–6 px.
- **Schermate:** `pagine/04-lotti-360.png`, `pagine/04-scadenze-360.png`

## 3. Il codice QR porta a un indirizzo che non esiste

- **Passi:** apri `/servizi/`, scena «Un'etichetta per ogni lotto». Leggi il QR delle schermate `lotti-etichette-computer-2`, `-3`, `-4` e `lotti-etichette-telefono-2`, `-3`, `-4`.
- **Atteso:** non si legge, oppure porta a una pagina che esiste.
- **Ottenuto:** `http://localhost:5173/t/…/lotti/…`, l'indirizzo di prova del computer da cui viene la cattura. Chi lo inquadra vede un errore. Non contiene password né dati veri.
- **Schermata:** `pagine/03-qr-localhost.png`

## 2. Senza script le scene restano vuote

- **Passi:** 1440×900, blocca i file `.js`, apri `/servizi/` e scorri.
- **Atteso:** sei scene leggibili, come senza JavaScript.
- **Ottenuto:** circa 6.600 px vuoti e «Avvia» che non risponde. Ora le scene si leggono.
- **Schermata:** `pagine/02-senza-script.png`

## 1. «Riprendi» non fa niente a fine corsa

- **Passi:** 1440×900, «Salta alla demo», poi premi «Riprendi», in vista sotto la barra.
- **Atteso:** la presentazione riparte, oppure il pulsante non c'è.
- **Ottenuto:** nessun effetto.
- **Schermata:** `pagine/01-riprendi-a-fine-corsa.png`

---

# Archivio: versione a pagina unica

Problemi 1–19 della prima versione, tutti chiusi. La numerazione non c'entra con quella qui sopra.

Compito 1.8, navigazione e apertura. Primo giro: 15 dicembre 2026, build da copia pulita su `127.0.0.1:4341`.
Schermate in `schermate-problemi/`. Un problema si chiude solo dopo averlo riprovato.

| # | Gravità | A chi | Problema | Stato |
|---|---|---|---|---|
| 1 | Grave | frontend | Con il testo al 200% pulsanti e menu escono dallo schermo | Chiuso al secondo giro |
| 2 | Grave | frontend | La nota «valori di esempio» ha contrasto insufficiente | Chiuso al secondo giro |
| 3 | Minore | frontend | Con Tab si esce dal menu aperto e il focus finisce nascosto dietro | Chiuso al secondo giro; resta il caso all'indietro, problema 6 |
| 4 | Minore | frontend | Senza sfocatura, barra e menu lasciano leggere il testo sotto | Chiuso al secondo giro; aspetto da vedere su Safari e Firefox veri |
| 5 | Minore | frontend | Il menu del telefono resta aperto passando alla larghezza da computer | Chiuso al secondo giro |
| 6 | Minore | frontend | Maiusc+Tab a menu appena aperto porta il focus sul logo, coperto dal menu | Chiuso: riprovato nei tre browser |
| 7 | Grave | frontend | Banner su telefono: il testo sotto il titolo ha contrasto insufficiente | Chiuso: riprovato nei tre browser |
| 8 | Minore | frontend | «Registri il valore dal telefono»: da computer la schermata è quella del computer | Chiuso: ora è una schermata del telefono; vedi 19 |
| 9 | Minore | backend | Servizio email spento: il messaggio dice due volte di scrivere | Chiuso: riprovato nei tre browser |
| 10 | Minore | frontend | `npm audit`: 5 segnalazioni moderate, da `css-what` (dentro `svgo`, dentro Astro) | Chiuso: `npm audit` dà 0 segnalazioni |
| 11 | Grave | frontend | Privacy e cookie su telefono: «Richiedi una demo» non compare mai nella barra | Chiuso: riprovato nei tre browser |
| 12 | Minore | frontend | «Prezzi» e «Domande» nel menu si fermano 137–178 px troppo in alto | Chiuso: riprovato nei tre browser |
| 13 | Minore | frontend | 1024 px: «Sempre a portata di mano» con parole sole a capo e una voce isolata nella seconda riga | Chiuso: riprovato |
| 14 | Minore | frontend | 1024 px: card dei ruoli, la terza etichetta va sotto l'icona e abbassa titolo e testo | Chiuso: riprovato |
| 15 | Minore | frontend | Cornice del menu del consulente: sporge di 8 px oltre il margine a tutte le larghezze | Chiuso: riprovato |
| 16 | Minore | frontend | Apostrofi diversi: ’ in privacy e cookie, ' nel resto del sito | Chiuso: riprovato |
| 17 | Minore | backend, copywriter | Privacy: «in memoria per circa un'ora», ma senza nuovi invii i dati restano più a lungo | Chiuso: riprovato con una finestra breve |
| 18 | Minore | copywriter | «Preparare il controllo»: «controllo» vuol dire ispezione solo in quella card, altrove è quello quotidiano | Chiuso: testo riletto in pagina |
| 19 | Minore | frontend | Passi 1 e 2: stessi controlli con etichette diverse, e nel passo 2 l'ultima riga è tagliata a metà | Chiuso: riprovato a 390 e 1440 px |

## Controllo completo, giro 1 di 3: CONCLUSO il 16 dicembre 2026

Nessun problema aperto.

Le prove segnate A e B vengono da copie della notte (00:16 e 00:31). C è il commit `92eefdf`. La correzione del 19 è arrivata dopo: build e 318 prove su 318 rifatte anche lì, le altre no, perché cambia solo una schermata.

| Prova | Copia | Risultato |
|---|---|---|
| Installazione pulita, build, `npm audit` | C | 0 errori, 0 avvisi, 0 segnalazioni |
| Test di `backend` | C | 77 su 77 |
| `npm run test:sito` in Chromium, Firefox, WebKit | C | 318 su 318; stesso esito anche prima degli ultimi testi della home. Comprende «vuoto e inviato subito» e 4 prove nuove per i problemi 11 e 12 |
| axe sulla home a 390, 1024 e 1440 px, tre browser | C | Nessuna violazione |
| axe sulle altre cinque pagine, stesse larghezze | C, prima degli ultimi testi della home | Nessuna violazione |
| Contrasto del banner, da 320 a 1440 px, tre browser | C | Almeno 6,14:1 |
| Lighthouse su telefono, home, 3 giri | C | 99/100/100/100, LCP 2,1 s, CLS 0 |
| Lighthouse su demo, privacy e cookie, 1 giro | C, prima degli ultimi testi della home | 100 nelle quattro categorie |
| Testo al 100, 150 e 200%, quattro pagine, otto larghezze da 320 a 1920 px, tre browser | C | Nessuno scorrimento orizzontale, niente fuori schermo |
| Pagine intere guardate a occhio a 768, 1024 e 1920 px, privacy e cookie comprese | Stato delle 00:45; della home nuova riguardate 1024 e 1440 px per intero, 390 e 768 px in parte | Problemi 13–16, poi chiusi |
| «Invio non confermato»: rete assente e risposta illeggibile, tre browser | C, prima degli ultimi testi della home | Titolo e testo giusti, il focus va sull'avviso, i campi restano compilati, si può riprovare |
| Servizio email spento, tre browser | C, prima degli ultimi testi della home | Un solo invito a scrivere, con l'indirizzo |
| Barra della pagina demo | C | Nessun pulsante demo, come voluto |
| Meno movimento, meno trasparenza, senza JavaScript, dominio e «Accedi» finti | A | Superate; non ripetute su C |
| Contrasti sui pixel di tutte le pagine | B | Almeno 4,59:1 a parte il banner, poi corretto; non ripetuti su C |

**Due errori non confermati.** Su una copia delle 00:45, con il PC molto carico, due prove sono fallite una volta in WebKit: pagina demo non caricata in 45 secondi, e domanda «coperta» durante il giro con Tab. Ripetute 8 volte ciascuna: 16 su 16. Nelle due esecuzioni su C non sono tornate.

**Prova «servizio email spento».** A `frontend`, da `/mnt/c` e con tutti i processi in parallelo, è scaduta 3 volte su 3. Ora i server si scaldano prima delle prove (`tests/sito/posta-finta.ts`). Riprovato solo su disco Linux, dove passava già.

### Prove non eseguite

- **Safari e Firefox veri, iPhone e Android, lettori di schermo:** qui non ci sono.
- **Sfocatura in Firefox e WebKit:** i motori di prova non la disegnano.
- **Meno trasparenza in Firefox e WebKit:** provata solo in Chromium.
- **Email con un servizio vero:** non configurato, e serve il sì dell'utente.
- **Sito pubblicato (https, dominio, proxy):** non esiste ancora.
- **Siti dei concorrenti rivisti oggi:** usate le schermate del 15 dicembre.

### Confronto finale

Home intera da computer e prima schermata su telefono, accanto a SimpleHACCP, AutoHACCP e KitchenTrace. Dei concorrenti ho usato le schermate del 15 dicembre, senza tornare sui siti.

**Dove è più chiaro**

- Il titolo dice che cosa cambia oggi; gli altri tre dicono che tipo di prodotto sono.
- Il programma si vede intero, dritto e leggibile, su computer e telefono. SimpleHACCP in home non lo mostra, AutoHACCP ha telefoni inclinati.
- È l'unico dei quattro che mostra che cosa succede quando un valore è fuori limite.
- Il consulente ha uno spazio suo in home.
- Dice che cosa non promette, come KitchenTrace. SimpleHACCP parla di «conformità automatica».
- Modulo con quattro campi obbligatori e senza richieste di marketing; quello di AutoHACCP è più lungo.

**Dove è più debole**

- **Prezzo e prova:** qui né l'uno né l'altra. SimpleHACCP e AutoHACCP mostrano entrambi in home, KitchenTrace offre la prova.
- **Chi c'è dietro:** nessun nome, telefono, WhatsApp o persona. AutoHACCP mostra azienda, orari e recensioni; KitchenTrace il volto dello chef.
- **Programma in uso:** KitchenTrace ha registrazioni vere; qui le schermate sono provvisorie e manca quella in cui si scrive il valore.
- **Parole di cucina:** KitchenTrace parte dalle domande che fa l'ispettore; i nostri testi restano più da programma.

I primi tre punti dipendono da risposte o materiali dell'utente. Nessuno è un errore del sito.

### Lettura da ristoratore

Lettura mia, non una prova con clienti veri.

- **Si capisce subito:** che è per l'HACCP, per ristoranti, bar e laboratori, che si usa dal telefono e che segnala ciò che manca.
- **Resta senza risposta:** quanto costa più o meno; come si svolge la demo (al telefono, online, di persona) e quanto dura; chi imposta i controlli all'inizio; chi aiuta se qualcosa non va; dove stanno i dati. Servono risposte dell'utente, non vanno inventate.
- **Frena:** per sapere il prezzo bisogna lasciare i dati. Il sito lo dice con chiarezza, ma i concorrenti non lo chiedono.

### [DA DEFINIRE] rimasti in pagina

- **Piè di pagina, tutte le pagine:** ragione sociale, sede, partita IVA, email.
- **Privacy:** data, ragione sociale, sede, partita IVA, email, responsabile della protezione dei dati, registri dell'hosting, servizio email, hosting, trasferimenti fuori dallo Spazio economico europeo, periodo di conservazione. C'è anche il riquadro «Bozza da far verificare a un legale».
- **Cookie:** data, email, indirizzo dell'informativa del programma, stesso riquadro «Bozza».
- **Modulo:** l'email di contatto nei messaggi di errore, finché manca `EMAIL_CONTATTO`.
- **«Accedi»:** si vede ma non porta da nessuna parte, finché manca `PUBLIC_APP_URL`.

### Da confermare, non sono errori

- Titoli delle card delle funzioni a 18 px; le linee guida danno 22 px su computer e 20 px su telefono.
- Funzioni su 2 colonne accanto al menu del programma; le linee guida dicono 3 colonne.

## 19. Passi 1 e 2, schermate

- **Passi:** home, «Come funziona», confronta le schermate dei passi 1 e 2.
- **Ottenuto:** «Affettatrice» e «Pavimento cucina» sono «da fare dalle 23:00» nel passo 1 e «più tardi» nel passo 2. In fondo al passo 2 si vede mezza riga di «Tavoli sala».
- **Atteso:** la stessa etichetta nelle due schermate del telefono, e il taglio tra una riga e l'altra.
- **Schermata:** `19-passo-2-telefono.png`

## 11. Privacy e cookie senza pulsante demo su telefono

- **Passi:** `/privacy/` o `/cookie/` a 360, 390, 480 e 600 px, in cima e dopo lo scorrimento.
- **Atteso:** logo, pulsante primario e menu (linee guida, sezione 10).
- **Ottenuto:** il pulsante c'è ma è nascosto, nei tre browser. Da 768 px si vede, ma bianco invece che primario.
- **Causa:** la pagina esce con `data-primario-in-vista="false"`. Il CSS guarda solo se l'attributo c'è, quindi vale come acceso. Va tolto quando è falso.
- **Schermata:** `11-privacy-senza-demo-390.png`

## 12. Il menu si ferma nel punto sbagliato

- **Passi:** home a 1024 o 1440 px, appena caricata, clic su «Prezzi» o «Domande».
- **Atteso:** la sezione comincia a 92 px dall'alto, sotto la barra.
- **Ottenuto:** comincia a 229 px (1024) o 270 px (1440). In Chromium sempre, in Firefox e WebKit a volte. Il titolo si vede, ma sopra resta la fine di «Consulente».
- **Causa:** la schermata del consulente ha larghezza e altezza zero finché non si carica; quando arriva la pagina si allunga.
- **Schermata:** `12-salto-a-prezzi-1440.png`

## 13 e 14. Pagina a 1024 px

- **13:** «Ruoli diversi per chi lavora con / te», «Pulsante Emergenza, per i / guasti»; tre voci in una riga e una sola sotto. Atteso: due per riga, oppure quattro. `13-sempre-1024.png`
- **14:** «Chi lavora in cucina o in sala» va sotto l'icona, le altre due etichette restano accanto. Atteso: i tre titoli alla stessa altezza. `14-ruoli-1024.png`

## 15. Cornice del consulente

- **Ottenuto:** la cornice è un'ombra di 8 px attorno all'immagine: a 768 px parte da 24 px invece di 32, a 1024 e 1920 px sporge a destra. La cornice dell'apertura invece è allineata.

## 17. Durata in memoria di IP ed email

- **Letto nel codice, non provato:** `Limite` in `src/server/protezioni.ts` cancella i dati vecchi solo quando arriva un altro invio. Senza altri invii restano fino al riavvio.
- **Atteso:** quello che dice l'informativa, cioè circa un'ora.

## 7. Banner su telefono: contrasto

- **Passi:** home da 320 a 600 px, ultimo banner, riga «Compila il modulo: ti scriviamo noi…».
- **Atteso:** almeno 4,5:1.
- **Ottenuto:** 3,79 a 320 px, 4,31 a 360, 3,75 a 390, 3,90 a 430, 4,20 a 480, 4,16 a 600 (Chromium; Firefox e WebKit quasi uguali). Da 767 px in su almeno 5,5:1.
- **Causa:** la luce chiara del banner finisce sotto la fine del testo.
- **Schermata:** `07-banner-390.png`

## 8. Passo 2: schermata del computer per un'azione dal telefono

- **Passi:** home a 1440 px, «Come funziona», passo 2.
- **Atteso:** una schermata del telefono, come dice il titolo.
- **Ottenuto:** la tabella «Da fare oggi» del computer. A 390 px la versione è quella stretta.
- **Nota:** nell'anteprima non c'è la schermata in cui si scrive il valore: la soluzione piena aspetta le schermate vere.
- **Schermata:** `08-passo-2-computer.png`

## 9. Messaggio che si ripete

- **Passi:** servizio email non configurato, compila e invia.
- **Atteso:** un solo invito a scrivere, con l'indirizzo.
- **Ottenuto:** «In questo momento il modulo non può inviare richieste. Scrivici.» e subito sotto «Puoi anche scriverci a …».
- **Schermata:** `09-scrivici-doppio.png`

## 10. Segnalazioni di npm

- **Passi:** `npm audit` su una copia pulita.
- **Ottenuto:** 5 segnalazioni moderate, tutte dalla stessa catena `css-what` → `svgo` → `astro`.
- **Nota:** non ho verificato se quel codice gira anche a sito pubblicato. `npm audit fix --force` può cambiare versioni importanti: non lanciarlo senza provare.

## Secondo giro, 15 dicembre 2026

Build da una copia nuova, stesse prove nei tre browser. Le descrizioni dei problemi 1–5 più sotto sono quelle del primo giro.

| # | Che cosa ho riprovato | Risultato |
|---|---|---|
| 1 | Testo al 200% a 320, 360, 390, 768, 1024, 1280, 1440 e 1920 px; 125, 150 e 175% da 360 a 1280 px | Nessuno scorrimento orizzontale né elementi fuori. Barra alta 60–63 px. A 320 px il titolo arriva a circa 64 px invece di 72, cioè meno del 200%: scelta di `frontend` per non spezzare le parole, accettabile |
| 2 | Contrasto della nota a 390, 768 e 1440 px | Minimo 7,89:1 |
| 3 | Tab in avanti, pagina a 0, 120, 250 e 320 px | Il menu si chiude e l'elemento con il focus è visibile |
| 4 | Barra e menu nei motori che qui non disegnano la sfocatura | Il testo sotto si intravede appena; voci del menu almeno 9,3:1 |
| 5 | Da 768 a 1024 px e da 390 a 1280 px con il menu aperto | Il menu si chiude |

Rifatte anche le altre prove: 58 test su 58, sette larghezze, console, tastiera, contrasti (minimo 5,7:1), meno movimento, meno trasparenza (Chromium), axe senza violazioni, Lighthouse 100 nelle quattro categorie in tre giri. Il menu, ora più alto, scorre al suo interno sui telefoni in orizzontale.

**Da decidere, non è un errore:** barra all'88% e menu al 96% di bianco invece di 72% e 86% delle linee guida. Lo porta `frontend` al coordinatore.

## 6. Maiusc+Tab dal menu appena aperto

- **Passi:** 390 px, apri il menu con Invio, premi Maiusc+Tab.
- **Atteso:** il focus resta su un elemento visibile, oppure il menu si chiude.
- **Ottenuto:** il menu resta aperto e il focus va sul logo, coperto dalla voce «Funzioni». Uguale nei tre browser.
- **Causa:** all'apertura il focus resta sul pulsante «Apri il menu», fuori dal pannello, quindi la chiusura all'uscita non scatta.
- **Nota:** il difetto c'era già al primo giro; allora avevo provato solo Tab in avanti.
- **Riprova:** ora il focus entra nel menu all'apertura. La prova automatica fallisce sulla versione vecchia e passa su quella corretta, nei tre browser.
- **Schermata:** `06-shift-tab-logo-coperto.png`

## 1. Testo al 200%: contenuti fuori dallo schermo

- **Passi:** apri `/` a 360, 390, 1024 e 320 px; imposta `html { font-size: 200% }`.
- **Atteso:** tutto leggibile e usabile, senza scorrimento orizzontale.
- **Ottenuto**, uguale nei tre browser salvo pochi pixel:
  - 360 e 390 px: la pagina scorre di lato di 111 e 81 px. «Richiedi una demo» nella barra e il pulsante del menu escono a destra; il pulsante del menu non si vede senza scorrere. Anche i due pulsanti dell'apertura superano il bordo.
  - 320 px: i due pulsanti dell'apertura sono tagliati e non si può scorrere per vederli.
  - 1024 px: scorrimento di circa 245 px, demo della barra quasi tutta fuori, barra alta 158 px, testo introduttivo stretto a 197 px (una o due parole per riga), pulsante primario a 1.796 px dall'alto.
  - 1280 px: barra alta 158 px; in Chromium scorrimento di 4 px.
- **Da quando:** a 360 px qualcosa esce già al 125%, a 390 e 1024 px al 150%.
- **Causa probabile:** testi che non vanno a capo nei pulsanti e nelle etichette; passaggio alla barra da computer deciso in px, che non segue il testo.
- **Schermate:** `01-testo200-360.png`, `01-testo200-320.png`, `01-testo200-1024.png`

## 2. Nota sotto le schermate: contrasto

- **Passi:** misura il testo «Giornata, dati e valori di esempio…» sul fondo reale.
- **Atteso:** almeno 4,5:1 (linee guida, sezione 9).
- **Ottenuto:** nel punto peggiore da 3,72 a 4,02:1 in tutti e tre i browser, a 390, 768 e 1440 px. Testo `#3F5576` su fondo fino a `rgb(158 186 206)`.
- **Causa:** l'ombra profonda della cornice cade sulla nota. A 390 px, senza ombra, il punto più scuro passa da `rgb(158 185 206)` a `rgb(181 210 229)`.
- **Perché conta:** è la frase che dice che i valori sono di esempio. Lighthouse e axe non segnalano un errore: axe lascia il contrasto «da valutare» a mano.
- **Schermata:** `02-nota-390.png`

## 3. Focus nascosto dietro il menu

- **Passi:** 390 px, scorri di circa 250 px, apri il menu con Invio, premi Tab sette volte.
- **Atteso:** il focus resta nel menu, oppure il menu si chiude quando il focus esce.
- **Ottenuto:** il menu resta aperto e il focus va su «Richiedi una demo» dell'apertura. In Firefox e WebKit il pulsante è coperto dal menu; in Chromium la pagina torna in alto e il pulsante si vede.
- **Schermata:** `03-fuoco-dietro-menu.png`

## 4. Barra e menu senza sfocatura

- **Passi:** 390 px, WebKit: apri il menu in cima alla pagina. Firefox e WebKit: scorri fino alle schermate.
- **Atteso:** voci leggibili anche dove la sfocatura non c'è.
- **Ottenuto:** il titolo della pagina si legge attraverso il menu (WebKit); il testo delle schermate si mescola a logo e voci della barra (entrambi). Il contrasto resta sufficiente, minimo 5,5:1 sulle voci.
- **Limite della prova:** una pagina di controllo minima mostra che su questo computer i due motori di prova **non disegnano mai** la sfocatura, nemmeno fuori dal menu. Non dimostra quindi un difetto in Safari o Firefox veri. Anche il commento in `Navigazione.astro` («Firefox non sfoca dietro i popover») potrebbe nascere da questo limite.
- **Proposta:** un fondo più pieno per menu e barra, che regga con e senza sfocatura; poi verifica su un iPhone vero.
- **Schermate:** `04-menu-senza-sfocatura.png`, `04-barra-senza-sfocatura.png`

## 5. Menu aperto quando lo schermo si allarga

- **Passi:** 390 px, apri il menu, allarga a 1280 px (succede ruotando un tablet da 768 a 1024 px).
- **Atteso:** il menu del telefono si chiude.
- **Ottenuto:** resta aperto a tutta larghezza e copre la barra, nei tre browser.
- **Schermata:** `05-menu-aperto-1280.png`

## Prove superate al primo giro

| Prova | Risultato |
|---|---|
| Build e test | Installazione e build senza errori, 58 test su 58 |
| Sette larghezze, tre browser, testo normale | Nessuno scorrimento orizzontale, sovrapposizione o testo fuori; anche a 320 px. Scansione da 320 a 1940 px ogni 15: nessun difetto visibile |
| Console e rete | Nessun errore, avviso o richiesta fallita |
| Prima schermata a 390×844 | Titolo, testo, due pulsanti e inizio del telefono visibili |
| Bersagli al tocco | Almeno 48 px a 360, 390 e 768 px |
| Tastiera | Ordine logico, «Vai al contenuto» funziona, focus sempre 2 px `#275186`; menu: Invio, Esc, X, clic fuori e scelta di una voce funzionano, il focus torna al pulsante |
| Contrasti | Tutti gli altri testi almeno 5,5:1, misurati sui pixel anche durante lo scorrimento |
| Meno movimento | Scorrimento dolce spento, menu solo in dissolvenza |
| Meno trasparenza | Superfici piene e nessuna sfocatura (provato solo in Chromium) |
| axe, tre browser | Nessuna violazione a 390 e 1440 px; contrasti lasciati da valutare e misurati a mano |
| Lighthouse su telefono, 3 giri | 100 in prestazioni, accessibilità, buone pratiche e SEO; LCP 1,7 s, CLS 0. Server locale e pagina ancora parziale: da rifare alla fine |
| Linee guida | Caratteri, colori, raggi, ombre, vetro, luci, pulsanti e altezza della barra corrispondono |
| Un solo pulsante primario | Sì: quello della barra si accende solo quando l'altro esce dalla vista |
| Vecchio nome e parole vietate | Assenti in pagina, nei sorgenti del sito e nelle schermate visibili. «Conformità» compare solo in «non conformità» |

## Attesi, non sono errori

- `/richiedi-demo/` risponde 404: pagina della fase 3.
- `#funzioni`, `#come-funziona`, `#per-chi-e`, `#prezzi`, `#domande`: sezioni non ancora presenti.
- «Accedi» non ha indirizzo e non si raggiunge con Tab: manca l'indirizzo dell'app (`da-definire.md`, voce 6).
- Piè di pagina assente, quindi manca ancora la frase obbligatoria.
- `canonical` assente finché il dominio non è deciso.

## Non provato

- Safari e Firefox veri, iPhone e Android veri, lettori di schermo.
- Sfocatura in Firefox e WebKit (vedi problema 4).
- Moduli e pagine della fase 3.
