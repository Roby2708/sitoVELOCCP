// Ricava le schermate provvisorie da prodotto.html.
// Serve Playwright e sharp, che stanno fuori dal progetto:
//   STRUMENTI=~/strumenti-veloccp node src/schermate/esporta.mjs
// Esce: src/schermate/*.png, che Astro converte in AVIF e WebP nelle misure usate dalle pagine,
// e public/condivisione.png (immagine per i social, da condivisione.html).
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
  ['menu-computer', '.side', 3],
  // quarto valore: rettangolo da ritagliare, in px, dentro l'elemento
  ['profilo-computer', '#desk', 3, { x: 1100, y: 0, width: 340, height: 520 }],
  ['passo-1', '.telw:not([hidden]) .tel', 3, { x: 0, y: 528, width: 375, height: 312 }],
  ['passo-2', '.telw:not([hidden]) .tel', 3, { x: 0, y: 0, width: 375, height: 312 }],
  ['passo-3', '.ritaglio', 3],
];
// Per rifarne solo alcune: node src/schermate/esporta.mjs passo-1 passo-3
const scelte = process.argv.slice(2);

const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
for (const [vista, selettore, scala, clip] of VISTE) {
  if (scelte.length && !scelte.includes(vista)) continue;
  // Il telefono è largo 375 px: con una finestra dispari resta centrato su un pixel intero, senza filo chiaro a sinistra.
  const width = selettore.endsWith('.tel') ? 1441 : 1440;
  const pagina = await browser.newPage({ viewport: { width, height: 1100 }, deviceScaleFactor: scala });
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
  const path = join(qui, `${vista}.png`);
  const elemento = pagina.locator(selettore);
  if (clip) {
    const b = await elemento.boundingBox();
    await pagina.screenshot({ path, fullPage: true, clip: { ...clip, x: b.x + clip.x, y: b.y + clip.y } });
  } else await elemento.screenshot({ path, omitBackground: vista === 'menu-computer' });
  await pagina.close();
}
if (!scelte.length || scelte.includes('condivisione')) {
  const pagina = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await pagina.goto(pathToFileURL(join(qui, 'condivisione.html')).href);
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: join(qui, '../../public/condivisione.png') });
}
await browser.close();
