# Che cosa risulta dal codice del software

Voci 9, 10, 11, 12, 17 e 20 di `da-definire.md`. Letto il 16/12/2026 nella cartella `~/softwarehaccp`, versione `8e600a9`. Percorsi e righe valgono per quella versione.

**Come l'ho verificato:** ho letto il codice e le sue prove automatiche. Non ho lanciato quelle prove e non ho provato le funzioni nella demo, per non registrare dati. «Finita» vuol dire: schermata, parte server e prove ci sono tutte nel codice.

| # | Domanda | Risposta breve | Stato |
|---|---|---|---|
| 9 | Senza connessione? | Sì per registrare i controlli, su un dispositivo già preparato con la rete. Non per tutto il resto | Finita, con limiti |
| 10 | Sonde di temperatura? | No: il valore lo scrive una persona | Solo prevista |
| 11 | Importare i registri passati? | No. Si importano da CSV solo materie prime e ricette | Registri: assente. Materie prime e ricette: finita |
| 12 | Stampe ed esportazioni per un'ispezione? | Sì: PDF, un pacchetto ZIP e un link in sola lettura per l'ispettore | Finita |
| 17 | Informativa cookie del programma? | È una parte della pagina `/privacy` del programma, ma quel testo è una bozza | Parziale |
| 20 | Dove stanno i dati? | Il codice non lo stabilisce. I documenti prevedono un server nell'Unione europea, fornitore da scegliere | **Domanda per l'utente** |

## 9. Uso senza connessione

**Il codice fa**

- Se manca la rete, la registrazione si salva sul dispositivo e parte da sola quando la rete torna: `apps/web/src/offline/coda.ts:1-8` e `159-205`, `apps/web/src/componenti/BannerCoda.tsx:61-85`.
- Si può compilare anche un controllo mai aperto prima: i dati dei punti di controllo della sede si scaricano in anticipo, ogni 5 minuti: `apps/web/src/api/registrazioni.ts:130-157`.
- Un doppio invio non crea doppioni, e ogni registrazione resta di chi l'ha fatta: `coda.ts:149-150`, `apps/api/src/registri/registrazioni.ts:673`.
- Prove automatiche con la rete staccata e riattaccata: `e2e/test/offline.spec.ts`.

**Limiti**

- Serve aver già aperto il programma con la rete, da utente collegato. Vale per la sede su cui si sta lavorando.
- Le foto si caricano subito, quindi serve la rete: `apps/web/src/pagine/compila/CampoFoto.tsx:80-99`.
- Solo le registrazioni dei controlli hanno la coda. Nel codice non ne ho trovata una per documenti, non conformità, lotti o altro.
- Se il server rifiuta una registrazione, resta sul dispositivo con l'errore, da rivedere.

**Da chiarire con l'utente:** i piani di esempio mettono «offline completo» solo nel piano Pro (`packages/shared/src/piani.ts:40-54`, `docs/11-piani.md`). Oggi però nessuna parte del codice controlla quella voce, quindi funziona per tutti. Se i piani lo limiteranno, il sito dovrà dirlo.

## 10. Sonde di temperatura

**Il codice fa**

- Nessun collegamento con sonde o sensori.
- «Sonda» è solo un tipo nell'elenco degli strumenti di misura, con tarature e verifiche scritte a mano: `packages/shared/src/strumenti.ts:13`.

**I documenti promettono**

- Sensori previsti ma non fatti: `FEATURES.md:1297` e `1562`.
- Decisione del 13/12/2026: «non ora», si faranno alla prima richiesta di un cliente: `docs/decisioni-aperte.md:105`.

Il testo attuale del sito («la misura e la registra una persona») è giusto.

## 11. Importazione dei registri passati

**Il codice fa**

- Nessuna importazione di registri o controlli passati.
- Si importano da file CSV le schede delle materie prime e le ricette, con un controllo del file prima di confermare: `apps/api/src/ricette/csv.ts:97` e `221`, `apps/web/src/pagine/ricette/ImportaCsv.tsx`.
- I documenti già pronti si caricano come file nella sezione Documenti. È un archivio di file: non diventano registrazioni.

**I documenti promettono:** nei documenti principali non ho trovato un'importazione dei registri, nemmeno prevista.

## 12. Stampe ed esportazioni per un'ispezione

**Il codice fa**

| Che cosa | Prova |
|---|---|
| PDF dei registri di una sede, per un periodo fino a un anno | `packages/shared/src/export.ts:45-51`, `apps/worker/src/export-registri.ts` |
| PDF del piano HACCP, delle non conformità e del manuale di autocontrollo | `packages/shared/src/export.ts:13-29` |
| Pacchetto per l'ispezione, un file ZIP di una sede per un periodo | `apps/worker/src/export-pacchetto.ts:1-8` e `59-203` |
| Schermata «Ispezione in corso», in sola lettura, anche a schermo intero | `apps/web/src/pagine/ispezione/PaginaIspezione.tsx` |
| Link con QR per l'ispettore: sola lettura, senza account | `apps/api/src/accesso-ispettore/rotte.ts:1-17` |
| Fogli vuoti dei registri in PDF, da compilare a mano | `apps/worker/src/export.ts:146-150` |
| Tutti i dati dell'azienda in un file ZIP | `apps/worker/src/export-completo.ts:1-5` |

- **Dentro il pacchetto:** piano in vigore, registri e non conformità del periodo, manuale, documenti non scaduti, documenti di trasporto fotografati, procedure, strumenti e verifiche, analisi, riesami. Le planimetrie solo se ci sono.
- **Link per l'ispettore:** l'azienda sceglie quali sezioni mostrare e per quanto, da 2 ore a 7 giorni, e può revocarlo: `packages/shared/src/accesso-ispettore.ts:13-55`.

**Limiti**

- Serve il permesso di esportare: il ruolo Dipendente di partenza non ce l'ha (`packages/shared/src/permessi.ts:124-136`).
- Il link lo creano solo l'amministratore e il responsabile HACCP. L'esportazione di tutti i dati la fa solo l'amministratore (`permessi.ts:204`).
- I file preparati restano scaricabili 7 giorni, poi si richiedono di nuovo.

**Documenti e codice non coincidono:** `FEATURES.md:1636` segna il link per l'ispettore come non fatto. Il codice, le prove e il diario `docs/progress/2026-12-11-F-172.md` dicono che c'è.

## 17. Informativa cookie del programma

**Il codice fa**

- Non c'è una pagina solo per i cookie. C'è un paragrafo nella pagina pubblica `/privacy` del programma: `apps/web/src/router.tsx:217-219`, `apps/web/src/i18n/it/legale.ts:33-35`.
- Quella pagina mostra un avviso: testo provvisorio, da far controllare a un legale (`legale.ts:4`).
- Il paragrafo dice: solo cookie tecnici, più la memoria del dispositivo per le preferenze e per lavorare senza connessione. Nel codice non ho trovato statistiche né pubblicità. I cookie che ho trovato servono ad accesso, codice di verifica e tablet condiviso: `apps/api/src/auth/auth.ts:158-162`, `auth/codice-email/servizio.ts:27`, `dispositivi/rotte.ts:86`.

**Per la nostra pagina cookie:** l'indirizzo sarà quello dell'app seguito da `/privacy`. Resta `[DA DEFINIRE]` finché manca l'indirizzo dell'app e il testo non è definitivo.

## 20. Dove sono conservati i dati

**Il codice fa**

- Database e file stanno sul server su cui si installa il programma. In alternativa i file vanno in uno spazio esterno, scelto da chi lo installa: `infra/README.md:26-31`.
- Nessun paese e nessun fornitore sono fissati o controllati dal codice. L'elenco dei fornitori è vuoto: `infra/vps/haccp.env.example:24`.
- Ci sono gli strumenti per copie di sicurezza cifrate ogni notte e una prova di ripristino ogni mese: `infra/README.md:137-146`. Funzionano solo se chi gestisce il servizio li configura.

**I documenti promettono**

- Server nell'Unione europea, fornitore da scegliere, copie in un altro centro dati nell'Unione europea: `docs/decisioni-aperte.md:305-310`, `docs/04-architettura.md:103-104`.

È un'intenzione, non un fatto: sul sito non va scritta finché il servizio non è attivo.

## Domande per l'utente

1. Dove sarà ospitato il programma: quale fornitore e quale paese? E le copie di sicurezza? (voce 20)
2. L'uso senza connessione sarà compreso in tutti i piani o solo in alcuni? (voce 9)
3. Chi fa completare e controllare da un legale la pagina `/privacy` del programma? (voce 17)
4. Possiamo parlare sul sito del pacchetto ZIP, del link per l'ispettore e dell'uso senza connessione? Nell'anteprima si vede solo il pulsante «Ispezione in corso», e il mandato limita il sito alle funzioni che ci sono lì.
