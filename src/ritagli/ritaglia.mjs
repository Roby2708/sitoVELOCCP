// Pezzi d'interfaccia ingranditi, ritagliati dalle schermate vere in src/schermate/.
// Se una schermata cambia, si ricontrollano le misure e si rilancia:  node src/ritagli/ritaglia.mjs
import sharp from 'sharp';

const qui = new URL('.', import.meta.url);
const schermate = new URL('../schermate/', qui);

/** nome: [immagine, sinistra, alto, larghezza, altezza] in pixel dell'originale. */
const ritagli = {
  'da-fare': ['servizi/controlli-intero-2.webp', 36, 484, 894, 1218],
  'nei-limiti': ['servizi/controlli-intero-4.webp', 36, 628, 894, 1086],
  'fuori-limite': ['servizi/fuori-limite-intero-2.webp', 36, 628, 894, 400],
  'azione-correttiva': ['servizi/fuori-limite-intero-4.webp', 30, 640, 906, 710],
  etichetta: ['servizi/lotti-etichette-computer-3.webp', 672, 750, 778, 264],
  lotto: ['servizi/lotti-etichette-computer-4.webp', 640, 160, 1344, 660],
  scadenze: ['servizi/documenti-computer-2.webp', 640, 288, 1344, 856],
  lotti: ['servizi/lotti-etichette-computer-1.webp', 640, 640, 1344, 580],
  ricette: ['servizi/food-cost-computer-1.webp', 620, 160, 1390, 780],
  documenti: ['servizi/documenti-computer-1.webp', 620, 280, 1390, 930],
  attrezzature: ['menu-computer.png', 20, 2836, 812, 530],
  ispezione: ['servizi/ispezione-computer-4.webp', 620, 280, 1390, 760],
  'in-scadenza': ['cruscotto.png', 1990, 1066, 830, 810],
  'da-gestire': ['cruscotto.png', 1990, 1902, 830, 556],
};

for (const [nome, [immagine, left, top, width, height]] of Object.entries(ritagli)) {
  await sharp(new URL(immagine, schermate).pathname)
    .extract({ left, top, width, height })
    .webp({ quality: 92 })
    .toFile(new URL(`${nome}.webp`, qui).pathname);
}
