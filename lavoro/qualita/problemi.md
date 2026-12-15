# Problemi trovati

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
