import { test as base, expect, type Page } from '@playwright/test';
import { SITO, SITO_SPENTO } from './indirizzi';

const numero = (massimo: number) => Math.floor(Math.random() * massimo);

export const test = base.extend({
  // Un indirizzo di rete inventato per ogni prova: i limiti di invio valgono per indirizzo.
  extraHTTPHeaders: async ({}, use) => {
    await use({ 'X-Forwarded-For': `10.${numero(256)}.${numero(256)}.${1 + numero(254)}` });
  },
});
export { expect };

/**
 * Avvisi del browser, non difetti del sito (controprova su pagine nude, 16/12/2026):
 * - Firefox di prova considera nascosta la pagina nuova e salta l'animazione tra due pagine;
 * - WebKit annota a ogni cambio di pagina che c'è Cross-Origin-Opener-Policy senza Embedder-Policy: è voluto.
 */
const DEL_BROWSER = /Skipped ViewTransition due to document being hidden|not cross-origin isolated because the Cross-Origin-Embedder-Policy header is missing/;

/** Raccoglie errori e avvisi in console, richieste fallite e richieste ad altri siti. */
export function osserva(page: Page) {
  const guai: string[] = [];
  page.on('console', (m) => {
    if (m.type() !== 'error' && m.type() !== 'warning') return;
    // La pagina 404 risponde 404: il browser lo scrive in console, ed è giusto così.
    if (/pagina-che-non-esiste/.test(m.location().url)) return;
    if (DEL_BROWSER.test(m.text())) return;
    guai.push(`console: ${m.text()}`);
  });
  page.on('pageerror', (e) => guai.push(`errore: ${e.message}`));
  page.on('requestfailed', (r) => guai.push(`fallita: ${r.url()} ${r.failure()?.errorText ?? ''}`));
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('pagina-che-non-esiste')) guai.push(`${r.status()}: ${r.url()}`);
  });
  page.on('request', (r) => {
    const u = r.url();
    if (/^https?:/.test(u) && !u.startsWith(SITO) && !u.startsWith(SITO_SPENTO)) guai.push(`altro sito: ${u}`);
  });
  return guai;
}

/** Scorre fino in fondo, così partono le immagini caricate in ritardo e le comparse. */
export async function scorri(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 40));
    }
    scrollTo({ top: 0, behavior: 'instant' });
  });
}

/** Safari salta i collegamenti con il solo Tab: lì si usa Alt+Tab. */
export const tab = (browser: string, indietro = false) =>
  `${browser === 'webkit' ? 'Alt+' : ''}${indietro ? 'Shift+' : ''}Tab`;

/** Vero se l'elemento con il focus si vede e non ha niente sopra. */
export const focusVisibile = (page: Page) =>
  page.evaluate(() => {
    const e = document.activeElement;
    if (!e || e === document.body) return true;
    const r = e.getBoundingClientRect();
    const sopra = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return !!sopra && (e.contains(sopra) || sopra.contains(e));
  });
