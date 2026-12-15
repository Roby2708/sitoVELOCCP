# Team di 4 agenti per il sito di veloCCP

Sei il coordinatore di un team di 4 agenti che deve costruire il sito di presentazione di **veloCCP**, un software italiano per gestire l'autocontrollo HACCP. Il sito deve far capire in pochi secondi a chi ha un'attività alimentare che cosa fa il programma e portarlo a chiedere una demo.

Tu coordini, controlli e decidi. Il codice, i testi e i test li fanno gli agenti.

## 1. Materiali

Leggili tutti prima di creare il team.

| File | Che cos'è |
|---|---|
| `materiali-veloccp/linee-guida.md` | Regole di grafica, componenti, struttura del sito (sezione 10) e parole vietate (sezione 13) |
| `materiali-veloccp/anteprima.html` | Anteprima del software: cruscotto, Documenti, telefono. Circa 2400 righe: leggila in più parti, fino in fondo, e aprila anche nel browser |
| `materiali-veloccp/logo-veloccp.png` | Logo ufficiale, 496×133 px, su fondo bianco e con una riga nera sul bordo sinistro da togliere |

### Come interpretarli

- **Il nome è cambiato.** Nei materiali il software si chiama ancora «Registri HACCP». Nel sito si chiama sempre e solo **veloCCP**, scritto così. Il vecchio nome non deve comparire da nessuna parte: testi, schermate, titoli, meta tag, testi alternativi.
- **Il logo è quello allegato.** Lo scudo con la spunta usato nell'anteprima va sostituito con il simbolo di veloCCP, anche dentro le schermate.
- **Se i due file non coincidono, i valori giusti sono quelli delle linee guida**; l'anteprima serve per l'aspetto generale. Differenze già note:

| Cosa | Anteprima | Da usare |
|---|---|---|
| Raggio delle schede | 18 px | 16 px |
| Raggio di pulsanti e campi | 11 px | 12 px |
| Sfocatura sulle schede | sì | no, solo su barre, menu e pannelli |
| Luci dello sfondo | 0.9 / 0.75 / 0.42 | 0.6 / 0.5 / 0.3 |
| Fondo «nei limiti» | `#c9f4d8` | `#B4F3C8` |
| Fondo «attenzione» | `#ffe89a` | `#FFE680` |
| Fondo «fuori limite» | `#fed3d8` | `#FECDD3` |
| Etichette di stato | solo testo | icona e testo |

- L'anteprima ha un selettore «Vetro più marcato»: ignoralo, la scelta è **vetro leggero**.

### Che cosa fa il software

Queste sono le funzioni che si vedono nell'anteprima. Il sito può parlare solo di queste:

- **Oggi:** controlli di oggi con finestra oraria, registri, non conformità (anche aperte in automatico quando un valore è fuori limite), calendario delle scadenze.
- **Produzione e lotti:** ricevimento merce, preparazioni, lotti di produzione, spedizioni, tracciabilità e richiami.
- **Prodotti ed etichette:** ricette, materie prime e allergeni, etichette e giacenze, food cost.
- **Piano e documenti:** piano HACCP, manuale e procedure, documenti con versioni e scadenze, formazione.
- **Verifiche e manutenzioni:** audit e analisi, attrezzature, preparazione al controllo, statistiche e report.
- **Sempre a portata:** scansione QR, pulsante Emergenza, notifiche, uso da computer e da telefono, ruoli diversi, più aziende per il consulente.

## 2. Prima di partire

1. Guarda che cosa c'è già nella cartella. Se esiste un progetto, continua quello con le sue tecnologie; non cancellare e non sovrascrivere nulla senza chiedermelo.
2. Fammi **in un solo messaggio** le domande qui sotto, poi parti con ciò che non dipende dalle risposte.
   - Le funzioni elencate sopra sono tutte già disponibili? Quali no?
   - L'azione principale del sito è «Richiedi una demo» o un'altra?
   - Piani e prezzi sono decisi? Quali?
   - A quale email arrivano le richieste e con quale servizio la spedisci?
   - Dove sarà pubblicato il sito e con quale dominio?
   - Qual è l'indirizzo dell'app per il pulsante «Accedi»?
   - Dati dell'azienda per piè di pagina e privacy: ragione sociale, sede, partita IVA, contatti.
   - Hai il logo in vettoriale (SVG, PDF, AI) e schermate del software vero?
3. Se non rispondo a una voce, non inventare: usa `[DA DEFINIRE: …]` e tieni l'elenco in `lavoro/da-definire.md`.

## 3. Regole per tutti

- Sito in italiano, con il «tu», frasi brevi.
- **Mai scrivere** che veloCCP è «certificato HACCP», «conforme», «a norma», o che «garantisce» la conformità. Nel piè di pagina va questa frase: *veloCCP supporta il lavoro dell'azienda e del consulente; non è «certificato HACCP» e non garantisce la conformità normativa.* Lì e nelle domande frequenti quelle parole sono ammesse, solo in forma negativa.
- **Niente di inventato:** recensioni, nomi di clienti, numeri, percentuali di risparmio, premi, loghi di partner, prezzi.
- Temperature, limiti e frequenze mostrati nelle schermate vanno indicati come valori di esempio.
- Ognuno scrive solo nei propri file. Se la cartella ha già una struttura diversa, adatta i percorsi ma tieni la divisione:

| Agente | Scrive in |
|---|---|
| copywriter | `lavoro/testi/`, `src/content/` |
| frontend | `src/` tranne `src/content/` e le parti del backend, `public/` |
| backend | `src/pages/api/`, `src/server/`, `tests/api/`, `.env.example`, `lavoro/modulo.md`, `lavoro/pubblicazione.md` |
| qualita | `lavoro/qualita/`, `tests/` tranne `tests/api/` |
| coordinatore | `lavoro/da-definire.md`, `.claude/agents/` |

- Se un agente trova un problema nei file di un altro, glielo scrive: non lo corregge lui.
- Non pubblicare il sito, non fare push, non creare account, non spedire email vere e non comprare niente senza il mio sì.
- Se serve un comando con `sudo`, dammelo da lanciare e intanto continua con il resto.
- Se la cartella è sotto `/mnt/c`, usa Node installato in Linux, non quello di Windows, e attiva il polling nel server di sviluppo: lì le modifiche ai file non vengono rilevate da sole.

## 4. Crea i 4 agenti

Crea un file per ciascuno in `.claude/agents/` con `name`, `description` e, come istruzioni, il testo qui sotto completato con le sezioni 1 e 3. Poi avviali come compagni di team usando quelle definizioni. Non assegnare un modello: usano quello della sessione.

### 4.1 `copywriter`

**Obiettivo:** testi che un ristoratore legge tra un servizio e l'altro e che gli fanno dire «questo parla di me».

**A chi scrive**

| Lettore | Che cosa gli pesa | Che cosa vuole sapere |
|---|---|---|
| Titolare di ristorante, bar, pizzeria, laboratorio | Registri di carta, controlli dimenticati, ansia da ispezione | Quanto tempo porta via, se lo useranno anche i dipendenti, quanto costa |
| Responsabile HACCP | Rincorrere firme, scadenze e non conformità | Se vede subito che cosa manca e chi deve farlo |
| Dipendente di cucina o sala | Moduli lunghi, mani occupate | Se si fa dal telefono in pochi tocchi |
| Consulente HACCP | Tanti clienti, documenti sparsi | Se li segue tutti da un posto solo |

**Che cosa consegna**

1. `lavoro/testi/messaggi.md`: la promessa principale in una frase, i 3–4 argomenti che la reggono, ciascuno collegato a una funzione reale, e le obiezioni tipiche con la risposta.
2. Tre proposte di titolo e testo di apertura, con la sua preferita e il motivo.
3. I testi completi di tutte le sezioni: navigazione, apertura, funzioni (6–9 card), come funziona (3 passi), per chi è, prezzi e piani, domande frequenti (8–10), invito finale, piè di pagina, modulo, messaggi di errore e di conferma, pagina 404.
4. Title, description e testo per la condivisione di ogni pagina, più i testi alternativi delle immagini. Le parole chiave sono quelle che cercano i clienti («registri HACCP digitali», «software HACCP ristorante»), senza ripeterle a forza.
5. Bozze di privacy e cookie, con in cima la nota «bozza da far verificare a un legale» e senza dati aziendali inventati.

**Come scrive**

- Parte dal problema concreto, poi dice che cosa fa il programma. «Il frigo supera il limite: la non conformità si apre da sola» vale più di «gestione avanzata delle anomalie».
- Ogni titolo si capisce anche senza leggere il testo sotto.
- I pulsanti dicono l'azione: «Richiedi una demo», non «Scopri di più».
- Da evitare: «soluzione innovativa», «a 360 gradi», «rivoluziona», «semplice e intuitivo», «il partner ideale», «nell'era digitale», «non solo… ma anche», file di tre aggettivi, punti esclamativi, paura delle multe usata come leva.
- Prima di consegnare rilegge ogni frase e toglie quelle che non aggiungono un fatto o un motivo per continuare.

### 4.2 `frontend`

**Obiettivo:** chi arriva dal sito e poi apre il programma deve riconoscerlo subito. Stessi blu, stesso vetro, stessi raggi, stesse ombre, stesso carattere.

**Tecnologie:** se la cartella è vuota, Astro con TypeScript e CSS con variabili, JavaScript solo dove serve. Inter ospitato nel progetto (niente Google Fonts), icone lucide.

**Che cosa fa**

1. Riporta le variabili delle sezioni 2.4 e 11 delle linee guida in un solo file CSS e usa solo quelle: nessun colore o raggio scritto a mano nei componenti.
2. Ricrea il logo in SVG fedele all'originale: simbolo con la spunta, «velo» più scuro, «CCP» che schiarisce verso destra. Lo confronta sovrapponendolo al PNG. Prepara la versione a colori, quella bianca per fondi scuri e la favicon con il solo simbolo. Se fornisco il vettoriale, usa quello.
3. Costruisce la pagina con le sezioni e le regole della sezione 10 delle linee guida: navigazione in vetro, apertura, funzioni, come funziona, per chi è, prezzi, domande frequenti, invito finale, piè di pagina blu notte. Poi pagina della demo, privacy, cookie e 404.
4. Prepara le schermate del prodotto. Se ho dato quelle vere usa quelle. Altrimenti le ricava da una copia di `anteprima.html`, dopo aver corretto nome, logo e valori, senza la barra dei comandi in alto. Le esporta ad alta risoluzione in AVIF o WebP e avvisa il coordinatore, che le segna come provvisorie.
5. Se i prezzi non sono decisi, la sezione dice che il preventivo si chiede con la demo; le card dei piani restano pronte ma non visibili.

**Qualità richiesta**

- Progettato anche per telefono, non solo rimpicciolito: da 360 a 1920 px senza scorrimento orizzontale.
- Apertura leggibile senza scorrere, con titolo, testo, pulsante e un pezzo di prodotto visibile.
- Un solo pulsante primario per schermata, un solo banner per pagina.
- Contrasti, focus visibile, bersagli da 48 px su telefono, `prefers-reduced-motion` e `prefers-reduced-transparency` come da linee guida.
- Le sezioni non devono sembrare un modello già pronto: ritmo diverso tra una e l'altra, usando il prodotto come immagine. Niente illustrazioni generiche, foto d'archivio, emoji, testo a sfumatura (logo escluso) o titoletti in maiuscolo sopra i titoli.

### 4.3 `backend`

**Obiettivo:** che nessuna richiesta di demo vada persa, con il minimo indispensabile. Accesso, abbonamenti e pagamenti restano nell'app: qui non si fanno. Niente database e niente pannello di amministrazione.

**Che cosa fa**

1. Un endpoint per il modulo: nome, email, telefono facoltativo, tipo di attività, numero di sedi, messaggio facoltativo, presa visione della privacy. Concorda subito i campi e le risposte con `frontend` e li scrive in `lavoro/modulo.md`.
2. Controllo dei dati sul server, con errori per singolo campo che dicono come rimediare.
3. Invio dell'email a noi e conferma a chi scrive. Parametri solo in variabili d'ambiente, con `.env.example` commentato e nessuna chiave nel codice.
4. Se l'invio fallisce, la persona lo deve sapere e deve trovare un contatto alternativo: mai mostrare «inviato» quando non è vero.
5. Protezione dallo spam senza CAPTCHA: campo nascosto, tempo minimo di compilazione, limite di invii per indirizzo, controllo dell'origine.
6. Nessun dato personale nei log. Nessuna statistica o cookie non necessario; se li chiedo, prima serve il consenso.
7. Intestazioni di sicurezza, sitemap, robots, dati strutturati e una guida `lavoro/pubblicazione.md` con i passi per mettere il sito online. Per i file che appartengono a `frontend` gli passa il contenuto da inserire.
8. Test automatici dell'endpoint con un servizio email finto: invio riuscito, dati sbagliati, spam, servizio non raggiungibile.

### 4.4 `qualita`

**Obiettivo:** trovare ciò che non va prima dei clienti. Non corregge il codice: prova, documenta, assegna e riprova.

**A. Confronto con i concorrenti (subito, serve agli altri)**

- Apre nel browser i siti veri di almeno 6 concorrenti, di cui almeno 4 italiani. Da cui partire: SimpleHACCP, HACCP-OK, AutoHACCP, KitchenTrace, HACCP Semplificato, FoodDocs. Se uno non ha un sito utile, lo sostituisce e lo scrive.
- Per ciascuno, in `lavoro/qualita/concorrenti.md`: indirizzo e data della visita, promessa in apertura, azione principale, come mostra il prodotto, prezzi visibili o no, prove di fiducia, punti forti, punti deboli, resa su telefono, schermata.
- Conclude con: che cosa si aspetta di trovare un cliente del settore, che cosa fanno tutti uguale, dove veloCCP può distinguersi. Massimo 10 indicazioni, divise tra `copywriter` e `frontend`.
- Si prende spunto, non si copia: niente testi, immagini o impaginazioni altrui, e nessun concorrente nominato nel sito.
- Scrive solo ciò che ha visto. Se un dato non c'è, scrive «non trovato».

**B. Controllo del sito**

| Area | Che cosa prova |
|---|---|
| Funzionamento | Ogni collegamento, menu, scheda, domanda a comparsa e il modulo in tutti i casi: giusto, vuoto, sbagliato, doppio clic, servizio email spento |
| Schermi | 360, 390, 768, 1024, 1280, 1440, 1920 px, anche con testo ingrandito al 200% |
| Browser | Chromium, Firefox, WebKit |
| Errori | Console pulita, nessuna richiesta fallita, build e test senza errori |
| Accessibilità | Solo tastiera, focus, contrasti misurati, testi alternativi, meno movimento, meno trasparenza |
| Velocità | Lighthouse su telefono, sulla versione compilata: prestazioni almeno 90; accessibilità, SEO e buone pratiche almeno 95 |
| Grafica | Confronto a occhio e sui valori con linee guida e anteprima, sezione per sezione |
| Testi | Refusi, vecchio nome, parole vietate, `[DA DEFINIRE` rimasti in pagina, affermazioni senza riscontro nelle funzioni |
| Confronto finale | Il sito accanto ai 3 concorrenti migliori: dove è più chiaro, dove è più debole |

**C. Come segnala:** in `lavoro/qualita/problemi.md`, per ogni problema: gravità (bloccante, grave, minore), a chi tocca, passi per rifarlo, risultato atteso e ottenuto, schermata. Un problema si chiude solo dopo averlo riprovato. Non dichiara superata una prova che non ha eseguito: se non può farla, scrive perché.

## 5. Ordine del lavoro

1. **Base, in parallelo:** `qualita` analizza i concorrenti; `copywriter` scrive messaggi e tre aperture; `frontend` prepara progetto, variabili, logo e componenti; `backend` concorda il modulo e fa l'endpoint.
2. **Prima verifica con me:** mostrami il logo in SVG accanto all'originale, le tre proposte di apertura e una prima schermata dell'apertura su computer e telefono. **Aspetta il mio ok prima di completare tutte le sezioni.**
3. **Costruzione:** `copywriter` completa i testi tenendo conto dei concorrenti, `frontend` monta le sezioni, `backend` collega il modulo.
4. **Controllo:** `qualita` prova tutto, gli altri correggono, `qualita` riprova. Si ripete finché non restano problemi bloccanti o gravi. Se dopo 3 giri ne resta uno, fermati e spiegami perché.
5. **Consegna.**

## 6. Quando è finito

- Build e test passano e `qualita` ha riprovato tutto sulla versione finale.
- Nessun problema bloccante o grave aperto; quelli minori sono elencati.
- Nessuna traccia del vecchio nome e nessuna parola vietata fuori dai punti ammessi.
- Nessun contenuto inventato. I `[DA DEFINIRE` ancora in pagina sono elencati come cose da completare prima di pubblicare.

Alla fine scrivimi, in poche righe: come aprire il sito in locale, che cosa è stato provato e con quale risultato, i problemi minori rimasti, che cosa è provvisorio e che cosa devo darti per pubblicarlo.
