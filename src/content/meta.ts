export interface MetaPagina {
  titolo: string;
  descrizione: string;
  /** og:title e og:description. */
  condivisione: { titolo: string; testo: string };
  /** true: la pagina non va nei motori di ricerca né nella sitemap. */
  noindex?: boolean;
}

export const immagineCondivisione = {
  alt: 'veloCCP: il cruscotto con i controlli HACCP di oggi, con dati di esempio.',
} as const;

export const meta = {
  home: {
    titolo: 'veloCCP: software HACCP per ristoranti, bar e laboratori',
    descrizione:
      'Con i registri HACCP digitali di veloCCP vedi i controlli di oggi e li registri dal telefono. Se un valore è fuori limite, la non conformità si apre da sola.',
    condivisione: {
      titolo: 'Vedi subito quali controlli HACCP mancano oggi',
      testo: 'veloCCP elenca i controlli del giorno e li registri dal telefono. Per ristoranti, bar e laboratori.',
    },
  },
  demo: {
    titolo: 'Richiedi una demo e un preventivo | veloCCP',
    descrizione:
      'Indica che attività hai e quante sedi: vedi veloCCP, il software per i registri e i documenti HACCP, e ricevi il preventivo per il tuo caso.',
    condivisione: {
      titolo: 'Richiedi una demo di veloCCP',
      testo: 'Vedi il programma, fai le tue domande e ricevi il preventivo per la tua attività.',
    },
  },
  ricevuta: {
    titolo: 'Richiesta ricevuta | veloCCP',
    descrizione: 'La tua richiesta di demo è arrivata.',
    condivisione: { titolo: 'Richiesta ricevuta', testo: 'La tua richiesta di demo è arrivata.' },
    noindex: true,
  },
  nonTrovata: {
    titolo: 'Pagina non trovata | veloCCP',
    descrizione: 'La pagina che cerchi non esiste.',
    condivisione: { titolo: 'Pagina non trovata', testo: 'La pagina che cerchi non esiste.' },
    noindex: true,
  },
  privacy: {
    titolo: 'Informativa sulla privacy | veloCCP',
    descrizione: 'Quali dati raccoglie il modulo di richiesta demo di veloCCP, a che cosa servono e come chiederne la cancellazione.',
    condivisione: {
      titolo: 'Informativa sulla privacy di veloCCP',
      testo: 'Quali dati raccoglie il modulo di richiesta demo e a che cosa servono.',
    },
  },
  cookie: {
    titolo: 'Cookie | veloCCP',
    descrizione: 'Il sito di presentazione di veloCCP non usa cookie né statistiche di visita. Qui trovi i dettagli e a chi chiedere.',
    condivisione: { titolo: 'Cookie sul sito di veloCCP', testo: 'Il sito di presentazione di veloCCP non usa cookie.' },
  },
} as const satisfies Record<string, MetaPagina>;
