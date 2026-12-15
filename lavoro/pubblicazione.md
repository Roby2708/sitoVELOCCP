# Mettere online il sito

Prima versione. Niente di questa guida è stato eseguito su un server vero: hosting, dominio e servizio email non sono decisi. I punti segnati **[hosting]** cambiano secondo la scelta.

## 1. Da decidere prima

| Che cosa | Dove finisce |
|---|---|
| Dominio: `[DA DEFINIRE: dominio]` | `SITE_URL` (serve durante la compilazione), `ORIGINI_CONSENTITE` |
| Hosting | Punti **[hosting]** |
| Servizio SMTP e credenziali | `SMTP_*` |
| Chi riceve le richieste | `EMAIL_DESTINATARIO` |
| Contatto alternativo: `[DA DEFINIRE: email]` | `EMAIL_CONTATTO` e testi del sito |
| Ragione sociale, sede, partita IVA | Piè di pagina e informativa |
| Testo dell'informativa privacy | Da far controllare a chi segue la privacy; deve nominare hosting e servizio email |

**Che cosa serve all'hosting:** Node.js 22.12 o successivo con un processo sempre acceso, https, connessioni in uscita verso la porta SMTP (465 o 587: alcuni fornitori le bloccano).

Un hosting di soli file statici non basta, perché il modulo ha bisogno di un server. Su funzioni serverless servono tre cambi: l'adattatore di Astro, un contatore dei limiti condiviso (quello attuale è in memoria e vale per un solo processo) e, se SMTP è bloccato, un invio via API al posto di `src/server/smtp.ts`. Il resto di `src/server/` non cambia.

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
HOST=127.0.0.1 PORT=4321 node --env-file=.env dist/server/entry.mjs
```

- Servono `dist/`, `node_modules/` e `package.json`. Le variabili si leggono all'avvio: dopo ogni modifica riavvia.
- Il processo deve ripartire da solo dopo un errore o un riavvio del server (systemd, o la funzione equivalente dell'hosting).
- Un solo processo: con più processi i limiti di invio valgono per ciascuno.
- `HOST=127.0.0.1` lo rende raggiungibile solo dal proxy sullo stesso server. In un container serve `0.0.0.0`.

## 5. Proxy, https e intestazioni di sicurezza **[hosting]**

Il server di Astro non aggiunge da solo queste intestazioni alle pagine statiche: le deve aggiungere il proxy o l'hosting. L'endpoint mette le sue. Esempio con Caddy, che gestisce anche il certificato https:

```caddyfile
[DA DEFINIRE: dominio] {
	encode zstd gzip
	header {
		Strict-Transport-Security "max-age=31536000"
		X-Content-Type-Options "nosniff"
		Referrer-Policy "strict-origin-when-cross-origin"
		Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"
		X-Frame-Options "DENY"
		Cross-Origin-Opener-Policy "same-origin"
		-Server
	}
	@pagine not path /api/*
	header @pagine Content-Security-Policy "frame-ancestors 'none'"
	reverse_proxy 127.0.0.1:4321
}
```

- **Content-Security-Policy:** la parte su script e stili va generata da Astro, che calcola le impronte; il proxy aggiunge solo `frame-ancestors`, che in un meta tag non funziona.
- **Non** usare `Referrer-Policy: no-referrer`: l'invio senza JavaScript arriverebbe con `Origin: null` e verrebbe respinto.
- `Strict-Transport-Security` obbliga i browser a usare https per un anno: attivalo quando https funziona.
- Il proxy deve conservare l'intestazione `Host` (Caddy lo fa da solo). In ogni caso compila `ORIGINI_CONSENTITE`.

**`PROXY_FIDATI` va compilato.** Con un solo proxy come qui è `1`; con una CDN davanti è `2`. Valore troppo basso: tutti i visitatori contano come uno e dopo 5 richieste in un'ora il modulo respinge anche persone vere. Valore assente dietro un proxy interno, o più alto del numero vero di proxy: il limite per indirizzo di rete è spento, e nei log compare `limite_di_rete_non_attivo`.

I log di accesso del proxy contengono indirizzi di rete, che sono dati personali: tienili spenti (in Caddy lo sono se non li attivi) oppure indicane uso e durata nell'informativa.

## 6. Prove dopo la pubblicazione

1. Il sito si apre in https, e `http://` porta a `https://`.
2. `curl -sI https://dominio/` mostra le intestazioni del punto 5.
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
