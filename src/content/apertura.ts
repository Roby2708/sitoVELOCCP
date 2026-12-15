export const apertura = {
  titolo: 'Vedi subito quali controlli HACCP mancano oggi',
  testo:
    'Per ristoranti, bar e laboratori: veloCCP elenca i controlli del giorno e li registri dal telefono. Se un valore è fuori limite, la non conformità si apre da sola.',
  primario: { testo: 'Richiedi una demo', href: '/richiedi-demo/' },
  secondario: { testo: 'Guarda come funziona', href: '#come-funziona' },
  giornata: {
    fatti: '9 controlli fatti',
    mancanti: '7 da fare dalle 23:00',
    etichetta: 'Giornata di esempio: 9 controlli fatti su 16, 7 da fare dalle 23:00.',
  },
  alt: {
    cruscotto:
      'Cruscotto di veloCCP sul computer, con dati di esempio: 9 controlli fatti su 16, 10 non conformità aperte, 2 valori fuori limite e le prossime scadenze.',
    telefono:
      "veloCCP sul telefono, con dati di esempio: 7 controlli da fare, le azioni rapide e l'elenco «Da fare oggi».",
  },
  nota: 'Giornata, dati e valori di esempio. Limiti e frequenze si definiscono con il consulente.',
} as const;
