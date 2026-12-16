// Passaggi veri del programma, registrati nella sua demo con dati inventati.
// Nelle foto il nome e il marchio sono quelli di veloCCP e mancano le etichette «(demo)».
import type { ImageMetadata } from 'astro';
import f1 from './controlli-telefono-1.webp';
import f2 from './controlli-telefono-2.webp';
import f3 from './controlli-telefono-3.webp';
import f4 from './controlli-telefono-4.webp';
import f5 from './controlli-telefono-5.webp';
import f6 from './controlli-telefono-6.webp';
import f7 from './fuori-limite-telefono-1.webp';
import f8 from './fuori-limite-telefono-2.webp';
import f9 from './fuori-limite-telefono-3.webp';
import f10 from './fuori-limite-telefono-4.webp';
import f11 from './fuori-limite-telefono-5.webp';
import f12 from './fuori-limite-telefono-6.webp';
import f13 from './lotti-etichette-computer-1.webp';
import f14 from './lotti-etichette-computer-2.webp';
import f15 from './lotti-etichette-computer-3.webp';
import f16 from './lotti-etichette-computer-4.webp';
import f17 from './lotti-etichette-telefono-1.webp';
import f18 from './lotti-etichette-telefono-2.webp';
import f19 from './lotti-etichette-telefono-3.webp';
import f20 from './lotti-etichette-telefono-4.webp';
import f21 from './food-cost-computer-1.webp';
import f22 from './food-cost-computer-2.webp';
import f23 from './food-cost-computer-3.webp';
import f24 from './food-cost-computer-4.webp';
import f25 from './food-cost-telefono-1.webp';
import f26 from './food-cost-telefono-2.webp';
import f27 from './food-cost-telefono-3.webp';
import f28 from './food-cost-telefono-4.webp';
import f29 from './documenti-computer-1.webp';
import f30 from './documenti-computer-2.webp';
import f31 from './documenti-computer-3.webp';
import f32 from './documenti-computer-4.webp';
import f33 from './documenti-telefono-1.webp';
import f34 from './documenti-telefono-2.webp';
import f35 from './documenti-telefono-3.webp';
import f36 from './documenti-telefono-4.webp';
import f37 from './ispezione-computer-1.webp';
import f38 from './ispezione-computer-2.webp';
import f39 from './ispezione-computer-3.webp';
import f40 from './ispezione-computer-4.webp';
import f41 from './ispezione-telefono-1.webp';
import f42 from './ispezione-telefono-2.webp';
import f43 from './ispezione-telefono-3.webp';
import f44 from './ispezione-telefono-4.webp';

export interface Fotogramma {
  immagine: ImageMetadata;
  /** Posizione del cursore, in percentuale dell'immagine. */
  cursore: { x: number; y: number };
  /** Il clic arriva alla fine e porta al fotogramma dopo. */
  clic?: boolean;
  /** Millisecondi. */
  durata: number;
}

export interface Sequenza {
  larghezza: number;
  altezza: number;
  fotogrammi: Fotogramma[];
}

export const scene: Record<string, { computer?: Sequenza; telefono: Sequenza }> = {
  'controlli': {
    telefono: {
      larghezza: 390,
      altezza: 780,
      fotogrammi: [
        { immagine: f1, cursore: { x: 38.3, y: 54.7 }, clic: true, durata: 1100 },
        { immagine: f2, cursore: { x: 33.6, y: 52.8 }, clic: true, durata: 1200 },
        { immagine: f3, cursore: { x: 60.7, y: 73.8 }, clic: true, durata: 1000 },
        { immagine: f4, cursore: { x: 60.7, y: 73.8 }, durata: 1200 },
        { immagine: f5, cursore: { x: 42.6, y: 74.9 }, clic: true, durata: 1000 },
        { immagine: f6, cursore: { x: 51.1, y: 22.1 }, durata: 1400 },
      ],
    },
  },
  'fuori-limite': {
    telefono: {
      larghezza: 390,
      altezza: 780,
      fotogrammi: [
        { immagine: f7, cursore: { x: 60.7, y: 57.4 }, clic: true, durata: 1000 },
        { immagine: f8, cursore: { x: 60.7, y: 57.4 }, durata: 1300 },
        { immagine: f9, cursore: { x: 47.2, y: 46.8 }, clic: true, durata: 1100 },
        { immagine: f10, cursore: { x: 42.6, y: 74.9 }, clic: true, durata: 1000 },
        { immagine: f11, cursore: { x: 26.3, y: 45.6 }, clic: true, durata: 1200 },
        { immagine: f12, cursore: { x: 42.6, y: 19.5 }, durata: 1500 },
      ],
    },
  },
  'lotti-etichette': {
    computer: {
      larghezza: 1024,
      altezza: 640,
      fotogrammi: [
        { immagine: f13, cursore: { x: 45.9, y: 72.8 }, clic: true, durata: 1500 },
        { immagine: f14, cursore: { x: 39.6, y: 75.8 }, clic: true, durata: 1600 },
        { immagine: f15, cursore: { x: 40, y: 84.1 }, clic: true, durata: 1900 },
        { immagine: f16, cursore: { x: 47.5, y: 53.1 }, durata: 1800 },
      ],
    },
    telefono: {
      larghezza: 390,
      altezza: 780,
      fotogrammi: [
        { immagine: f17, cursore: { x: 42.6, y: 69.1 }, clic: true, durata: 1500 },
        { immagine: f18, cursore: { x: 29, y: 71.2 }, clic: true, durata: 1600 },
        { immagine: f19, cursore: { x: 29.9, y: 74.9 }, clic: true, durata: 1900 },
        { immagine: f20, cursore: { x: 46.7, y: 56.4 }, durata: 1800 },
      ],
    },
  },
  'food-cost': {
    computer: {
      larghezza: 1024,
      altezza: 640,
      fotogrammi: [
        { immagine: f21, cursore: { x: 45.9, y: 63.3 }, clic: true, durata: 1600 },
        { immagine: f22, cursore: { x: 85.4, y: 67.3 }, clic: true, durata: 1300 },
        { immagine: f23, cursore: { x: 90, y: 93.4 }, clic: true, durata: 1500 },
        { immagine: f24, cursore: { x: 45.9, y: 69.5 }, durata: 2200 },
      ],
    },
    telefono: {
      larghezza: 390,
      altezza: 780,
      fotogrammi: [
        { immagine: f25, cursore: { x: 42.6, y: 53.7 }, clic: true, durata: 1600 },
        { immagine: f26, cursore: { x: 42.6, y: 85.5 }, clic: true, durata: 1300 },
        { immagine: f27, cursore: { x: 62.7, y: 95.4 }, clic: true, durata: 1500 },
        { immagine: f28, cursore: { x: 42.6, y: 58.8 }, durata: 2200 },
      ],
    },
  },
  'documenti': {
    computer: {
      larghezza: 1024,
      altezza: 640,
      fotogrammi: [
        { immagine: f29, cursore: { x: 86.5, y: 55.5 }, durata: 1400 },
        { immagine: f30, cursore: { x: 51.8, y: 53.1 }, clic: true, durata: 1600 },
        { immagine: f31, cursore: { x: 41.9, y: 36.9 }, durata: 1500 },
        { immagine: f32, cursore: { x: 47.5, y: 66.9 }, durata: 1900 },
      ],
    },
    telefono: {
      larghezza: 390,
      altezza: 780,
      fotogrammi: [
        { immagine: f33, cursore: { x: 26.5, y: 70.4 }, durata: 1400 },
        { immagine: f34, cursore: { x: 55.6, y: 55.1 }, clic: true, durata: 1600 },
        { immagine: f35, cursore: { x: 32.2, y: 32.3 }, durata: 1500 },
        { immagine: f36, cursore: { x: 46.7, y: 60 }, durata: 1900 },
      ],
    },
  },
  'ispezione': {
    computer: {
      larghezza: 1024,
      altezza: 640,
      fotogrammi: [
        { immagine: f37, cursore: { x: 38.6, y: 51.6 }, durata: 1700 },
        { immagine: f38, cursore: { x: 81.3, y: 6.3 }, clic: true, durata: 1100 },
        { immagine: f39, cursore: { x: 45.9, y: 37.2 }, clic: true, durata: 1600 },
        { immagine: f40, cursore: { x: 49, y: 78.4 }, durata: 2200 },
      ],
    },
    telefono: {
      larghezza: 390,
      altezza: 780,
      fotogrammi: [
        { immagine: f41, cursore: { x: 23.5, y: 45.4 }, durata: 1700 },
        { immagine: f42, cursore: { x: 74.9, y: 12.3 }, clic: true, durata: 1100 },
        { immagine: f43, cursore: { x: 42.6, y: 29.2 }, clic: true, durata: 1600 },
        { immagine: f44, cursore: { x: 50.7, y: 68.7 }, durata: 2200 },
      ],
    },
  },
};
