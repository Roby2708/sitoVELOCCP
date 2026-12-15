/**
 * Avvia il sito compilato con le intestazioni di sicurezza su ogni risposta, pagine statiche comprese.
 * Non serve configurare nulla nel proxy o nell'hosting:
 *   node --env-file-if-exists=.env src/server/avvio.mjs
 */
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';

/** Le regole su script e stili stanno nel meta tag scritto da Astro; `frame-ancestors` lì non vale. */
export const INTESTAZIONI = {
  'Content-Security-Policy': "frame-ancestors 'none'",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

const HSTS = 'max-age=31536000';

/**
 * @param {(req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse) => unknown} gestore
 * @param {{ hsts?: boolean }} [opzioni]
 */
export function creaServer(gestore, { hsts = false } = {}) {
  return createServer((req, res) => {
    // Chi risponde dopo può sostituirle: l'endpoint del modulo usa una CSP più stretta.
    for (const [nome, valore] of Object.entries(INTESTAZIONI)) res.setHeader(nome, valore);
    if (hsts) res.setHeader('Strict-Transport-Security', HSTS);
    return gestore(req, res);
  });
}

async function avvia() {
  // Senza questa variabile Astro aprirebbe da solo un secondo server, senza intestazioni.
  process.env.ASTRO_NODE_AUTOSTART = 'disabled';
  const { handler } = await import(new URL('../../dist/server/entry.mjs', import.meta.url).href);
  const server = creaServer(handler, { hsts: process.env.HSTS === 'si' });

  const porta = Number(process.env.PORT || 4321);
  const host = process.env.HOST || '127.0.0.1';
  server.listen(porta, host, () => console.log(`Sito avviato su http://${host}:${porta}`));

  // Allo spegnimento finisce gli invii in corso (al massimo circa 25 secondi), così nessuna richiesta si perde.
  for (const segnale of ['SIGTERM', 'SIGINT']) {
    process.once(segnale, () => {
      server.close(() => process.exit(0));
      setTimeout(() => process.exit(1), 28_000).unref();
    });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await avvia();
