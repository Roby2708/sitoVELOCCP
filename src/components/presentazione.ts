/**
 * Motore della pagina Servizi. La posizione di scorrimento è l'unica verità: da lì si ricavano scena,
 * fotogramma e cursore, quindi scorrere a mano o all'indietro funziona senza casi a parte.
 *
 * Stati del movimento automatico:
 *   attesa  in cima, mai partito: il primo scroll verso il basso lo avvia
 *   avvio   il gesto è partito: si aspetta che finisca, per non strappargli la pagina di mano
 *   corre   la pagina va avanti da sola
 *   fermo   fermato da chi guarda o finito: riparte solo con il pulsante (se è finito, dall'inizio)
 */
type Stato = 'attesa' | 'avvio' | 'corre' | 'fermo';

interface Tempo {
  x: number;
  y: number;
  clic: boolean;
  durata: number;
}

interface Sequenza {
  fotogrammi: HTMLElement[];
  cornice: HTMLElement;
  cursore: HTMLElement;
  tempi: Tempo[];
  proporzione: number;
  totale: number;
}

interface Scena {
  blocco: HTMLElement;
  testi: HTMLElement;
  software: HTMLElement;
  tratto: HTMLElement;
  computer?: Sequenza;
  telefono: Sequenza;
}

const DURATA_AVVIO = 700;
const DURATA_ARRIVO = 1600;
/** Silenzio dopo l'ultimo evento del gesto, prima che la pagina si muova da sola. */
const QUIETE = 160;
/** La rotella manda più scatti per lo stesso gesto: entro questo tempo dalla partenza sono ancora lui. */
const CODA_GESTO = 700;
/** Chi continua a girare la rotella oltre questo tempo sta scorrendo a mano. */
const GESTO_LUNGO = 2500;
const ATTESA_IMMAGINE = 4000;
/** Sotto questa altezza la schermata non si legge: meglio le scene una sotto l'altra. */
const ALTEZZA_MINIMA = 240;

const morbido = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
/** Scrive solo i valori cambiati: a ogni fotogramma quasi tutto resta com'era. */
const scrivi = (e: HTMLElement, nome: string, valore: string) => {
  if (e.style.getPropertyValue(nome) !== valore) e.style.setProperty(nome, valore);
};
const limita = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export function avviaPresentazione(): void {
  const sezione = document.querySelector<HTMLElement>('.presentazione');
  const palco = sezione?.querySelector<HTMLElement>('.palco');
  const marcia = sezione?.querySelector<HTMLButtonElement>('.marcia');
  const salta = sezione?.querySelector<HTMLAnchorElement>('.alla-demo');
  const inizio = sezione?.querySelector<HTMLElement>('.inizio');
  const invito = document.getElementById('titolo-invito')?.closest<HTMLElement>('section');
  if (!sezione || !palco || !marcia || !salta || !inizio || !invito) return;

  const radice = document.documentElement;
  // Arrivato tardi, con chi guarda già tra le scene impilate: cambiare forma ora gli sposterebbe la pagina.
  if (radice.hasAttribute('data-scene-ferme') && scrollY > 0) return;
  const scritta = marcia.querySelector('.scritta')!;
  const menoMovimento = matchMedia('(prefers-reduced-motion: reduce)');
  const largo = matchMedia('(width >= 64em)');

  const leggi = (blocco: HTMLElement, tipo: string): Sequenza | undefined => {
    const cornice = blocco.querySelector<HTMLElement>(`[data-tipo="${tipo}"]`);
    if (!cornice) return undefined;
    const { larghezza, altezza, tempi: testo } = cornice.dataset;
    const proporzione = Number(larghezza) / Number(altezza);
    cornice.style.setProperty('--proporzione', String(proporzione));
    const tempi = JSON.parse(testo!) as Tempo[];
    return {
      fotogrammi: [...cornice.querySelectorAll<HTMLElement>('.fotogramma')],
      cornice,
      cursore: cornice.querySelector<HTMLElement>('.cursore')!,
      tempi,
      proporzione,
      totale: tempi.reduce((somma, t) => somma + t.durata, 0),
    };
  };
  const tratti = [...sezione.querySelectorAll<HTMLElement>('.tratto')];
  const scene: Scena[] = [...sezione.querySelectorAll<HTMLElement>('.scena')].map((blocco, i) => ({
    blocco,
    testi: blocco.querySelector<HTMLElement>('.testi')!,
    software: blocco.querySelector<HTMLElement>('.software')!,
    tratto: tratti[i]!,
    computer: leggi(blocco, 'computer'),
    telefono: leggi(blocco, 'telefono')!,
  }));
  sezione.style.setProperty('--scene', String(scene.length));
  const sequenza = (s: Scena) => (largo.matches && s.computer) || s.telefono;

  // ---- Misure: tratti di pagina e il tempo che ci vuole ad attraversarli ----
  let tappe: { px: number; ms: number }[] = [];
  let cima = 0;
  let attiva = false;

  const misura = () => {
    radice.removeAttribute('data-scene-ferme');
    if (!menoMovimento.matches && getComputedStyle(palco).position === 'sticky') {
      const troppoPiccolo = scene[0]!.software.clientHeight < ALTEZZA_MINIMA || palco.scrollHeight > palco.clientHeight + 1;
      radice.toggleAttribute('data-scene-ferme', troppoPiccolo);
    }
    attiva = getComputedStyle(palco).position === 'sticky';
    if (!attiva) return;
    const unita = palco.clientHeight;
    const riquadro = invito.getBoundingClientRect();
    cima = sezione.getBoundingClientRect().top + scrollY;
    const px = { avvio: unita * 0.25, tratto: unita };
    const fineScene = cima + px.avvio + px.tratto * scene.length;
    // Il banner si ferma al centro dello schermo, o sotto la barra se è più alto.
    const sopra = Math.max(92, (innerHeight - riquadro.height) / 2);
    const arrivo = Math.min(riquadro.top + scrollY - sopra, radice.scrollHeight - innerHeight);
    tappe = [
      { px: px.avvio, ms: DURATA_AVVIO },
      ...scene.map((s) => ({ px: px.tratto, ms: sequenza(s).totale })),
      { px: Math.max(1, arrivo - fineScene), ms: DURATA_ARRIVO },
    ];
  };

  const durataTotale = () => tappe.reduce((s, t) => s + t.ms, 0);

  const posizione = (ms: number): number => {
    let y = cima;
    for (const [i, t] of tappe.entries()) {
      if (ms < t.ms) {
        const p = ms / t.ms;
        return y + t.px * (i === tappe.length - 1 ? morbido(p) : p);
      }
      ms -= t.ms;
      y += t.px;
    }
    return y;
  };

  /** Sul banner o più giù: la presentazione è finita. */
  const allaFine = () => scrollY >= posizione(durataTotale()) - 4;

  const tempoDi = (y: number): number => {
    let resto = y - cima;
    let ms = 0;
    for (const [i, t] of tappe.entries()) {
      if (resto < t.px) {
        const p = limita(resto / t.px, 0, 1);
        if (i < tappe.length - 1) return ms + p * t.ms;
        const inverso = p < 0.5 ? Math.cbrt(p / 4) : 1 - Math.cbrt(2 * (1 - p)) / 2;
        return ms + inverso * t.ms;
      }
      resto -= t.px;
      ms += t.ms;
    }
    return ms;
  };

  // ---- Che cosa si vede in una posizione ----
  let mostrata = -2;
  let formaPrima = 0;
  let partita = false;

  const avvicina = (i: number) => {
    const s = scene[i];
    if (!s || s.blocco.dataset.vicina === 'true') return;
    s.blocco.dataset.vicina = 'true';
  };

  const fotogrammaDi = (s: Sequenza, ms: number) => {
    let i = 0;
    while (i < s.tempi.length - 1 && ms >= s.tempi[i]!.durata) ms -= s.tempi[i++]!.durata;
    return { i, ms };
  };

  const partenza = (i: number): { x: number; y: number } => {
    // La mano continua da dove era rimasta, se la schermata ha la stessa forma.
    const qui = scene[i]!;
    const prima = scene[i - 1];
    if (prima && sequenza(prima).proporzione === sequenza(qui).proporzione) return sequenza(prima).tempi.at(-1)!;
    const t = sequenza(qui).tempi[0]!;
    return { x: limita(t.x + (t.x > 50 ? -22 : 22), 8, 92), y: limita(t.y + 26, 8, 88) };
  };

  const disegna = (indice: number, frazione: number) => {
    const s = scene[Math.max(0, indice)]!;
    const q = sequenza(s);
    const { i, ms } = fotogrammaDi(q, frazione * q.totale);
    q.fotogrammi.forEach((f, n) => f.toggleAttribute('data-visto', n <= i));

    const t = q.tempi[i]!;
    const da = i > 0 ? q.tempi[i - 1]! : partenza(Math.max(0, indice));
    const pausa = Math.min(350, t.durata * 0.2);
    const p = morbido(limita((ms - pausa) / Math.min(1000, t.durata * 0.5), 0, 1));
    // Sulla cornice, non sul cursore: la finestra lo segue quando la schermata è più alta di lei.
    scrivi(q.cornice, '--x', (da.x + (t.x - da.x) * p).toFixed(2));
    scrivi(q.cornice, '--y', (da.y + (t.y - da.y) * p).toFixed(2));
    q.cursore.toggleAttribute('data-premuto', t.clic && ms > t.durata - Math.min(260, t.durata * 0.2));
  };

  const applica = () => {
    if (!attiva) return;
    let resto = scrollY - cima - tappe[0]!.px;
    const tratto = tappe[1]!.px;
    const indice = resto < 0 ? -1 : Math.min(scene.length - 1, Math.floor(resto / tratto));
    const frazione = resto < 0 ? 0 : limita(resto / tratto - indice, 0, 1);

    if (indice !== mostrata) {
      mostrata = indice;
      inizio.toggleAttribute('data-attiva', indice < 0);
      const davanti = scene[Math.max(0, indice)]!;
      palco.toggleAttribute('data-continua', sequenza(davanti).proporzione === formaPrima);
      formaPrima = sequenza(davanti).proporzione;
      scene.forEach((s, n) => {
        s.blocco.toggleAttribute('data-attiva', n === indice);
        s.testi.toggleAttribute('data-attiva', n === indice);
        s.software.toggleAttribute('data-attiva', n === Math.max(0, indice));
      });
    }
    if (partita || indice >= 0) [indice, indice + 1, indice - 1].forEach(avvicina);
    scene.forEach((s, n) => {
      scrivi(s.tratto, '--fatto', n < indice ? '1' : n === indice ? frazione.toFixed(3) : '0');
    });
    disegna(indice, frazione);
    if (stato === 'fermo') etichetta();
  };

  // ---- Movimento automatico ----
  let stato: Stato = 'attesa';
  let ms = 0;
  let ultimaY = 0;
  let ultimoIstante = 0;
  let attesaImmagine = 0;
  let inizioCorsa = 0;
  let inizioGesto = 0;
  let quiete = 0;
  let daGesto = false;
  let ditaGiu = false;

  const etichetta = () => {
    const corre = stato === 'corre' || stato === 'avvio';
    const { pausa, riprendi, avvia } = marcia.dataset;
    const nome = (corre ? pausa : partita && !(attiva && allaFine()) ? riprendi : avvia)!;
    if (scritta.textContent !== nome) scritta.textContent = nome;
  };

  const cambia = (nuovo: Stato) => {
    stato = nuovo;
    const corre = nuovo === 'corre' || nuovo === 'avvio';
    marcia.dataset.stato = corre ? 'corre' : 'fermo';
    etichetta();
  };

  const ferma = () => {
    clearTimeout(quiete);
    if (stato === 'corre' || stato === 'avvio') cambia('fermo');
  };

  const inCodaAlGesto = () => {
    const ora = performance.now();
    return daGesto && ora - inizioCorsa < CODA_GESTO && ora - inizioGesto < GESTO_LUNGO;
  };

  /** Falso se il prossimo fotogramma non è ancora arrivato: la scena aspetta invece di mostrare il vuoto. */
  const immaginePronta = (tempo: number): boolean => {
    let resto = tempo - tappe[0]!.ms;
    if (resto < 0) return true;
    for (const s of scene) {
      const q = sequenza(s);
      if (resto < q.totale) return q.fotogrammi[fotogrammaDi(q, resto).i]!.querySelector('img')!.complete;
      resto -= q.totale;
    }
    return true;
  };

  const passo = (ora: number) => {
    if (stato !== 'corre') return;
    // La pagina non è dove l'abbiamo lasciata: l'ha spostata chi guarda (barra di scorrimento, ricerca, focus).
    // Appena partita può essere la coda dello stesso gesto: allora si aspetta che finisca.
    if (Math.abs(scrollY - ultimaY) > 2) {
      if (scrollY > ultimaY && inCodaAlGesto()) {
        cambia('avvio');
        return aspettaQuiete();
      }
      return ferma();
    }
    const trascorso = Math.min(250, ora - ultimoIstante);
    ultimoIstante = ora;
    if (immaginePronta(ms + trascorso) || attesaImmagine > ATTESA_IMMAGINE) {
      ms += trascorso;
      attesaImmagine = 0;
    } else attesaImmagine += trascorso;
    scrollTo({ top: posizione(ms), behavior: 'instant' });
    ultimaY = scrollY;
    if (ms >= durataTotale()) return cambia('fermo');
    requestAnimationFrame(passo);
  };

  const corri = (gesto: boolean) => {
    partita = true;
    misura();
    if (!attiva) return cambia('fermo');
    if (allaFine()) scrollTo({ top: cima, behavior: 'instant' });
    ms = tempoDi(scrollY);
    daGesto = gesto;
    inizioCorsa = performance.now();
    ultimoIstante = inizioCorsa;
    ultimaY = scrollY;
    attesaImmagine = 0;
    cambia('corre');
    applica();
    requestAnimationFrame(passo);
  };

  /** Riparte il conto del silenzio dopo il gesto di avvio. */
  const aspettaQuiete = () => {
    clearTimeout(quiete);
    quiete = window.setTimeout(() => {
      if (stato !== 'avvio') return;
      if (ditaGiu) return aspettaQuiete();
      if (scrollY <= cima) return cambia('attesa');
      corri(true);
    }, QUIETE);
  };

  const gestoGiu = () => {
    const ora = performance.now();
    if (stato === 'attesa') {
      inizioGesto = ora;
      partita = true;
      cambia('avvio');
      aspettaQuiete();
    } else if (stato === 'avvio') {
      if (ora - inizioGesto > GESTO_LUNGO) ferma();
      else aspettaQuiete();
    } else if (stato === 'corre') {
      if (inCodaAlGesto()) {
        cambia('avvio');
        aspettaQuiete();
      } else ferma();
    }
  };

  addEventListener(
    'wheel',
    (e) => {
      if (!attiva || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.deltaY > 0) gestoGiu();
      else ferma();
    },
    { passive: true },
  );

  let yDito = 0;
  const neiComandi = (e: Event) => e.target instanceof Element && !!e.target.closest('.comandi');
  addEventListener(
    'touchstart',
    (e) => {
      ditaGiu = true;
      yDito = e.touches[0]!.clientY;
      if (!neiComandi(e)) ferma();
    },
    { passive: true },
  );
  addEventListener(
    'touchmove',
    (e) => {
      if (!attiva || e.touches.length > 1) return;
      const giu = yDito - e.touches[0]!.clientY;
      if (stato === 'attesa' && giu > 8) gestoGiu();
      else if (giu < -8) ferma();
    },
    { passive: true },
  );
  const ditoSu = (e: TouchEvent) => {
    ditaGiu = e.touches.length > 0;
  };
  addEventListener('touchend', ditoSu, { passive: true });
  addEventListener('touchcancel', ditoSu, { passive: true });

  addEventListener('keydown', (e) => {
    if (!attiva || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    // Su un pulsante o un collegamento lo spazio non scorre la pagina.
    const suControllo = e.target instanceof Element && !!e.target.closest('button, a, input, select, textarea, [popover]');
    if (suControllo && e.key === ' ') return;
    // Con Tab si sta andando verso i comandi: la pagina si ferma e aspetta.
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) gestoGiu();
    else if (['ArrowUp', 'PageUp', 'Home', 'End', 'Tab', ' '].includes(e.key)) ferma();
  });

  let inCoda = false;
  addEventListener(
    'scroll',
    () => {
      if (stato === 'avvio') aspettaQuiete();
      // Spostata senza rotella, dito o tasti (barra di scorrimento, pagina ripristinata): decide chi guarda.
      else if (stato === 'attesa' && attiva && scrollY > cima + 4) {
        partita = true;
        cambia('fermo');
      }
      if (inCoda) return;
      inCoda = true;
      requestAnimationFrame(() => {
        inCoda = false;
        applica();
      });
    },
    { passive: true },
  );

  marcia.addEventListener('click', () => {
    if (stato === 'corre' || stato === 'avvio') ferma();
    else corri(false);
  });

  salta.addEventListener('click', (e) => {
    if (!attiva) return;
    e.preventDefault();
    ferma();
    misura();
    partita = true;
    cambia('fermo');
    // Di colpo: con lo scorrimento dolce le sei scene passerebbero tutte in un lampo.
    scrollTo({ top: posizione(durataTotale()), behavior: 'instant' });
    invito.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) ferma();
  });

  // Finestra o carattere cambiati: si resta nello stesso punto della presentazione.
  let larghezza = innerWidth;
  let altezza = palco.clientHeight;
  const rimisura = () => {
    const eraAttiva = attiva;
    const dentro = attiva && scrollY > cima ? tempoDi(scrollY) : 0;
    const totale = attiva ? durataTotale() : 0;
    misura();
    if (attiva && eraAttiva && dentro > 0 && dentro < totale) {
      scrollTo({ top: posizione(stato === 'corre' ? ms : dentro), behavior: 'instant' });
      ultimaY = scrollY;
    }
    if (!attiva) ferma();
    mostrata = -2;
    applica();
  };
  new ResizeObserver(() => {
    if (innerWidth === larghezza && palco.clientHeight === altezza) return;
    larghezza = innerWidth;
    altezza = palco.clientHeight;
    requestAnimationFrame(rimisura);
  }).observe(palco);
  // Il testo ingrandito fa crescere la colonna dei testi, non il palco.
  new ResizeObserver(() => {
    if (attiva && palco.scrollHeight > palco.clientHeight + 1) requestAnimationFrame(rimisura);
  }).observe(inizio);
  menoMovimento.addEventListener('change', rimisura);
  largo.addEventListener('change', rimisura);

  misura();
  if (scrollY > cima + 4) {
    partita = true;
    cambia('fermo');
  } else cambia('attesa');
  applica();
  sezione.dataset.pronta = '';
}
