/** Qui e nel piè di pagina sono ammesse, solo in forma negativa, le parole sulla conformità. */
export const domande = {
  titolo: 'Costi, tempi, dipendenti: le risposte prima della demo',
  voci: [
    {
      id: 'costo',
      domanda: 'Quanto costa veloCCP?',
      risposta:
        'Il prezzo lo trovi nel preventivo che ricevi con la demo. Nel modulo ti chiediamo il tipo di attività e il numero di sedi, così il preventivo riguarda il tuo caso. Chiedere la demo non ti impegna a comprare.',
    },
    {
      id: 'tempo',
      domanda: 'Quanto tempo porta via ogni giorno?',
      risposta:
        'Dipende da quanti controlli prevede il tuo piano. Ognuno si registra dal telefono, nel momento in cui lo fai: a fine turno non c\'è niente da ricopiare. Nella demo vedi quanti passaggi servono.',
    },
    {
      id: 'dipendenti',
      domanda: 'Lo useranno anche i dipendenti?',
      risposta:
        'Chi lavora in cucina apre i controlli di oggi sul telefono e vede le voci del suo ruolo. Alla demo fai partecipare anche uno di loro: è il modo più diretto per capire se funziona da te.',
    },
    {
      id: 'dispositivi',
      domanda: 'Su quali dispositivi si usa?',
      risposta:
        'Su computer e telefono, con le stesse sezioni. Dal telefono registri i controlli sul posto; sul computer hai più spazio per piano, documenti e statistiche.',
    },
    {
      id: 'fuori-limite',
      domanda: 'Che cosa succede se una temperatura è fuori limite?',
      risposta:
        'La temperatura la misura e la registra una persona. Se il valore supera il limite impostato, veloCCP apre la non conformità e la mette tra quelle da gestire, con data e ora.',
    },
    {
      id: 'documenti',
      domanda: 'Ho già il manuale e altri documenti: li posso usare?',
      risposta:
        'Sì. Li carichi nella sezione Documenti, divisi per tipo. Di ognuno tieni le versioni e, se serve, la data di scadenza.',
    },
    {
      id: 'consulente',
      domanda: 'Sostituisce il piano HACCP o il consulente?',
      risposta:
        'No. Il piano resta il tuo, e limiti e frequenze dei controlli si definiscono con il consulente. Anche lui può avere un accesso a veloCCP e seguire da lì più aziende.',
    },
    {
      id: 'regola',
      domanda: 'Con veloCCP sono in regola?',
      risposta:
        'Nessun programma può prometterlo. veloCCP supporta il lavoro dell\'azienda e del consulente; non è «certificato HACCP» e non garantisce la conformità normativa. Ti fa vedere che cosa è stato registrato e che cosa manca: il resto dipende da come lavori.',
    },
    {
      id: 'ispezione',
      domanda: "Che cosa trovo quando arriva un'ispezione?",
      risposta:
        'I registri, i documenti con le versioni in vigore e le non conformità aperte, tutti nello stesso programma. La sezione Preparazione al controllo serve a guardarli prima.',
    },
    {
      id: 'sedi',
      domanda: 'Ho più sedi o più aziende: servono programmi separati?',
      risposta:
        "No. Scegli l'azienda e la sede su cui stai lavorando e cambi quando ti serve. Un documento può valere per una sede o per tutta l'azienda.",
    },
  ],
} as const;
