// Fonte unica dei contenuti condivisi. I valori tra [ ] vanno confermati: vedi DA-CONFERMARE.md

export const contatti = {
  indirizzo: 'Via dei Colombi 2',
  citta: '51016 Montecatini Terme (PT)',
  albo: '6292',
  piva: '01773960479',
  email: 'lorenzo.balda@gmail.com',
  pec: 'lorenzo.baldassarri.858@psypec.it',
  // Contatti scelti: WhatsApp, chat, modulo ed email. Niente chiamate: il numero non compare mai
  // come telefono e non ci sono link per chiamare. Con `false` spariscono anche WhatsApp e chat.
  whatsapp: '393468564025',
  mostraWhatsapp: true,
  volto: '/img/lorenzo-volto.jpg',
  // Ritratto: mettere il file in public/img/ e scrivere qui il percorso, es. '/img/lorenzo.jpg'
  // (verticale 4:5, almeno 1200×1500 px, sguardo rivolto verso sinistra, cioè verso il titolo)
  foto: '/img/lorenzo-studio.jpg', // ritratto 4:5 (960×1200) ricavato dalla foto in alta risoluzione
};

// Come si presenta: titoli da mettere in evidenza ovunque
export const identita = {
  nome: 'Dott. Lorenzo Baldassarri',
  ruolo: 'Psicologo esperto di performance',
  ruoloBreve: 'Psicologo · Esperto di performance',
  metodo: 'Psicologia del Potenziamento®',
  mindup: {
    nome: 'MindUP Enhancement Psychology®',
    sito: 'https://www.mindup.live/',
    // Logo: ricostruzione provvisoria in SVG. Sostituire i due file con quelli ufficiali appena arrivano.
    // chiaro = per sfondi chiari (scritta scura), scuro = per sfondi blu notte (scritta argento).
    logo: { chiaro: '/img/mindup-logo-chiaro.svg', scuro: '/img/mindup-logo-scuro.svg' },
  },
};

// Le cinque "porte": una per pubblico, una sola azione principale ciascuna.
export const porte = [
  {
    id: 'psicoterapia',
    href: '/psicoterapia',
    menu: 'Psicoterapia',
    porta: 'Voglio stare meglio',
    sotto: 'Psicoterapia',
    riga: 'Ansia e stress che pesano ogni giorno. Nello studio di Montecatini Terme o online.',
    cta: { label: 'Prenota il primo colloquio', href: '/contatti?per=psicoterapia' },
  },
  {
    id: 'atleti',
    href: '/psicologo-dello-sport',
    menu: 'Atleti e famiglie',
    porta: 'Faccio sport (o mio figlio)',
    sotto: 'Atleti e famiglie',
    riga: 'Concentrazione, paura di sbagliare, pressione della gara. Dal giovanile al professionismo.',
    cta: { label: 'Prenota il primo colloquio', href: '/contatti?per=atleti' },
  },
  {
    id: 'squadre',
    href: '/squadre-e-societa',
    menu: 'Squadre e società',
    porta: 'Alleno una squadra',
    sotto: 'Squadre e società',
    riga: 'Psicologo di società, formazione di staff, progetti per i settori giovanili.',
    cta: { label: 'Richiedi una proposta', href: '/contatti?per=squadre' },
  },
  {
    id: 'motorsport',
    href: '/motorsport',
    menu: 'Motorsport',
    porta: 'Corro in auto o in moto',
    sotto: 'Motorsport',
    riga: 'Dal kart alla Formula: il metodo è nato qui.',
    cta: { label: 'Prenota il primo colloquio', href: '/contatti?per=motorsport' },
  },
  {
    id: 'aziende',
    href: '/aziende-e-leader',
    menu: 'Aziende e leader',
    porta: "Guido un'azienda o un team",
    sotto: 'Aziende e leader',
    riga: 'Lucidità, energia e decisioni sotto pressione, con un metodo nato in pista.',
    cta: { label: 'Richiedi una proposta', href: '/contatti?per=aziende' },
  },
];

// I quattro servizi: ognuno ha la sua pagina. Solo l'antistress è pensato per attirare nuovi pazienti.
export const servizi = [
  {
    id: 'psicoterapia',
    href: '/psicoterapia',
    nome: 'Psicologia clinica e Psicoterapia Funzionale',
    breve: 'Psicoterapia Funzionale',
    domanda: 'Voglio stare meglio',
    riga: 'Ansia, momenti difficili, un malessere che dura. Un percorso su mente e corpo insieme.',
    icona: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
    piano: 'emozione',
  },
  {
    id: 'antistress',
    href: '/antistress',
    nome: 'Stress cronico e stanchezza cronica',
    breve: 'Antistress',
    domanda: 'Sono sempre stanco o in allarme',
    riga: 'Un trattamento breve e mirato, con misure prima e dopo. Non è una psicoterapia.',
    icona: 'M3 12h4l2-6 4 12 2-6h6',
    piano: 'fisiologia',
    evidenza: 'Percorso breve',
  },
  {
    id: 'sport',
    href: '/psicologo-dello-sport',
    nome: 'Psicologia dello Sport',
    breve: 'Psicologia dello Sport',
    domanda: 'Voglio dare il meglio',
    riga: 'Atleti, squadre, piloti e manager. Con la Psicologia del Potenziamento®, il metodo che ho creato.',
    icona: 'M12 3l2.4 5 5.6.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.6-.8z',
    piano: 'corpo',
  },
  {
    id: 'emdr',
    href: '/emdr',
    nome: 'EMDR',
    breve: 'EMDR',
    domanda: 'Un ricordo mi pesa ancora',
    riga: 'Un metodo strutturato per rielaborare esperienze difficili o traumatiche.',
    icona: 'M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    piano: 'pensiero',
  },
];

// Eljos: l'équipe di Psicologia Funzionale di cui Lorenzo fa parte
export const eljos = {
  nome: 'Eljos',
  sotto: 'Équipe di Psicologia Funzionale',
  // Logo ufficiale: mettere il file in public/logo/ e scrivere qui il percorso (es. '/logo/eljos.svg').
  // Finché è null il sito mostra il nome scritto in caratteri.
  logo: null,
  persone: [
    { nome: 'Dott. Lorenzo Baldassarri', ruolo: 'Psicologo-Psicoterapeuta Funzionale', nota: 'Co-fondatore di Eljos', sigla: 'LB', foto: '/img/lorenzo-volto.jpg' },
    { nome: 'Dr.ssa Erika Betti', ruolo: 'Équipe Eljos', nota: 'Co-autrice dell’articolo sulla Psicologia del Potenziamento®', sigla: 'EB', foto: null },
    { nome: 'Dr.ssa Elena Sgherri', ruolo: 'Équipe Eljos', nota: 'Co-autrice dell’articolo sulla Psicologia del Potenziamento®', sigla: 'ES', foto: null },
    { nome: 'Dr. Thomas Torre', ruolo: 'Psicologo, specializzando in Psicoterapia Funzionale', nota: 'Esperto di biofeedback. Lavora con Lorenzo nel trattamento antistress', sigla: 'TT', foto: null },
  ],
};

export const piani = [
  { id: 'pensiero', nome: 'Testa', piano: 'Cognitivo', esempio: 'Pensieri, concentrazione, decisioni.' },
  { id: 'emozione', nome: 'Emozioni', piano: 'Emotivo', esempio: 'Paura, rabbia, fiducia.' },
  { id: 'corpo', nome: 'Corpo', piano: 'Muscolare-posturale', esempio: 'Tensione, postura, scioltezza.' },
  { id: 'fisiologia', nome: 'Respiro', piano: 'Fisiologico', esempio: 'Fiato, battito, energia.' },
];

// Contenuti delle pagine-porta di performance
export const paginePorta = {
  'squadre-e-societa': {
    id: 'squadre',
    title: 'Psicologo per squadre e società sportive — Lorenzo Baldassarri',
    description: 'Psicologo di società, formazione di staff e allenatori, progetti educativi per i settori giovanili. Lorenzo Baldassarri, psicologo dello sport.',
    eyebrow: 'Società sportive e federazioni',
    h1: 'Una squadra pensa insieme.',
    lead: 'Psicologo di società, formazione di staff e allenatori, progetti per i settori giovanili.',
    alleniamo: [
      { piano: 'pensiero', titolo: 'Obiettivi condivisi', testo: 'Un linguaggio comune tra staff e atleti.' },
      { piano: 'emozione', titolo: 'Clima di gruppo', testo: 'Gestire tensioni, sconfitte e momenti difficili.' },
      { piano: 'corpo', titolo: 'Crescita completa', testo: 'La persona accanto al gesto tecnico e atletico.' },
      { piano: 'fisiologia', titolo: 'Carichi e recupero', testo: 'Leggere i segnali di stress prima che diventino problemi.' },
    ],
    formati: ['Psicologo di società', 'Formazione per allenatori e staff', 'Progetto educativo per settori giovanili'],
    prove: [
      { dato: 'F.I.R.', testo: "psicologi referenti dell'academy toscana della Federazione Italiana Rugby" },
      { dato: 'Giovanili', testo: 'responsabile educativo, con un progetto di inclusione presentato a Pistoia' },
      { dato: 'Oggi', testo: "nell'organigramma di società calcistiche dilettantistiche" },
    ],
    nota: 'Ogni progetto parte da un incontro con la dirigenza e da una valutazione del contesto.',
    tema: 'carta',
  },
  'aziende-e-leader': {
    id: 'aziende',
    title: 'Mental training per aziende e leader — Lorenzo Baldassarri',
    description: 'Lucidità, energia e decisioni sotto pressione per dirigenti, manager e imprenditori, con il Protocollo Funzionale Integrato.',
    eyebrow: 'Dirigenti, manager, imprenditori',
    h1: 'Decidere bene, sotto pressione.',
    lead: 'Il metodo nato nel motorsport, adattato a chi guida persone e decisioni.',
    alleniamo: [
      { piano: 'pensiero', titolo: 'Lucidità', testo: 'Decisioni chiare quando il tempo stringe.' },
      { piano: 'emozione', titolo: 'Tensioni', testo: 'Conflitti e incertezza, senza perdere la rotta.' },
      { piano: 'corpo', titolo: 'Energia', testo: 'Sostenere il ritmo nel lungo periodo.' },
      { piano: 'fisiologia', titolo: 'Recupero', testo: 'Misurare lo stress, non solo percepirlo.' },
    ],
    formati: ['Percorsi individuali', 'Workshop per team', 'Interventi e keynote'],
    prove: [
      { dato: 'KM2025', testo: 'relatore all\'Industry Day, Università di Siena' },
      { dato: 'Dal 2017', testo: 'docente all\'Università degli Studi di Parma' },
      { dato: 'MindUP', testo: 'co-fondatore di MindUP Enhancement Psychology®' },
    ],
    nota: 'Per le aziende i progetti si sviluppano con MindUP Enhancement Psychology®.',
    tema: 'carta',
  },
  motorsport: {
    id: 'motorsport',
    title: 'Psicologo per il motorsport e preparazione mentale dei piloti — Lorenzo Baldassarri',
    description: 'Preparazione mentale per piloti, famiglie e team, dal kart alla Formula. Il metodo di Lorenzo Baldassarri è nato in pista.',
    eyebrow: 'Piloti, team, academy',
    h1: 'Il metodo è nato in pista.',
    lead: 'Dal kart alla Formula: preparazione mentale per piloti, famiglie e team.',
    alleniamo: [
      { piano: 'pensiero', titolo: 'Qualifica', testo: 'Un giro, zero margine: attenzione al punto giusto.' },
      { piano: 'emozione', titolo: 'Paura e rabbia', testo: 'Dopo un contatto, tornare subito sul ritmo.' },
      { piano: 'corpo', titolo: 'Tensione al volante', testo: 'Mani e spalle sciolte, guida più precisa.' },
      { piano: 'fisiologia', titolo: 'Battito in gara', testo: 'Respiro e frequenza cardiaca sotto controllo.' },
    ],
    formati: ['Valutazione mentale del pilota', 'Percorso stagionale', 'Camp per academy e team'],
    prove: [
      { dato: '2013–16', testo: 'responsabile area mental in Formula Medicine: piloti di Formula 1 e DTM' },
      { dato: 'F4 · Regional', testo: 'camp di valutazione per piloti (MindUP)' },
      { dato: 'RPM', testo: 'MindUP è nella rete del motorsport italiano RPM Italia' },
    ],
    nota: 'I nomi dei piloti seguiti restano riservati, salvo loro esplicita autorizzazione.',
    tema: 'cruscotto',
  },
};

export const ctaPerPorta = {
  ...Object.fromEntries(porte.map((p) => [p.id, p.cta])),
  antistress: { label: 'Prenota la prima visita', href: '/contatti?per=antistress' },
  emdr: { label: 'Prenota il primo colloquio', href: '/contatti?per=emdr' },
};
