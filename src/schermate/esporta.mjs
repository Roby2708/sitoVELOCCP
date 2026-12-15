// Ricava le schermate provvisorie da prodotto.html.
// Serve Playwright e sharp, che stanno fuori dal progetto:
//   STRUMENTI=~/strumenti-veloccp node src/schermate/esporta.mjs
// Esce: src/schermate/*.png, che Astro converte in AVIF e WebP nelle misure usate dalle pagine.
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const qui = dirname(fileURLToPath(import.meta.url));
const richiedi = createRequire(join(process.env.STRUMENTI ?? process.cwd(), 'package.json'));
const { chromium } = richiedi('playwright');

const VISTE = [
  ['cruscotto', '#desk', 2],
  ['documenti', '#desk', 2],
  ['telefono', '.telw:not([hidden]) .tel', 3],
  ['menu', '.telw:not([hidden]) .tel', 3],
  ['profilo', '.telw:not([hidden]) .tel', 3],
];

const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
for (const [vista, selettore, scala] of VISTE) {
  const pagina = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: scala });
  await pagina.goto(`${pathToFileURL(join(qui, 'prodotto.html'))}?vista=${vista}`);
  await pagina.evaluate(() => document.fonts.ready);
  const esito = await pagina.evaluate((sel) => {
    const radice = document.querySelector(sel);
    const tagliati = [...radice.querySelectorAll('b, small, span, p, h1, h2, h3, td, th, button, div')]
      .filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible')
      .map((e) => `${e.className || e.tagName}: ${e.textContent.trim().slice(0, 50)}`);
    const alti = [...radice.querySelectorAll('.nav, .content, .tb')]
      .filter((e) => e.offsetParent && e.scrollHeight > e.clientHeight + 1)
      .map((e) => `${e.className}: ${e.scrollHeight} > ${e.clientHeight}`);
    return { inter: document.fonts.check("14px 'Inter Variable'"), tagliati, alti };
  }, selettore);
  console.log(vista, JSON.stringify(esito));
  await pagina.locator(selettore).screenshot({ path: join(qui, `${vista}.png`) });
  await pagina.close();
}
await browser.close();
