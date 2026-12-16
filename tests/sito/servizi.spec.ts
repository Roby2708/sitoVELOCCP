/**
 * /servizi/: presentazione in sei scene che parte con uno scroll, va da sola fino al banner
 * in circa 40 secondi e si ferma appena il visitatore fa qualcosa.
 */
import type { Page } from '@playwright/test';
import { servizi } from '../../src/content/servizi';
import { expect, focusVisibile, osserva, test } from './aiuti';

const PAGINA = '/servizi/';
const { avvia: AVVIA, pausa: PAUSA, riprendi: RIPRENDI, salta: SALTA } = servizi.comandi;
/** Durata prevista, dai tempi delle scene. Quella misurata può allungarsi su un computer lento: l'attesa di un fotogramma non si recupera. */
const PREVISTA = { minima: 35_000, massima: 45_000 };
const MISURATA = { minima: 32_000, massima: 60_000 };

const y = (page: Page) => page.evaluate(() => scrollY);
const avviaDaFermo = (page: Page) => page.getByRole('button', { name: AVVIA, exact: true });
const pausa = (page: Page) => page.getByRole('button', { name: PAUSA, exact: true });
const riprendi = (page: Page) => page.getByRole('button', { name: RIPRENDI, exact: true });
const salta = (page: Page) => page.getByRole('link', { name: SALTA, exact: true }).or(page.getByRole('button', { name: SALTA, exact: true }));
const demo = (page: Page) => page.locator('main').getByRole('link', { name: 'Richiedi una demo', exact: true }).last();

/** Di quanto si sposta la pagina da sola in `ms`. */
async function spostamento(page: Page, ms: number) {
  const prima = await y(page);
  await page.waitForTimeout(ms);
  return Math.abs((await y(page)) - prima);
}

/** Dopo un attimo per lo scorrimento dolce, la pagina resta ferma. */
async function resta(page: Page, ms = 4_000) {
  await page.waitForTimeout(1_000);
  expect(await spostamento(page, ms), 'la pagina si muove ancora da sola').toBeLessThanOrEqual(1);
}

/** «Riprendi» a fine corsa non può restare lì senza effetto: o non si vede, o muove la pagina. */
async function nienteComandiMorti(page: Page) {
  const c = riprendi(page).or(avviaDaFermo(page));
  const inVista = (await c.count()) > 0 && (await c.evaluate((e) => {
    const r = e.getBoundingClientRect();
    const sopra = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return !!sopra && e.contains(sopra);
  }));
  if (!inVista) return;
  const prima = await y(page);
  await c.click();
  await page.waitForTimeout(1_500);
  expect(await y(page), 'il pulsante si vede ma non fa niente').not.toBe(prima);
}

/** Uno scroll solo, poi la pagina deve andare avanti senza altri gesti. */
async function avvia(page: Page) {
  await page.goto(PAGINA);
  await page.waitForLoadState('load');
  expect(await spostamento(page, 1_500), 'si muove prima dello scroll').toBe(0);
  await page.mouse.move(300, 400);
  await page.mouse.wheel(0, 120);
  await page.waitForTimeout(1_000);
  await expect.poll(() => spostamento(page, 1_500), { message: 'non parte', timeout: 12_000 }).toBeGreaterThan(5);
}

test.describe('computer', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('va da sola dal primo scroll al banner in circa 40 secondi, e lì si ferma', async ({ page }) => {
    test.setTimeout(100_000);
    const guai = osserva(page);
    await avvia(page);
    const inizio = Date.now() - 2_500; // attese di `avvia` dopo lo scroll
    const passate: number[] = [];
    let prima = await y(page);
    let indietro = 0;
    while (Date.now() - inizio < 70_000) {
      await page.waitForTimeout(250);
      const ora = await page.evaluate(() => ({
        y: scrollY,
        // Le scene si danno il cambio nello stesso riquadro: quale si vede lo dice `data-attiva`.
        scena: [...document.querySelectorAll('[data-scena]')].findIndex((s) => s.hasAttribute('data-attiva')),
        // Tutto in una lettura sola: cercare il pulsante per nome a ogni giro rallenta WebKit fino a bloccarlo.
        arrivata: [...document.querySelectorAll('main a[href="/richiedi-demo/"]')].at(-1)!.getBoundingClientRect().bottom <= innerHeight,
      }));
      if (ora.y < prima - 2) indietro++;
      prima = ora.y;
      if (ora.scena >= 0 && ora.scena !== passate.at(-1)) passate.push(ora.scena);
      if (ora.arrivata && (await spostamento(page, 800)) <= 1) break;
    }
    const durata = Date.now() - inizio;
    test.info().annotations.push({ type: 'da guardare', description: `/servizi/ dura ${(durata / 1000).toFixed(1)} s (${test.info().project.name})` });
    await expect(demo(page)).toBeInViewport({ ratio: 1 });
    expect(passate, 'scene passate, in ordine').toEqual([0, 1, 2, 3, 4, 5]);
    expect(indietro, 'salti all’indietro').toBe(0);
    expect(durata).toBeGreaterThan(MISURATA.minima);
    expect(durata).toBeLessThan(MISURATA.massima);
    await resta(page, 5_000);
    await nienteComandiMorti(page);
    // A mano si torna indietro, e la pagina non riprende da sola.
    const fine = await y(page);
    await page.mouse.wheel(0, -900);
    await expect.poll(() => y(page)).toBeLessThan(fine - 300);
    await resta(page);
    expect(guai).toEqual([]);
  });

  test('la rotella la ferma, anche verso l’alto, e non riparte da sola', async ({ page }) => {
    await avvia(page);
    await page.mouse.wheel(0, -60);
    await resta(page, 6_000);
    // Chi continua a scorrere resta padrone della pagina.
    await page.mouse.wheel(0, 200);
    await resta(page);
  });

  test('i tempi delle scene fanno circa 40 secondi, su computer e su telefono', async ({ page }) => {
    await page.goto(PAGINA);
    for (const tipo of ['computer', 'telefono']) {
      const scene = await page.evaluate(
        (t) =>
          [...document.querySelectorAll('[data-scena]')].map((s) => {
            const q = s.querySelector<HTMLElement>(`[data-tipo=${t}]`) ?? s.querySelector<HTMLElement>('[data-tipo=telefono]')!;
            return (JSON.parse(q.dataset.tempi!) as { durata: number }[]).reduce((a, x) => a + x.durata, 0);
          }),
        tipo,
      );
      expect(scene).toHaveLength(6);
      const totale = scene.reduce((a, b) => a + b, 0);
      expect(totale, tipo).toBeGreaterThan(PREVISTA.minima);
      expect(totale, tipo).toBeLessThan(PREVISTA.massima);
    }
  });

  test('se lo script non arriva, le sei scene si leggono lo stesso', async ({ page }) => {
    await page.route(/\/_astro\/.*\.js$/, (r) => r.abort());
    await page.goto(PAGINA);
    await leggibili(page);
  });

  test('con il testo al 200% ogni scena si legge per intero', async ({ page }) => {
    await page.goto(PAGINA);
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    await page.waitForTimeout(500);
    if (await page.evaluate(() => getComputedStyle(document.querySelector('.palco')!).position !== 'sticky')) return leggibili(page);
    const viste = new Set<number>();
    const alto = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let v = 0; v < alto; v += 300) {
      await page.evaluate((a) => scrollTo({ top: a, behavior: 'instant' }), v);
      await page.waitForTimeout(350);
      const r = await page.evaluate(() => {
        const i = [...document.querySelectorAll('[data-scena]')].findIndex((e) => e.hasAttribute('data-attiva'));
        const palco = document.querySelector('.palco')!.getBoundingClientRect();
        if (i < 0 || Math.abs(palco.top) > 1) return { i: -1, tagliato: false };
        const t = document.querySelector('[data-scena][data-attiva] .testi')!.getBoundingClientRect();
        const barra = document.querySelector('header .barra')!.getBoundingClientRect();
        const comandi = document.querySelector('.comandi')!.getBoundingClientRect();
        return { i, tagliato: t.top < barra.bottom || t.bottom > Math.min(innerHeight, comandi.top) };
      });
      if (r.i >= 0) viste.add(r.i);
      expect(r.tagliato, `scena ${r.i + 1}: testo coperto`).toBe(false);
    }
    expect(viste.size).toBe(6);
  });

  test('altri scatti dello stesso gesto non la fermano, la rotella verso l’alto sì, subito', async ({ page }) => {
    await page.goto(PAGINA);
    await page.mouse.move(300, 400);
    for (let i = 0; i < 4; i++) {
      await page.mouse.wheel(0, 60);
      await page.waitForTimeout(100);
    }
    await expect(pausa(page)).toBeVisible();
    await expect.poll(() => spostamento(page, 1_500), { timeout: 12_000 }).toBeGreaterThan(5);
    await page.goto(PAGINA);
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(350);
    await page.mouse.wheel(0, -60);
    await resta(page, 5_000);
  });

  test('la rotella verso il basso la ferma quando è già partita', async ({ page }) => {
    await avvia(page);
    await page.mouse.wheel(0, 120);
    await resta(page, 5_000);
  });

  for (const tasto of ['clic', 'Enter', 'Space']) {
    test(`«Avvia» la fa partire senza scorrere (${tasto})`, async ({ page }) => {
      await page.goto(PAGINA);
      await expect(avviaDaFermo(page)).toBeInViewport({ ratio: 1 });
      if (tasto === 'clic') await avviaDaFermo(page).click();
      else {
        await avviaDaFermo(page).focus();
        await page.keyboard.press(tasto);
        await expect(pausa(page)).toBeFocused();
      }
      await expect.poll(() => spostamento(page, 1_500), { timeout: 12_000 }).toBeGreaterThan(5);
    });
  }

  for (const tasto of ['ArrowUp', 'PageDown', 'Space', 'Tab']) {
    test(`tastiera, ${tasto}: la ferma e non riparte da sola`, async ({ page }) => {
      await avvia(page);
      await page.keyboard.press(tasto);
      await resta(page, 5_000);
    });
  }

  test('«Pausa» e «Riprendi» funzionano con il mouse', async ({ page }) => {
    await avvia(page);
    await pausa(page).click();
    await expect(riprendi(page)).toBeVisible();
    await resta(page);
    await riprendi(page).click();
    await expect(pausa(page)).toBeVisible();
    await expect.poll(() => spostamento(page, 1_500), { timeout: 12_000 }).toBeGreaterThan(5);
  });

  for (const tasto of ['Enter', 'Space']) {
    test(`«Pausa» e «Riprendi» da tastiera con ${tasto}`, async ({ page }) => {
      await avvia(page);
      await pausa(page).focus();
      expect(await focusVisibile(page)).toBe(true);
      await page.keyboard.press(tasto);
      // Una sola pressione non deve fermarla e farla ripartire.
      await expect(riprendi(page)).toBeFocused();
      await resta(page);
      await page.keyboard.press(tasto);
      await expect(pausa(page)).toBeFocused();
      await expect.poll(() => spostamento(page, 1_500), { timeout: 12_000 }).toBeGreaterThan(5);
    });
  }

  for (const modo of ['mouse', 'tastiera'] as const) {
    test(`«Salta alla demo» con ${modo}: porta al banner e lì resta`, async ({ page }) => {
      await avvia(page);
      if (modo === 'mouse') await salta(page).click();
      else {
        await salta(page).focus();
        expect(await focusVisibile(page)).toBe(true);
        await page.keyboard.press('Enter');
        // Chi usa la tastiera riparte da lì, non dall'inizio della pagina.
        await expect(demo(page)).toBeFocused();
      }
      await expect(demo(page)).toBeInViewport({ ratio: 1 });
      await resta(page);
      await expect(demo(page)).toBeInViewport({ ratio: 1 });
    });
  }
});

test.describe('telefono', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test('un tocco la ferma e non riparte da sola', async ({ page }) => {
    await avvia(page);
    await page.touchscreen.tap(195, 500);
    await expect(page).toHaveURL(new RegExp(`${PAGINA}(#.*)?$`));
    await resta(page, 6_000);
  });

  test('i comandi si vedono e sono alti almeno 48 px', async ({ page }) => {
    await avvia(page);
    for (const c of [pausa(page), salta(page)]) {
      await expect(c).toBeInViewport({ ratio: 1 });
      expect((await c.boundingBox())!.height).toBeGreaterThanOrEqual(47.5);
    }
  });
});

/** Sei scene con titolo e testo che si leggono, senza bisogno di muovere niente. */
async function leggibili(page: Page) {
  const scene = page.locator('[data-scena]');
  await expect(scene).toHaveCount(6);
  for (let i = 0; i < 6; i++) {
    const s = scene.nth(i);
    await s.scrollIntoViewIfNeeded();
    await expect(s.getByRole('heading').first()).toBeVisible();
    const guasti = await s.evaluate((e) => {
      const r: string[] = [];
      for (const t of e.querySelectorAll('h2,h3,p,li,[role=img]')) {
        if (t.closest('[aria-hidden=true]')) continue;
        let o = 1;
        for (let p: Element | null = t; p; p = p.parentElement) o *= parseFloat(getComputedStyle(p).opacity);
        if (!t.checkVisibility({ visibilityProperty: true }) || o < 0.99) r.push(`${t.tagName} «${(t.textContent || t.ariaLabel || '').trim().slice(0, 40)}» opacità ${o}`);
      }
      // La schermata: almeno un'immagine caricata e visibile.
      const vede = [...e.querySelectorAll('img')].some((m) => {
        let o = 1;
        for (let p: Element | null = m; p; p = p.parentElement) o *= parseFloat(getComputedStyle(p).opacity);
        return m.checkVisibility({ visibilityProperty: true }) && o > 0.99 && m.getBoundingClientRect().width > 100;
      });
      if (!vede) r.push('nessuna schermata visibile');
      return r;
    });
    expect(guasti, `scena ${i + 1}`).toEqual([]);
    expect((await s.innerText()).trim().length, `testo della scena ${i + 1}`).toBeGreaterThan(40);
  }
}

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test.describe(`${viewport.width} px`, () => {
    test('con meno movimento: sei scene leggibili e niente scorrimento automatico', async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(PAGINA);
      await page.mouse.move(195, 400);
      await page.mouse.wheel(0, 120);
      await resta(page, 5_000);
      await expect(pausa(page)).toHaveCount(0);
      await leggibili(page);
    });

    test.describe('senza JavaScript', () => {
      test.use({ javaScriptEnabled: false, viewport });

      test('sei scene leggibili, niente scorrimento automatico né comandi inutili', async ({ page }) => {
        await page.goto(PAGINA);
        await leggibili(page);
        await expect(pausa(page)).toHaveCount(0);
        await expect(demo(page)).toBeVisible();
      });
    });
  });
}

test.describe('quando lo spazio non basta: scene una sotto l’altra, ferme e leggibili', () => {
  for (const [nome, viewport, testo] of [
    ['telefono in orizzontale', { width: 844, height: 390 }, 100],
    ['testo al 200% su telefono', { width: 390, height: 844 }, 200],
  ] as const) {
    test(nome, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(PAGINA);
      await page.evaluate((t) => (document.documentElement.style.fontSize = `${t}%`), testo);
      await page.waitForTimeout(500);
      await page.mouse.move(195, 200);
      await page.mouse.wheel(0, 120);
      await resta(page);
      await leggibili(page);
      await expect(pausa(page).or(avviaDaFermo(page))).toHaveCount(0);
    });
  }
});
