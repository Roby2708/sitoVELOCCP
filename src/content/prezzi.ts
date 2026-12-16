export const prezzi = {
  titolo: 'Quanto costa veloCCP: il\u00a0preventivo arriva con la demo',
  testo:
    'Qui non trovi un listino. Ci dici che attività hai e quante sedi: prima vedi il programma, poi ricevi un prezzo scritto per il tuo caso.',
  titoloPassi: 'Dal modulo al preventivo',
  passi: [
    { titolo: 'Compili il modulo', testo: 'Nome, email, tipo di attività e numero di sedi. Telefono e messaggio sono facoltativi.' },
    { titolo: 'Vedi il programma', testo: 'Ti scriviamo per fissare la demo. Prepara le domande e fai partecipare chi registrerà i controlli.' },
    { titolo: 'Ricevi il preventivo', testo: 'Lo leggi con calma e decidi. Chiedere la demo non ti impegna a comprare.' },
  ],
  pulsante: { testo: 'Richiedi una demo', href: '/richiedi-demo/' },
  /** Card dei piani: restano nascoste finché nomi e prezzi non sono decisi (da-definire.md, voce 3). */
  piani: {
    visibili: false,
    periodi: { mensile: 'Mensile', annuale: 'Annuale' },
    consigliato: 'Consigliato',
    pulsante: 'Richiedi una demo',
    elenco: [
      { nome: '[DA DEFINIRE: piano 1]', prezzo: '[DA DEFINIRE: prezzo]', consigliato: false, voci: ['[DA DEFINIRE: funzioni incluse]'] },
      { nome: '[DA DEFINIRE: piano 2]', prezzo: '[DA DEFINIRE: prezzo]', consigliato: true, voci: ['[DA DEFINIRE: funzioni incluse]'] },
      { nome: '[DA DEFINIRE: piano 3]', prezzo: '[DA DEFINIRE: prezzo]', consigliato: false, voci: ['[DA DEFINIRE: funzioni incluse]'] },
    ],
  },
} as const;
