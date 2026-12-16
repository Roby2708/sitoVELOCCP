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
| 7 | Grave | frontend | Banner su telefono: il testo sotto il titolo ha contrasto insufficiente | Corretto da `frontend` (build delle 00:41), **da riprovare** |
| 8 | Minore | frontend | «Registri il valore dal telefono»: da computer la schermata è quella del computer | Aperto |
| 9 | Minore | backend | Servizio email spento: il messaggio dice due volte di scrivere | Aperto |
| 10 | Minore | frontend | `npm audit`: 5 segnalazioni moderate, da `css-what` (dentro `svgo`, dentro Astro) | Aperto, da valutare |
| 11 | Grave | frontend | Privacy e cookie su telefono: «Richiedi una demo» non compare mai nella barra | Aperto |
| 12 | Minore | frontend | «Prezzi» e «Domande» nel menu si fermano 137–178 px troppo in alto | Aperto |
| 13 | Minore | frontend | 1024 px: «Sempre a portata di mano» con parole sole a capo e una voce isolata nella seconda riga | Aperto |
| 14 | Minore | frontend | 1024 px: card dei ruoli, la terza etichetta va sotto l'icona e abbassa titolo e testo | Aperto |
| 15 | Minore | frontend | Cornice del menu del consulente: sporge di 8 px oltre il margine a tutte le larghezze | Aperto |
| 16 | Minore | frontend | Apostrofi diversi: ’ in privacy e cookie, ' nel resto del sito | Aperto |
| 17 | Minore | backend, copywriter | Privacy: «in memoria per circa un'ora», ma senza nuovi invii i dati restano più a lungo | Aperto |
| 18 | Minore | copywriter | «Preparare il controllo»: «controllo» vuol dire ispezione solo in quella card, altrove è quello quotidiano | Aperto |

## Controllo completo, giro 1 di 3: SOSPESO il 16 dicembre 2026 alle 00:43

Pausa chiesta dall'utente. Il giro non è concluso. Prove fatte su due copie dei file di lavoro: A (00:16) e B (00:31). Non comprendono le ultime correzioni, build delle 00:41.

### Prove concluse

| Prova | Copia | Risultato |
|---|---|---|
| Installazione pulita e build | A, B | 0 errori |
| Test di `backend` | A, B | 61 su 61, poi 63 su 63 |
| Test del sito in Chromium, Firefox, WebKit | A, B | 303 su 303, tutte e due le volte |
| Testo a 125, 150, 175 e 200%, sei pagine, da 320 a 1280 px; larghezze da 320 a 1940 px | A | Nessuno scorrimento orizzontale nei tre browser |
| axe, sei pagine a 390 e 1440 px, più domande aperte, menu, errori, invio respinto e riuscito | A | Nessuna violazione nei tre browser. I contrasti che axe non sa valutare li ho misurati a parte |
| Contrasti misurati sui pixel, home, demo, privacy e 404 a 390, 768 e 1440 px | B | Solo il problema 7. Altri testi almeno 4,59:1 |
| Lighthouse su telefono, 3 giri per pagina | A | Home 99/100/100/100, LCP 2,0–2,1 s; demo e privacy 100 in tutto |
| Lighthouse, pagina demo, 3 giri | B | 100 in tutto |
| Meno movimento | A | Nessuno spostamento, solo il cambio di colore del pulsante |
| Meno trasparenza, home e demo (solo Chromium) | A | Niente vetro; restano tenui solo i riquadri delle icone |
| Senza JavaScript | A | Tutti i titoli di sezione visibili |
| Modulo, stati | A | In corso, errori, invio respinto e riuscito a posto; il focus va sul messaggio |
| Dominio e «Accedi» finti in compilazione | A | Canonical, sitemap, robots, immagine di condivisione e collegamento «Accedi» corretti |
| Grafica a 390 e 1440 px | A, B in parte | Colori, raggi, spazi e caratteri come da linee guida, salvo le voci «Da confermare» |

### Da fare alla ripresa, su una copia dello stato salvato in git

- Riprovare il problema 7 nei tre browser, da 320 a 1440 px.
- Lanciare la prova nuova «vuoto e inviato subito» in `tests/sito/modulo.spec.ts`: **aggiunta, ma non ho un risultato**. A mano, sulla copia B, il comportamento era giusto nei tre browser.
- Ripetere axe e Lighthouse della home sulla versione nuova: li avevo avviati, ma i risultati sono andati persi.
- Avviso «Invio non confermato» e barra della pagina demo senza pulsante, nuovi dopo la copia A.
- Rileggere tutti i testi nella versione finale: refusi e riscontro con l'anteprima.
- Guardare le pagine a 768, 1024 e 1920 px, privacy e cookie per intero.
- Completare il confronto con i concorrenti e la lettura «da ristoratore».
- Inviare l'elenco unico a tutti e il riepilogo al coordinatore.

Non provabili qui: Safari e Firefox veri, telefoni veri, lettori di schermo, sfocatura in Firefox e WebKit.

### Confronto finale

Home intera da computer e prima schermata su telefono, accanto a SimpleHACCP, AutoHACCP e KitchenTrace. Dei concorrenti ho usato le schermate del 15 dicembre, senza tornare sui siti.

**Dove è più chiaro**

- Il titolo dice che cosa cambia oggi; gli altri tre dicono che tipo di prodotto sono.
- Il programma si vede intero, dritto e leggibile, su computer e telefono. SimpleHACCP in home non lo mostra, AutoHACCP ha telefoni inclinati.
- È l'unico dei quattro che mostra che cosa succede quando un valore è fuori limite.
- Il consulente ha uno spazio suo in home.
- Dice che cosa non promette. SimpleHACCP parla di «conformità automatica».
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
