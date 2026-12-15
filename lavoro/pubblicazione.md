# Mettere online il sito

Prima versione. Niente di questa guida è stato eseguito su un server vero: hosting, dominio e servizio email non sono decisi. I punti segnati **[hosting]** cambiano secondo la scelta.

## 1. Da completare prima di andare online

### Variabili (file `.env` o pannello dell'hosting)

| Variabile | Obbligatoria | Che cosa ci va | Se manca |
|---|---|---|---|
| `SMTP_HOST` | sì | Server del servizio email `[DA DEFINIRE]` | Il modulo risponde con un errore |
| `SMTP_SICUREZZA`, `SMTP_PORTA` | no | `starttls` (587) o `tls` (465), secondo il fornitore | `starttls`, 587 |
| `SMTP_UTENTE`, `SMTP_PASSWORD` | di solito sì | Credenziali del servizio email `[DA DEFINIRE]` | Il servizio rifiuta l'invio: errore |
| `EMAIL_MITTENTE` | sì | Indirizzo sul nostro dominio `[DA DEFINIRE]` | Il modulo risponde con un errore |
| `EMAIL_DESTINATARIO` | sì | Chi riceve le richieste, meglio due indirizzi `[DA DEFINIRE]` | Il modulo risponde con un errore |
| `EMAIL_CONTATTO` | sì | Contatto alternativo `[DA DEFINIRE: email]` | Errori ed email di conferma mostrano `[DA DEFINIRE: email]` |
| `ORIGINI_CONSENTITE` | consigliata | `https://` + dominio; se il sito risponde anche con `www`, tutti e due | Vale l'indirizzo con cui il sito è stato aperto |
| `PROXY_FIDATI` | sì, dietro un proxy | Numero di proxy davanti al sito (punto 5) | Limite per indirizzo di rete spento |
| `HOST`, `PORT` | no | Dove ascolta il sito | `127.0.0.1`, `4321` |
| `HSTS` | dopo la prova di https | `si` | Intestazione non inviata |
| `SITE_URL` | sì, **durante la compilazione** | `https://` + dominio `[DA DEFINIRE: dominio]` | Niente indirizzi canonici né sitemap |

### Dati nelle pagine

Questi non sono variabili: li inseriscono `frontend` e `copywriter`, poi si ricompila.

| Dato | Dove |
|---|---|
| Email di contatto: la stessa di `EMAIL_CONTATTO` | Pagina demo, piè di pagina, privacy |
| Indirizzo dell'app `[DA DEFINIRE: indirizzo app]` | Collegamento «Accedi» |
| Ragione sociale, sede, partita IVA | Piè di pagina, privacy |
| Fornitori di hosting ed email, tempi di conservazione delle richieste | Privacy, da far controllare a chi se ne occupa |
| Logo e schermate definitivi | Oggi sono provvisori |
| Organizzazione nei dati strutturati | Da aggiungere quando c'è la ragione sociale |

### Hosting

Serve Node.js 24 con un processo sempre acceso, https, connessioni in uscita verso la porta SMTP (465 o 587: alcuni fornitori le bloccano).

Un hosting di soli file statici non basta, perché il modulo ha bisogno di un server. Su funzioni serverless servono quattro cambi: l'adattatore di Astro, le intestazioni del punto 5 nelle impostazioni dell'hosting, un contatore dei limiti condiviso (quello attuale è in memoria e vale per un solo processo) e, se SMTP è bloccato, un invio via API al posto di `src/server/smtp.ts`. Il resto di `src/server/` non cambia.

## 2. Preparare le email

1. Crea o scegli la casella mittente sul dominio del sito.
2. Configura nel DNS SPF, DKIM e DMARC con i valori dati dal fornitore. Senza, le email finiscono facilmente nello spam.
3. Copia `.env.example` in `.env` e compilalo. Sul server: permessi `600`, mai in una cartella pubblica né in un archivio condiviso. Se l'hosting ha un pannello per le variabili d'ambiente, usa quello. **[hosting]**
4. Controlla collegamento e credenziali senza spedire nulla:

   ```sh
   node --env-file=.env src/server/verifica-email.ts
   ```

## 3. Compilare

```sh
npm ci
npm test
SITE_URL=https://[DA DEFINIRE: dominio] npm run build
grep -rn "DA DEFINIRE" dist/client
```

L'ultimo comando non deve trovare niente: ogni riga è un dato che manca ancora nelle pagine. `SITE_URL` si legge solo durante la compilazione: se cambia, si ricompila.

## 4. Avviare **[hosting]**

```sh
node --env-file-if-exists=.env src/server/avvio.mjs
```

- Servono `dist/`, `src/server/`, `node_modules/` e `package.json`. Le variabili si leggono all'avvio: dopo ogni modifica riavvia.
- Non avviare direttamente `dist/server/entry.mjs`: funziona, ma le pagine restano senza intestazioni di sicurezza.
- Il processo deve ripartire da solo dopo un errore o un riavvio del server (systemd, o la funzione equivalente dell'hosting).
- Allo spegnimento (`SIGTERM`) il sito finisce gli invii in corso: lascia almeno 30 secondi prima della chiusura forzata. In Docker, per esempio, il valore normale è 10.
- Un solo processo: con più processi i limiti di invio valgono per ciascuno.
- `HOST=127.0.0.1` lo rende raggiungibile solo dal proxy sullo stesso server. In un container serve `0.0.0.0`.

## 5. Intestazioni di sicurezza, https e proxy

**Intestazioni.** Le mette `src/server/avvio.mjs` su ogni risposta, pagine statiche comprese, con qualunque proxy o hosting che esegua Node. L'elenco è in quel file:

| Intestazione | Valore |
|---|---|
| `Content-Security-Policy` | `frame-ancestors 'none'`; il resto è nel meta tag che Astro scrive in ogni pagina |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Strict-Transport-Security` | `max-age=31536000`, solo con `HSTS=si` |

- Se l'hosting serve i file statici per conto suo, senza passare dal nostro processo, la tabella va ripetuta nelle sue impostazioni.
- **Non** usare `Referrer-Policy: no-referrer`: l'invio senza JavaScript arriverebbe con `Origin: null` e verrebbe respinto.
- `HSTS=si` obbliga i browser a usare https per un anno: attivalo quando https funziona sul dominio definitivo.

**https e proxy [hosting].** Il certificato lo gestisce l'hosting o un proxy. Esempio con Caddy, non ancora provato:

```caddyfile
[DA DEFINIRE: dominio] {
	encode zstd gzip
	reverse_proxy 127.0.0.1:4321
}
```

Il proxy deve conservare l'intestazione `Host` (Caddy lo fa da solo).

**`PROXY_FIDATI` va compilato.** Con un solo proxy come qui è `1`; con una CDN davanti è `2`. Valore troppo basso: tutti i visitatori contano come uno e dopo 5 richieste in un'ora il modulo respinge anche persone vere. Valore assente dietro un proxy interno, o più alto del numero vero di proxy: il limite per indirizzo di rete è spento, e nei log compare `limite_di_rete_non_attivo`.

I log di accesso del proxy contengono indirizzi di rete, che sono dati personali: tienili spenti (in Caddy lo sono se non li attivi) oppure indicane uso e durata nell'informativa.

## 6. Prove dopo la pubblicazione

1. Il sito si apre in https, e `http://` porta a `https://`.
2. `curl -sI https://dominio/` mostra le intestazioni del punto 5; dopo aver messo `HSTS=si`, anche `Strict-Transport-Security`.
3. Con il consenso di chi riceve, invia **una richiesta vera**: arriva a noi, «Rispondi» punta a chi ha scritto, arriva la conferma. Controlla anche lo spam.
4. Ripeti l'invio con JavaScript spento: si apre `/richiesta-ricevuta/`.
5. Cambia `SMTP_HOST` con un valore sbagliato, riavvia e invia: deve comparire l'errore con il contatto, mai «ricevuta». Rimetti il valore giusto e riavvia.
6. `/robots.txt` e la sitemap si aprono e contengono il dominio giusto.

## 7. Nel tempo

- Nei log cerca `invio_fallito` e `servizio_non_configurato`: sono richieste che non ci sono arrivate. Ci sono solo codici, mai dati delle persone.
- `conferma_fallita`: la richiesta è arrivata a noi, ma chi ha scritto non ha ricevuto la conferma.
- Le richieste esistono solo come email: non c'è un archivio da cui recuperarle. Conviene indicare due destinatari.
- Aggiorna Node e le dipendenze (`npm outdated`, `npm audit`), poi ripeti i punti 3, 4 e 6.
- Per tornare indietro conserva la cartella `dist/` precedente e riavvia con quella.
