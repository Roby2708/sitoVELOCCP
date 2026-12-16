/** `ritaglio`: la parte di schermata che dimostra il passo. Il testo alternativo descrive solo quel ritaglio. */
export const comeFunziona = {
  titolo: 'Ogni controllo in tre passi, il terzo solo se serve',
  testo: 'Succede durante il servizio, non a fine turno davanti a un raccoglitore.',
  passi: [
    {
      titolo: 'Apri i controlli di oggi',
      testo: "Vedi che cosa resta da fare, in quale locale e da\u00a0che\u00a0ora.",
      ritaglio: 'telefono: elenco «Da fare oggi»',
      alt: 'Elenco «Da fare oggi» sul telefono, con dati di esempio: affettatrice, pavimento cucina e tavoli sala, da fare dalle 23:00.',
    },
    {
      titolo: 'Registri il valore dal telefono',
      testo: 'Misuri e scrivi il valore, veloCCP lo confronta con il limite. Se è nei limiti, il controllo è fatto e finisce lì.',
      ritaglio: 'telefono: elenco «Da fare oggi», con la riga «Frigo carni · temperatura»',
      alt: 'Elenco dei controlli di oggi sul telefono, con dati di esempio: la temperatura del frigo carni risulta fatta, nei limiti.',
    },
    {
      titolo: 'Se supera il limite, intervieni',
      testo: 'Stesso controllo, altro esito: la non conformità è già aperta, con data e ora, tra quelle da gestire.',
      ritaglio: 'cruscotto: riquadro «Non conformità da gestire»',
      alt: 'Riquadro «Non conformità da gestire», con dati di esempio: «Frigo carni: valore fuori limite», aperta in automatico oggi alle 20:26.',
    },
  ],
  nota: 'Schermate con dati e valori di esempio. Limiti e frequenze si definiscono con il consulente.',
} as const;
