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
      testo: "Temperatura del frigo, pulizia dell'affettatrice, tavoli della sala: ogni controllo è in un elenco, con il locale e l'orario. Vedi quali sono fatti e quali no.",
    },
    {
      id: 'non-conformita',
      icona: 'triangle-alert',
      tono: 'rosso',
      titolo: 'Fuori limite: la non\u00a0conformità si apre da sola',
      testo: 'Scrivi la temperatura del frigo e veloCCP la confronta con il limite. Se lo supera, il problema è già tra quelli da gestire.',
    },
    {
      id: 'scadenze',
      icona: 'calendar',
      tono: 'ambra',
      titolo: 'Le scadenze si vedono in anticipo',
      testo: "L'attestato di un dipendente, la manutenzione del frigo, la disinfestazione: vedi che cosa è scaduto e che cosa scade entro 30 giorni.",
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
      testo: 'La stampa parte dal cruscotto. Nello stesso gruppo del menu trovi anche materie prime e allergeni.',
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
      testo: "L'archivio è diviso per tipo. Ogni documento tiene le sue versioni e, se serve, la data di scadenza: dal manuale HACCP alle schede tecniche.",
    },
    {
      id: 'attrezzature',
      icona: 'wrench',
      tono: 'acciaio',
      titolo: 'Attrezzature, audit e formazione insieme',
      testo: 'Tieni qui le manutenzioni, gli audit, le analisi e gli attestati del personale. Statistiche e report mostrano come vanno i controlli.',
    },
    {
      id: 'ispezione',
      icona: 'clipboard-list',
      tono: 'azzurro',
      titolo: "Arriva un'ispezione e sai dove guardare",
      testo: "Registri, documenti e non conformità sono nello stesso posto. La sezione «Preparazione al controllo» serve a guardarli prima dell'ispezione.",
    },
  ],
  sempre: {
    titolo: 'Sempre a portata di mano',
    voci: [
      { icona: 'qr-code', testo: 'Scansione QR dal telefono' },
      { icona: 'siren', testo: 'Pulsante Emergenza, per\u00a0i\u00a0guasti' },
      { icona: 'bell', testo: 'Notifiche su computer e\u00a0telefono' },
      { icona: 'users', testo: 'Ruoli diversi per chi lavora con te' },
    ],
  },
} as const;
