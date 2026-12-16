export const perChiE = {
  titolo: 'In veloCCP ognuno trova il suo lavoro',
  testo: 'Il titolare, il responsabile HACCP e chi sta in cucina usano lo stesso programma. Nel menu vedono le voci del loro ruolo.',
  ruoli: [
    {
      id: 'titolare',
      icona: 'store',
      ruolo: 'Titolare',
      titolo: 'Sai come va anche quando non sei in cucina',
      testo: 'Dal telefono vedi quanti controlli sono fatti e quali problemi sono aperti. Nel calendario trovi che cosa sta per scadere.',
      alt: 'Cruscotto sul telefono, con dati di esempio: 7 controlli da fare e 3 non conformità maggiori, le azioni rapide, 9 controlli fatti su 16 e 10 non conformità aperte.',
    },
    {
      id: 'responsabile',
      icona: 'clipboard-list',
      ruolo: 'Responsabile HACCP',
      titolo: 'Vedi che cosa manca senza cercarlo tra i fogli',
      testo: 'Controlli da fare, valori fuori limite e attestati scaduti sono nella stessa schermata. Cominci\u00a0da\u00a0lì.',
      alt: 'Riquadri «In scadenza» e «Non conformità da gestire» del cruscotto, con dati di esempio: un attestato scaduto e il frigo carni con un valore fuori limite.',
    },
    {
      id: 'dipendente',
      icona: 'smartphone',
      ruolo: 'Chi lavora in cucina o in sala',
      titolo: 'Registri il controllo nel posto in cui lo fai',
      testo: 'Apri i controlli di oggi sul telefono, tocchi quello da fare e scrivi il valore. Il raccoglitore non serve.',
      alt: "Temperatura del frigo latticini sul telefono, con valori di esempio: 3 °C scritti con il tastierino e l'esito «Nei limiti».",
    },
  ],
  consulente: {
    id: 'consulente',
    icona: 'building-2',
    ruolo: 'Consulente HACCP',
    titolo: 'Segui tutti i tuoi clienti con un solo accesso',
    testo: "Passi da un'azienda all'altra dal tuo profilo. Di ognuna vedi, senza farti mandare fogli e foto:",
    punti: [
      'Controlli fatti e da fare',
      'Non conformità aperte',
      'Piano, manuale e documenti con le loro versioni',
      'Scadenze di contratti, attestati e manutenzioni',
    ],
    altMenu:
      "Menu del profilo di una consulente HACCP, sul computer, con dati di esempio: tra le voci ci sono «I miei clienti» e «Crea un'altra azienda».",
    pulsante: { testo: 'Richiedi una demo per consulenti', href: '/richiedi-demo/' },
  },
} as const;
