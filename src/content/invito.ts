/** `titolo` e `testo`: Home e Servizi. `perChiE` e `domande`: chiusura di quelle due pagine. Il pulsante è uguale per tutte.
    `alt`: telefono accanto all'invito, in Home (ispezione-telefono-4). */
export const invito = {
  titolo: 'Guarda veloCCP prima di decidere',
  testo: "Compila il modulo: ti scriviamo noi per metterci d'accordo sulla demo.",
  alt: "Pagina «Ispezione in corso» sul telefono, con dati di esempio: il pulsante «Prepara il pacchetto per l'ispezione (ZIP)», il link per l'organo di controllo e l'avviso che il pacchetto è in preparazione.",
  pulsante: { testo: 'Richiedi una demo', href: '/richiedi-demo/' },
  perChiE: {
    titolo: 'Porta alla demo anche chi sta in cucina',
    testo: 'Vedete insieme come si registra un controllo e capite se va bene per chi lo fa ogni giorno.',
  },
  domande: {
    titolo: 'Non trovi la risposta? Chiedila nella\u00a0demo',
    testo: 'Scrivi la domanda nel messaggio del modulo: ti rispondiamo mentre ti mostriamo il programma.',
  },
} as const;
