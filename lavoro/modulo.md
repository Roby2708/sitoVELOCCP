# Modulo «Richiedi una demo»

Accordo tra `frontend` e `backend`, confermato da entrambi il 15/12/2026. Il modulo starà in `/richiedi-demo/`. Il codice che fa fede è in `src/server/campi.ts`.

## Richiesta

`POST /api/demo`, stessa origine del sito. Altri metodi: 405.

| Invio | Content-Type | Risposta |
|---|---|---|
| Con JavaScript (`fetch`) | `application/json` | JSON |
| Senza JavaScript (`<form method="post" action="/api/demo">`) | `application/x-www-form-urlencoded` | 303 a `/richiesta-ricevuta/` se è andata; altrimenti una pagina HTML con gli errori |

Un modulo inviato con `Accept: application/json` riceve JSON. Dimensione massima: 20 KB. `multipart/form-data` non è accettato.

## Campi

Gli spazi all'inizio e alla fine vengono tolti. In JSON i valori possono essere stringhe; `sedi` e `tempo` anche numeri, `privacy` anche `true`.

| `name` | Obbligatorio | Regole | Suggerimenti per l'HTML |
|---|---|---|---|
| `nome` | sì | 2–100 caratteri, su una riga | `autocomplete="name" maxlength="100"` |
| `email` | sì | indirizzo valido, al massimo 254 caratteri | `type="email" autocomplete="email" maxlength="254"` |
| `telefono` | no | 6–15 cifre; ammessi `+`, spazi, punti, trattini, barre, parentesi; al massimo 30 caratteri | `type="tel" autocomplete="tel" maxlength="30"` |
| `attivita` | sì | uno dei valori qui sotto | `<select>` con prima voce vuota |
| `sedi` | sì | numero intero da 1 a 999; per i consulenti, le aziende seguite | `type="number" min="1" max="999" step="1" inputmode="numeric"` |
| `messaggio` | no | al massimo 2000 caratteri | `maxlength="2000"` |
| `privacy` | sì | `si` (o `true` in JSON) | casella con `value="si"`, mai già spuntata |
| `nota_interna` | – | campo trappola: deve restare vuoto | vedi sotto |
| `tempo` | – | millisecondi dal caricamento della pagina all'invio | `type="hidden" value=""`, riempito da JavaScript |

Valori di `attivita`: i codici sono fissi, le etichette le può cambiare `copywriter`.

| Valore | Etichetta |
|---|---|
| `ristorante` | Ristorante o pizzeria |
| `bar` | Bar o gelateria |
| `panificio` | Panificio o pasticceria |
| `negozio` | Negozio alimentare o gastronomia |
| `produzione` | Laboratorio o azienda di produzione |
| `mensa` | Mensa o catering |
| `consulente` | Consulente HACCP |
| `altro` | Altro |

### Campi antispam

- `nota_interna`: dentro un contenitore spostato fuori dallo schermo con il CSS (non `type="hidden"`, non `display:none`), con `aria-hidden="true"`; sul campo `tabindex="-1" autocomplete="off"` ed etichetta «Lascia vuoto questo campo».
- `tempo`: sotto 3000 ms la richiesta è respinta. Se è vuoto (JavaScript spento) questo controllo si salta e valgono gli altri: meglio un messaggio di spam in più che una richiesta persa.

## Risposte JSON

Riuscita, 200:

```json
{ "ok": true, "conferma": true, "messaggio": "Ti abbiamo mandato un'email di conferma." }
```

`conferma: false` significa che **la richiesta ci è arrivata** ma non è partita la conferma a chi scrive, per un errore o perché è stato raggiunto il tetto orario. Si mostra la riuscita, con il `messaggio` ricevuto.

Errore:

```json
{
  "ok": false,
  "codice": "dati_non_validi",
  "messaggio": "Controlla i campi segnalati e invia di nuovo.",
  "errori": { "email": "Scrivi un indirizzo email completo, per esempio nome@azienda.it." },
  "contatto": "[DA DEFINIRE: email]"
}
```

`errori` c'è solo con `dati_non_validi`. `contatto` c'è sempre negli errori; `messaggio` non invita mai a scriverci, perché l'invito con il contatto lo aggiunge la pagina.

| Stato | `codice` | Quando |
|---|---|---|
| 400 | `richiesta_non_valida` | JSON illeggibile |
| 403 | `origine_non_valida` | La richiesta non parte dal sito |
| 405 | `metodo_non_ammesso` | Metodo diverso da POST |
| 413 | `richiesta_troppo_grande` | Oltre 20 KB |
| 415 | `formato_non_ammesso` | Content-Type diverso dai due ammessi |
| 422 | `dati_non_validi` | Uno o più campi da correggere |
| 422 | `non_accettata` | Campo trappola riempito |
| 422 | `troppo_veloce` | Campi giusti ma inviati in meno di 3 secondi; basta inviare di nuovo. Se ci sono campi da correggere, vince `dati_non_validi` |
| 429 | `troppi_invii` | Limite raggiunto; intestazione `Retry-After` in secondi |
| 502 | `invio_fallito` | Il servizio email non ha accettato il messaggio per noi |
| 503 | `servizio_non_configurato` | Mancano variabili d'ambiente |
| 500 | `errore_interno` | Imprevisto |

Anche lo spam riceve un errore vero: se sbagliamo a giudicare, la persona lo sa e può scriverci.

## Che cosa deve fare la pagina

1. Mostrare la riuscita **solo** con stato 200 e `ok === true`.
2. Con `dati_non_validi`: ogni messaggio sotto il suo campo (`aria-invalid`, `aria-describedby`) e focus sul primo campo sbagliato.
3. Per ogni altro errore: mostrare `messaggio` e `contatto`, senza svuotare i campi.
4. Se `fetch` fallisce, o la risposta non è JSON: titolo «Invio non confermato» e testo «Non sappiamo se la richiesta è arrivata. Riprova o scrivici a …», con il contatto scritto nella pagina.
5. Pulsante disattivato durante l'invio. Il server risponde entro circa 30 secondi: un eventuale limite nella pagina deve essere di almeno 35.
6. Pagina statica `/richiesta-ricevuta/` (`noindex`) per l'invio senza JavaScript. Testo proposto: «Richiesta ricevuta. Ti mandiamo un'email di conferma: se non la trovi, la richiesta ci è arrivata lo stesso.»

L'invio senza JavaScript funziona solo con `security: { checkOrigin: false }` in `astro.config.ts`: altrimenti Astro risponde 403 prima dell'endpoint, che l'origine la controlla già da sé.

Senza JavaScript la pagina degli errori arriva dall'endpoint: i dati si ritrovano con il tasto Indietro del browser. Nessun dato personale finisce negli indirizzi. Un doppio clic, qui, può mandarci due email uguali: è accettato, la richiesta non si perde.

## Limiti di invio

- 5 richieste all'ora per indirizzo di rete (IPv6: per blocco /64).
- 3 richieste all'ora per indirizzo email, per non usare la conferma come mezzo per disturbare altri.
- 30 email di conferma all'ora in tutto (`CONFERME_ORA`). Oltre il tetto la richiesta ci arriva lo stesso, con `conferma: false`. Si conta solo il numero, senza indirizzi.
- Nei primi due limiti contano solo le richieste arrivate a noi: errori di compilazione e invii falliti no.
- I contatori stanno in memoria, si azzerano al riavvio e valgono per un solo processo.

## Email

- **A noi:** tutti i campi, con `Reply-To` uguale all'email di chi scrive.
- **A chi scrive:** testo fisso, senza nome né messaggio: così nessuno può usarla per spedire testi propri a terzi.

## Dati personali (per la privacy)

I dati del modulo vanno solo nell'email inviata a noi; il sito non li salva. Indirizzo di rete ed email restano in memoria per i limiti, al massimo un'ora circa. Nei log ci sono solo codici di esito. Nessun cookie.
