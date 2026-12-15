/** `ritaglio`: la parte di schermata che dimostra il passo. Il testo alternativo descrive solo quel ritaglio. */
export const comeFunziona = {
  titolo: 'Dal controllo alla non conformità, in tre passi',
  testo: 'Succede durante il servizio, non a fine turno davanti a un raccoglitore.',
  passi: [
    {
      titolo: 'Apri i controlli di oggi',
      testo: "Vedi che cosa resta da fare, in quale locale e da che ora.",
      ritaglio: 'telefono: elenco «Da fare oggi»',
      alt: 'veloCCP sul telefono, con dati di esempio: 9 controlli fatti su 16, 10 non conformità aperte e, da fare dalle 23:00, affettatrice, pavimento cucina e tavoli sala.',
    },
    {
      titolo: 'Registri il valore dal telefono',
      testo: 'Misuri, scrivi il valore e torni al lavoro. Il confronto con il limite lo fa veloCCP.',
      ritaglio: 'cruscotto: tabella «Da fare oggi», con la riga «Frigo carni · temperatura»',
      alt: 'Elenco dei controlli di oggi, con dati di esempio: la temperatura del frigo carni risulta fatta, nei limiti.',
    },
    {
      titolo: 'Gestisci ciò che è fuori limite',
      testo: 'La non conformità è già aperta, con data e ora. La trovi nel cruscotto, tra quelle da gestire.',
      ritaglio: 'cruscotto: riquadro «Non conformità da gestire»',
      alt: 'Riquadro «Non conformità da gestire», con dati di esempio: «Frigo carni: valore fuori limite», aperta in automatico oggi alle 20:26.',
    },
  ],
  nota: 'Schermate con dati e valori di esempio. Limiti e frequenze si definiscono con il consulente.',
} as const;
