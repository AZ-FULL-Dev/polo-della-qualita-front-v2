// Sintesi editoriale dei documenti forniti dalla proprietà:
// "Copia Atto Costitutivo e Statuto SCARL.pdf" e "Informativa e FAQ.pdf".
// Le attività e i servizi annunciati nell'informativa restano descritti come previsti.

export const membershipContributions = [
  { surface: "Moduli", amount: "€ 1,00/m²" },
  { surface: "Depositi", amount: "€ 0,60/m²" },
  { surface: "Posti auto", amount: "€ 0,30/m²" },
];

export type FaqBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

type FaqItem = {
  number: string;
  question: string;
  blocks: FaqBlock[];
  source: string;
};

export const consortiumFaqs: FaqItem[] = [
  {
    number: "01",
    question: "La nuova società proprietaria è Il Polo S.r.l.: chi è e cosa ha acquistato?",
    blocks: [
      { type: "paragraph", text: "Secondo l'informativa, Il Polo S.r.l. è partecipata al 50% ciascuno da Nicola Piccirillo e Felice Farina ed è impegnata nel rilancio e nella valorizzazione del Polo della Qualità." },
      { type: "paragraph", text: "La società è proprietaria di circa il 75% degli immobili ad uso esclusivo, tra moduli, depositi e posti auto, e della piena proprietà dei beni destinati all'uso comune individuati dall'articolo 2 del Disciplinare d'Uso, richiamato nei contratti di vendita delle singole unità." },
    ],
    source: "Informativa, domanda 1; Statuto, articolo 4.",
  },
  {
    number: "02",
    question: "Qual è il progetto di rilancio del Polo della Qualità?",
    blocks: [
      { type: "paragraph", text: "Il Documento Fondativo definisce l'obiettivo di costruire il primo Ecosistema Permanente Integrato dedicato al commercio, ai servizi, all'innovazione e alla qualità della vita, valorizzando il Made in Italy e lo sviluppo economico e sociale del territorio." },
      { type: "paragraph", text: "L'estensione del complesso richiede più settori e distretti, coordinati secondo principi di trasparenza, organizzazione, responsabilità e partecipazione, con particolare attenzione a chi è già presente nel Polo. L'informativa comunica che la proprietà ha individuato un Direttore Generale per coordinare la pianificazione, gestito e remunerato dalla proprietà stessa." },
    ],
    source: "Informativa, domanda 2; Documento Fondativo Ufficiale, versione 1.0.",
  },
  {
    number: "03",
    question: "Chi è la Società Consortile e cosa le è stato affidato?",
    blocks: [
      { type: "paragraph", text: "Polo della Qualità Società Consortile a Responsabilità Limitata è stata costituita il 26 marzo 2026, con sede a Marcianise, località Pozzo Bianco, Zona ASI. Ha scopo consortile, senza fini di lucro, e opera in nome proprio per conto e nell'interesse dei soci consorziati." },
      { type: "paragraph", text: "Il Polo S.r.l. le ha affidato la gestione integrata dei beni e dei servizi comuni: amministrazione, conservazione, manutenzione ordinaria e valorizzazione dei beni individuati dall'articolo 2 del Disciplinare d'Uso. Lo Statuto comprende la gestione tecnica e amministrativa, la manutenzione, la sicurezza, la vigilanza, la pulizia, il verde e gli impianti comuni." },
      { type: "paragraph", text: "L'Atto Costitutivo nomina Enzo Russo e Stefano Cecere come amministratori con poteri di firma congiunti. Il capitale iniziale, interamente versato, è di € 54.959,40; la durata statutaria è fissata al 31 dicembre 2100. Lo Statuto esclude la distribuzione di utili o avanzi di esercizio ai soci." },
    ],
    source: "Informativa, domanda 3; Atto Costitutivo, articoli 1-3; Statuto, articoli 3-5 e 24.",
  },
  {
    number: "04",
    question: "Quali sono le spese a carico della Consortile e degli altri proprietari?",
    blocks: [
      { type: "paragraph", text: "L'informativa comunica che Il Polo S.r.l., per sostenere il rilancio, assume integralmente a proprio carico i costi di manutenzione straordinaria dei beni di sua esclusiva proprietà. I costi di manutenzione ordinaria, gestione e servizi comuni continuano invece a essere ripartiti secondo i criteri e le tabelle originariamente previsti, indipendentemente dall'adesione alla Consortile." },
      { type: "paragraph", text: "Lo Statuto disciplina anche i rapporti con i non soci e con i soci recedenti, prevedendo un canone di godimento e la contribuzione ai costi secondo la tabella di riparto. Gli articoli 4.2 e 9 richiamano anche la manutenzione straordinaria: l'impegno della proprietà comunicato nell'informativa va quindi letto insieme alle disposizioni statutarie e agli accordi che regolano il singolo rapporto." },
    ],
    source: "Informativa, domanda 4; Statuto, articoli 4.2, 9, 11 e 25.",
  },
  {
    number: "05",
    question: "È obbligatorio aderire alla Consortile? Si può recedere?",
    blocks: [
      { type: "paragraph", text: "L'adesione è facoltativa, come indicato nell'informativa. L'articolo 9 dello Statuto consente a ciascun socio di recedere in qualsiasi momento, anche quando non condivida le scelte gestionali, operative o strategiche, con comunicazione scritta via PEC all'organo amministrativo. Il recesso produce effetto dalla ricezione della comunicazione." },
      { type: "paragraph", text: "La liquidazione della quota è prevista entro un massimo di 180 giorni, sulla base del valore contabile risultante dall'ultimo bilancio approvato. Gli articoli 9 e 11 disciplinano gli effetti economici del recesso, compresi i costi già sostenuti e le eventuali perdite: l'uscita dalla società non elimina gli obblighi relativi all'utilizzo dei beni e dei servizi comuni." },
    ],
    source: "Informativa, domanda 5; Statuto, articoli 9 e 11.",
  },
  {
    number: "06",
    question: "Esistono obblighi o limitazioni per i consorziati nella gestione dei propri immobili?",
    blocks: [
      { type: "paragraph", text: "Il rapporto è disciplinato dallo Statuto e dal Disciplinare d'Uso richiamato nei titoli di acquisto. L'informativa invita i proprietari a esaminare lo Statuto anche con il proprio legale di fiducia e ricorda la possibilità di recesso tramite PEC." },
      { type: "paragraph", text: "L'articolo 7 prevede quote per ditte individuali o società regolarmente costituite e operanti che siano promittenti acquirenti o intestatarie di superfici nel Centro, inclusi gli utilizzatori in leasing immobiliare. Sono richiesti i requisiti documentati di trasparenza e sicurezza previsti dallo Statuto e un'attività diversa da quella degli operatori dei servizi consortili individuati dall'organo amministrativo." },
      { type: "list", items: ["Rispetto delle regole comuni su sicurezza, impianti, accessi, orari, carico e scarico, rifiuti e utilizzo degli spazi.", "Contributi ed eventuali finanziamenti e garanzie secondo le deliberazioni e le condizioni statutarie, in proporzione alla quota sociale; per finanziamenti e garanzie l'articolo 25 esclude il vincolo di solidarietà o coobbligazione.", "Mantenimento dei requisiti dei soci e comunicazione delle variazioni della compagine o degli amministratori delle società aderenti.", "Rispetto delle regole di prelazione e gradimento nei trasferimenti delle quote, della qualità delle attività e delle condizioni per l'utilizzo del marchio Polo della Qualità."] },
      { type: "paragraph", text: "Gli articoli 7 e 25 precisano requisiti e obblighi dei soci; gli articoli 8 e 10 disciplinano le ipotesi di esclusione. Queste disposizioni vanno considerate insieme alle condizioni di recesso degli articoli 9 e 11." },
    ],
    source: "Informativa, domanda 6; Statuto, articoli 4, 6-11, 25 e 26.",
  },
  {
    number: "07",
    question: "Perché è importante aderire e quali autorizzazioni sono previste?",
    blocks: [
      { type: "paragraph", text: "L'informativa presenta una gestione centralizzata delle autorizzazioni come uno degli elementi del progetto consortile. Sono previsti:" },
      { type: "list", items: ["Un'autorizzazione commerciale unica per i soci aderenti.", "Un'autorizzazione VVF unica, intestata alla Consortile, per la gestione antincendio e la conformità.", "Un rapporto centralizzato con ASI e la gestione delle autorizzazioni correlate."] },
      { type: "paragraph", text: "Si tratta dell'assetto autorizzativo descritto come previsto nell'informativa; il documento non attesta che tutti i titoli siano già stati rilasciati." },
    ],
    source: "Informativa, domanda 7.",
  },
  {
    number: "08",
    question: "Quali sono le differenze tra soci e non soci e quali servizi sono previsti?",
    blocks: [
      { type: "paragraph", text: "La piattaforma è prevista a disposizione anche dei restanti 101 proprietari indicati nell'informativa, con due livelli di accesso. I soci avranno accesso completo al CRM per consultare informazioni, proporre progetti, segnalare problemi e contribuire alle iniziative consortili. I non soci avranno accesso in sola lettura per consultare costi e attività, senza partecipare alla vita consortile o avanzare proposte operative attraverso la piattaforma." },
      { type: "list", items: ["CRM centralizzato per contatti, clienti, opportunità, lead, pratiche amministrative e tecniche, assistenza, ticketing e workflow.", "Marketing consortile con campagne verticali e omnicanale, social media, branding, lead generation, call center per le vendite online, eventi e promozioni.", "Logistica, a regime o tramite partner: deposito, fulfillment, spedizioni, tracking, resi, locker, cross-docking, white glove delivery, dropshipping e magazzini condivisi.", "Collegamento previsto con Interporto Sud Europa e integrazione con i principali corrieri per raggiungere mercati nazionali, europei e mediterranei.", "Comunità Energetiche Rinnovabili, efficienza energetica e sviluppo della ricarica dei veicoli elettrici.", "Rendicontazione trasparente, budget e controllo di gestione, formazione, progetti innovativi ed economie di scala attraverso servizi condivisi."] },
      { type: "paragraph", text: "L'informativa descrive servizi e benefici del progetto, da sviluppare progressivamente: semplificazione, maggiore visibilità commerciale, strumenti di vendita e competitività delle imprese." },
    ],
    source: "Informativa, domanda 8.",
  },
  {
    number: "09",
    question: "Quanto costa aderire alla Consortile?",
    blocks: [
      { type: "paragraph", text: "L'importo di adesione è calcolato sulle superfici immobiliari, secondo i parametri del capitale sociale previsti dall'articolo 5 dello Statuto:" },
      { type: "list", items: membershipContributions.map(({ surface, amount }) => `${surface}: ${amount}.`) },
      { type: "paragraph", text: "Per i posti auto lo Statuto fa riferimento a una superficie convenzionale di 25 m². L'informativa indica il versamento tramite assegno circolare intestato a POLO DELLA QUALITÀ S.C.A.R.L." },
      { type: "paragraph", text: "La quota di capitale è distinta dai contributi per la gestione e dai costi dei servizi comuni, disciplinati dallo Statuto, dal Disciplinare d'Uso e dalle relative tabelle di riparto." },
    ],
    source: "Informativa, domanda 9; Statuto, articoli 5 e 25.",
  },
  {
    number: "10",
    question: "Come viene gestito il rapporto con i proprietari che non intendono aderire?",
    blocks: [
      { type: "paragraph", text: "L'informativa prevede, in una fase iniziale, la possibilità di stipulare con la Consortile un contratto di comodato d'uso gratuito per i beni o le aree comuni dell'articolo 2 del Disciplinare d'Uso necessari allo svolgimento dell'attività." },
      { type: "paragraph", text: "La finalità è fornire ai non aderenti un titolo di disponibilità delle aree da presentare agli enti competenti per le autorizzazioni, nel rispetto delle regole comuni. La possibilità di comodato descritta nell'informativa si affianca alla disciplina statutaria dei rapporti con i non soci, che prevede accordi per l'uso dei beni, un canone di godimento e la contribuzione ai costi; le condizioni concrete dipendono dall'accordo applicabile." },
    ],
    source: "Informativa, domanda 10; Statuto, articolo 4.2.",
  },
  {
    number: "11",
    question: "Quando si inizierà a pagare i servizi e i costi comuni?",
    blocks: [
      { type: "paragraph", text: "L'informativa annuncia l'invio ai proprietari delle credenziali per l'area riservata della piattaforma web e, contestualmente, l'avvio della ripartizione dei costi dei servizi comuni e della manutenzione ordinaria." },
      { type: "paragraph", text: "Nell'area riservata sono previsti il dettaglio delle spese, i documenti e gli aggiornamenti della gestione. Il documento non indica una data di avvio precisa: le comunicazioni operative saranno fornite ai proprietari tramite i canali previsti." },
    ],
    source: "Informativa, domanda 11.",
  },
  {
    number: "12",
    question: "Chi svolge già un'attività diversa è compatibile con il nuovo progetto?",
    blocks: [
      { type: "paragraph", text: "Secondo l'informativa, l'attività potrà essere mantenuta soltanto se autorizzabile dagli enti competenti. La compatibilità va quindi verificata rispetto ai titoli richiesti e alle regole applicabili al complesso." },
    ],
    source: "Informativa, domanda 12.",
  },
  {
    number: "13",
    question: "Quali canoni sono previsti per i proprietari che desiderano affittare il proprio immobile?",
    blocks: [
      { type: "paragraph", text: "L'informativa prevede che le informazioni sui canoni di locazione e i relativi aggiornamenti siano consultabili dai proprietari nella propria area riservata della piattaforma web. Non riporta importi o un listino dei canoni." },
    ],
    source: "Informativa, domanda 13.",
  },
  {
    number: "14",
    question: "Quali sono i tempi previsti per la realizzazione del progetto?",
    blocks: [
      { type: "paragraph", text: "Il cronoprogramma, le tempistiche e gli stati di avanzamento saranno aggiornati e consultabili attraverso l'area riservata della piattaforma web, secondo quanto annunciato nell'informativa. Il documento non fissa una data unica di completamento del progetto." },
    ],
    source: "Informativa, domanda 14.",
  },
];
