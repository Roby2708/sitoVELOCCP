import type { Page } from '@playwright/test';
import { expect, focusVisibile, osserva, tab, test } from './aiuti';
import { SEZIONI } from './indirizzi';

const apri = (page: Page) => page.getByRole('button', { name: /^apri.*menu/i });
const chiudi = (page: Page) => page.getByRole('button', { name: /^chiudi.*menu/i });

/** Una voce del menu: lo stesso collegamento può stare anche nella pagina e nel piè di pagina. */
const voceMenu = (page: Page, name: string) => page.locator('a:not(main a, footer a)').and(page.getByRole('link', { name, exact: true }));

test.describe('computer', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  for (const { voce, id } of SEZIONI) {
    test(`«${voce}» porta alla sua sezione, senza che la barra copra il titolo`, async ({ page }) => {
      await page.goto('/');
      await page.locator('header').getByRole('link', { name: voce, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      const titolo = page.locator(`#${id}`).getByRole('heading').first().or(page.locator(`h2#${id}`)).first();
      await expect(titolo).toBeInViewport();
      await expect
        .poll(() =>
          titolo.evaluate((t) => {
            const r = t.getBoundingClientRect();
            const sopra = document.elementFromPoint(r.x + 4, r.y + 4);
            return !!sopra && !sopra.closest('header');
          }),
        )
        .toBe(true);
    });
  }

  for (const id of ['prezzi', 'domande']) {
    test(`«#${id}» si ferma nel punto giusto anche se sopra si caricano immagini`, async ({ page }) => {
      await page.goto('/');
      const cima = () => page.locator(`#${id}`).evaluate((e) => Math.round(e.getBoundingClientRect().top));
      await page.locator(`header a[href="/#${id}"]`).first().click();
      await page.waitForTimeout(2000); // scorrimento dolce e immagini
      expect(await cima()).toBeGreaterThanOrEqual(0);
      expect(await cima(), 'la sezione precedente occupa la cima dello schermo').toBeLessThanOrEqual(110);
    });
  }

  test('dalle altre pagine le voci riportano alla pagina iniziale', async ({ page }) => {
    await page.goto('/privacy/');
    await page.locator('header').getByRole('link', { name: 'Funzioni', exact: true }).click();
    await expect(page).toHaveURL(/\/#funzioni$/);
    await expect(page.locator('#funzioni')).toBeInViewport();
  });

  test('«Richiedi una demo» apre la pagina del modulo', async ({ page }) => {
    await page.goto('/');
    await page.locator('main').getByRole('link', { name: 'Richiedi una demo' }).first().click();
    await expect(page).toHaveURL(/\/richiedi-demo\/$/);
    await expect(page.locator('form')).toBeVisible();
  });

  test('con la tastiera si attraversa la pagina e il focus si vede sempre', async ({ page, browserName }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.keyboard.press(tab(browserName));
    await expect(page.getByRole('link', { name: 'Vai al contenuto' })).toBeFocused();
    const difetti: string[] = [];
    for (let i = 0; i < 80; i++) {
      const e = await page.evaluate(() => {
        const a = document.activeElement!;
        const s = getComputedStyle(a);
        return {
          fine: a === document.body,
          nome: (a.textContent?.trim() || a.ariaLabel || a.tagName).slice(0, 40),
          contorno: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2,
        };
      });
      if (e.fine) break;
      if (!e.contorno) difetti.push(`senza contorno: ${e.nome}`);
      if (!(await focusVisibile(page))) difetti.push(`coperto: ${e.nome}`);
      await page.keyboard.press(tab(browserName));
    }
    expect([...new Set(difetti)]).toEqual([]);
  });

  test('un solo pulsante primario in vista per schermata', async ({ page }) => {
    await page.goto('/');
    const primari = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('a,button')]
          .filter((e) => {
            const r = e.getBoundingClientRect();
            const s = getComputedStyle(e);
            const blu = s.backgroundColor === 'rgb(39, 81, 134)' || /rgb\(39, 81, 134\)/.test(s.backgroundImage);
            return blu && s.visibility !== 'hidden' && r.width > 0 && r.top < innerHeight && r.bottom > 0;
          })
          .map((e) => e.textContent?.trim()),
      );
    const alto = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < alto; y += 600) {
      await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y);
      await expect.poll(async () => (await primari()).length, { message: `a ${y}px` }).toBeLessThanOrEqual(1);
    }
  });
});

test.describe('telefono', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('il menu si apre e si chiude con X, Esc, tocco fuori e scelta di una voce', async ({ page }) => {
    const guai = osserva(page);
    await page.goto('/');
    const voce = voceMenu(page, 'Prezzi');
    await expect(voce).toBeHidden();

    await apri(page).click();
    await expect(voce).toBeVisible();
    await chiudi(page).click();
    await expect(voce).toBeHidden();

    await apri(page).click();
    await expect(voce).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(voce).toBeHidden();
    await expect(apri(page)).toBeFocused();

    await apri(page).click();
    await expect(voce).toBeVisible();
    await page.mouse.click(195, 820);
    await expect(voce).toBeHidden();

    await apri(page).click();
    await voce.click();
    await expect(voce).toBeHidden();
    await expect(page).toHaveURL(/#prezzi$/);
    await expect(page.locator('#prezzi')).toBeInViewport();
    expect(guai).toEqual([]);
  });

  for (const indietro of [false, true]) {
    test(`menu da tastiera, Tab ${indietro ? 'indietro' : 'in avanti'}: il focus non resta mai coperto`, async ({ page, browserName }) => {
      await page.goto('/');
      await page.evaluate(() => scrollTo({ top: 250, behavior: 'instant' }));
      await apri(page).focus();
      await page.keyboard.press('Enter');
      await expect(voceMenu(page, 'Prezzi')).toBeVisible();
      for (let i = 1; i <= 10; i++) {
        await page.keyboard.press(tab(browserName, indietro));
        await expect.poll(() => focusVisibile(page), { message: `dopo ${i} pressioni` }).toBe(true);
      }
    });
  }

  for (const percorso of ['/privacy/', '/cookie/']) {
    test(`«Richiedi una demo» è nella barra di ${percorso}`, async ({ page }) => {
      await page.goto(percorso);
      await expect(page.locator('header').getByRole('link', { name: 'Richiedi una demo' })).toBeVisible();
    });
  }

  test('il menu si chiude se lo schermo diventa largo', async ({ page }) => {
    await page.goto('/');
    await apri(page).click();
    await expect(chiudi(page)).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(chiudi(page)).toBeHidden();
  });

  test('su un telefono in orizzontale si raggiunge anche l’ultima voce', async ({ page }) => {
    await page.setViewportSize({ width: 740, height: 360 });
    await page.goto('/');
    await apri(page).click();
    const ultima = page.getByText('Accedi', { exact: true }).last();
    await ultima.scrollIntoViewIfNeeded();
    await expect(ultima).toBeInViewport({ ratio: 1 });
  });

  test('i bersagli al tocco sono alti almeno 48 px', async ({ page }) => {
    const piccoli: string[] = [];
    for (const percorso of ['/', '/richiedi-demo/']) {
      await page.goto(percorso);
      piccoli.push(
        ...(await page.evaluate(() =>
          [...document.querySelectorAll('a[href],button,summary,select,textarea,input:not([type=hidden]):not([type=checkbox])')]
            .filter((e) => e.checkVisibility({ visibilityProperty: true }) && !e.closest('[aria-hidden=true]'))
            // I collegamenti dentro una frase sono esclusi, come nelle WCAG.
            .filter((e) => !(e.matches('a') && getComputedStyle(e).display === 'inline'))
            .map((e) => ({ n: (e.textContent?.trim() || e.ariaLabel || e.getAttribute('name') || '').slice(0, 30), h: e.getBoundingClientRect().height }))
            .filter((x) => x.h > 0 && x.h < 47.5)
            .map((x) => `${location.pathname} ${x.n}: ${Math.round(x.h)}px`),
        )),
      );
    }
    expect([...new Set(piccoli)]).toEqual([]);
  });
});
