import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import { loadEnv } from 'vite';

// Il dominio non è ancora deciso: arriva da SITE_URL (variabile d'ambiente o file .env).
// Finché manca, canonical e immagine di condivisione non vengono scritti nelle pagine.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');

export default defineConfig({
  site: SITE_URL || undefined,
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  // Il controllo dell'origine di Astro respinge con un 403 nudo anche i moduli inviati senza JavaScript
  // dal sito stesso. L'origine la controlla src/server/protezioni.ts, che vale solo per /api/demo, oggi
  // l'unica rotta non statica: se se ne aggiungono altre, questa scelta va rivista.
  security: { checkOrigin: false },
  devToolbar: { enabled: false },
  vite: {
    // Sotto /mnt/c le modifiche ai file non vengono notificate: serve il polling.
    server: { watch: {
        usePolling: true,
        interval: 500,
        ignored: ['**/dist/**', '**/lavoro/**', '**/materiali-veloccp/**', '**/.claude/**'],
      } },
  },
});
