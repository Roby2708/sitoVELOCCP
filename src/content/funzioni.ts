/** `icona`: nome lucide. `tono`: riquadro dell'icona, linee guida sezione 6. */
export const funzioni = {
  titolo: 'Controlli, lotti, etichette e documenti in un solo programma',
  testo: 'Parti dai controlli della giornata. Il resto del lavoro è nello stesso menu, sul computer e sul telefono.',
  altMenu:
    'Menu di veloCCP sul computer, con tutte le voci divise in cinque gruppi: Oggi, Produzione e lotti, Prodotti ed etichette, Piano e documenti, Verifiche e manutenzioni.',
  card: [
    {
      id: 'controlli',
      icona: 'clipboard-check',
      tono: 'azzurro',
      titolo: 'Sai che cosa resta da controllare oggi',
      testo: 'Temperature, pulizie e sanificazioni stanno in un elenco, con il locale e la finestra oraria. Vedi quali sono fatte e quali no.',
    },
    {
      id: 'non-conformita',
      icona: 'triangle-alert',
      tono: 'rosso',
      titolo: 'Fuori limite: la non conformità si apre da sola',
      testo: 'Registri il valore e veloCCP lo confronta con il limite. Se lo supera, il problema è già tra quelli da gestire.',
    },
    {
      id: 'scadenze',
      icona: 'calendar',
      tono: 'ambra',
      titolo: 'Le scadenze si vedono in anticipo',
      testo: 'Attestati, manutenzioni, contratti, riesame del piano: nel cruscotto trovi ciò che è scaduto e ciò che scade entro 30 giorni.',
    },
    {
      id: 'lotti',
      icona: 'package',
      tono: 'acciaio',
      titolo: 'Segui i lotti dal ricevimento alla spedizione',
      testo: 'Registri la merce che arriva, le preparazioni, i lotti di produzione e le spedizioni. Tracciabilità e richiami hanno la loro sezione.',
    },
    {
      id: 'etichette',
      icona: 'tag',
      tono: 'acciaio',
      titolo: 'Stampi le etichette e controlli le giacenze',
      testo: 'La stampa parte dal cruscotto. Materie prime e allergeni sono nella stessa parte del menu.',
    },
    {
      id: 'ricette',
      icona: 'calculator',
      tono: 'acciaio',
      titolo: 'Ricette e food cost accanto ai registri',
      testo: 'Le ricette, gli ingredienti e quanto ti costano stanno nel programma che usi già per i controlli.',
    },
    {
      id: 'documenti',
      icona: 'folder',
      tono: 'azzurro',
      titolo: 'Manuale, contratti e SCIA si ritrovano subito',
      testo: "L'archivio è diviso per tipo. Ogni documento tiene le sue versioni e la sua scadenza, dal piano HACCP alle schede tecniche.",
    },
    {
      id: 'attrezzature',
      icona: 'wrench',
      tono: 'acciaio',
      titolo: 'Attrezzature, audit e formazione nello stesso posto',
      testo: 'Tieni qui le manutenzioni, gli audit, le analisi e gli attestati del personale. Statistiche e report mostrano come vanno i controlli.',
    },
    {
      id: 'ispezione',
      icona: 'clipboard-list',
      tono: 'azzurro',
      titolo: "Arriva un'ispezione e sai dove guardare",
      testo: 'Registri, documenti e non conformità sono nello stesso posto. Una sezione serve proprio a preparare il controllo.',
    },
  ],
  sempre: {
    titolo: 'Sempre a portata di mano',
    voci: [
      { icona: 'qr-code', testo: 'Scansione QR dal telefono' },
      { icona: 'siren', testo: 'Pulsante Emergenza, per esempio se si guasta il freddo' },
      { icona: 'bell', testo: 'Notifiche' },
      { icona: 'users', testo: 'Ruoli diversi per chi lavora con te' },
    ],
  },
} as const;
