// Le icone del sito, disegnate su misura. Una sola regola: linea sottile e un punto pieno.
// Il punto è lo stesso della sfera di particelle, del cerchio del metodo e del respiro:
// è la persona, o la cosa che conta, dentro il disegno. Griglia 24×24, tratto 1.6.
// Gli elementi con class="pt" sono il punto pieno (colore: --ico-punto, altrimenti quello del testo).
export const icone = {
  // ---- I quattro servizi (riprendono le illustrazioni in apertura delle loro pagine)
  psicoterapia: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/><circle class="pt" cx="12" cy="12" r="1.7"/>',
  antistress: '<path d="M2 12l2.3-6.5 3 13 2.9-10.5 2.3 6.5c1.2-2 2.9-2.5 5.6-2.5"/><circle class="pt" cx="20.3" cy="12" r="1.7"/>',
  sport: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.6"/><path d="M12 1.8V5M12 19v3.2M1.8 12H5M19 12h3.2"/><circle class="pt" cx="12" cy="12" r="1.5"/>',
  emdr: '<path d="M3 6.5v11M21 6.5v11M3 12h3M11 12h2.5M18 12h3"/><circle class="pt" cx="8.5" cy="12" r="2.2"/><circle cx="15.7" cy="12" r="2.2"/>',

  // ---- I quattro piani della persona
  testa: '<circle cx="12" cy="12" r="8.5"/><path d="M8.3 12a3.7 3.7 0 1 1 3.7 3.7"/><circle class="pt" cx="12" cy="12" r="1.5"/>',
  emozioni: '<circle cx="12" cy="12" r="8.5"/><path d="M9.4 12.6c1.1-2.6 2.9-2.6 4 0s2.3 2.3 3.2.2"/><circle class="pt" cx="7.4" cy="12" r="1.5"/>',
  corpo: '<path d="M5 20.5v-2.2a7 7 0 0 1 14 0v2.2"/><circle class="pt" cx="12" cy="6.3" r="2.6"/>',
  respiro: '<circle cx="12" cy="12" r="4.6"/><path d="M12 3a9 9 0 0 1 9 9M12 21a9 9 0 0 1-9-9"/><circle class="pt" cx="12" cy="12" r="1.5"/>',

  // ---- Il metodo e le sue ragioni
  metodo: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v5.6M12 14.9v5.6M3.5 12h5.6M14.9 12h5.6"/><circle class="pt" cx="12" cy="12" r="1.6"/>',
  misura: '<path d="M3.2 16.5a8.8 8.8 0 0 1 17.6 0M12 16.5l4.2-6M3.2 20h17.6"/><circle class="pt" cx="12" cy="16.5" r="1.7"/>',
  scuola: '<path d="M12 8.2C10 6.7 7.4 6.2 3.5 6.2v12c3.9 0 6.5.5 8.5 2 2-1.5 4.6-2 8.5-2v-12c-3.9 0-6.5.5-8.5 2zM12 8.2v12"/><circle class="pt" cx="12" cy="3.4" r="1.5"/>',

  // ---- La storia di Lorenzo
  calcio: '<circle cx="12" cy="12" r="8.8"/><path d="M12 8.6l3.2 2.3-1.2 3.8h-4l-1.2-3.8zM12 8.6V3.3M15.2 10.9l5-1.6M14 14.7l3.1 4.3M10 14.7l-3.1 4.3M8.8 10.9l-5-1.6"/><circle class="pt" cx="12" cy="12" r="1.3"/>',
  pista: '<path d="M4.7 16.8C2.9 13.8 4.7 10 8 10h2.8c2.4 0 2-4.5 5.2-4.5 3 0 4.6 3 3.6 6.2-1 3.3-3.4 6.8-7.6 6.8H8.2c-1.6 0-2.7-.500-3.5-1.7z"/><circle class="pt" cx="8.2" cy="18.5" r="1.8"/>',
  docente: '<path d="M2.5 9.3L12 4.8l9.5 4.5L12 13.8zM6.4 11.4v4.3c1.6 1.6 3.4 2.3 5.6 2.3s4-.700 5.6-2.3v-4.3M21.5 9.3v5.2"/><circle class="pt" cx="21.5" cy="16.4" r="1.5"/>',

  // ---- Rassicurazioni e contatti
  luogo: '<path d="M12 21.5s-6.8-5.8-6.8-11.3a6.8 6.8 0 0 1 13.6 0c0 5.5-6.8 11.3-6.8 11.3z"/><circle class="pt" cx="12" cy="10.2" r="2"/>',
  tempo: '<circle cx="12" cy="12" r="8.8"/><path d="M12 12V6.8M12 12l3.6 2.3"/><circle class="pt" cx="12" cy="12" r="1.5"/>',
  segreto: '<rect x="5" y="10.5" width="14" height="10.5" rx="2.8"/><path d="M8.3 10.5V8a3.7 3.7 0 0 1 7.4 0v2.5"/><circle class="pt" cx="12" cy="15.7" r="1.7"/>',
  whatsapp: '<path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.6-1.2A8.8 8.8 0 1 0 12 3.2z"/><circle class="pt" cx="8.4" cy="12" r="1.15"/><circle class="pt" cx="12" cy="12" r="1.15"/><circle class="pt" cx="15.6" cy="12" r="1.15"/>',
  email: '<rect x="3" y="5.5" width="18" height="13.5" rx="2.8"/><path d="M3.8 7.6l6.9 4.7M20.2 7.6l-6.9 4.7"/><circle class="pt" cx="12" cy="13" r="1.6"/>',
  modulo: '<rect x="4.5" y="3" width="15" height="18" rx="2.8"/><path d="M11.5 8h4.5M11.5 12h4.5M8 16h8"/><circle class="pt" cx="8.2" cy="8" r="1.3"/><circle class="pt" cx="8.2" cy="12" r="1.3"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="16" rx="2.8"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle class="pt" cx="15.5" cy="15.5" r="1.7"/>',
  invia: '<path d="M20.8 3.2L3.2 10.4l6.6 3.8 3.8 6.6zM9.8 14.2l4.7-4.7"/>',
  chat: '<path d="M4 5.5h16v11H10l-4.5 3.7V16.5H4z"/><circle class="pt" cx="8.7" cy="11" r="1.15"/><circle class="pt" cx="12" cy="11" r="1.15"/><circle class="pt" cx="15.3" cy="11" r="1.15"/>',

  // ---- Segni di interfaccia
  freccia: '<path d="M8.5 12H20M15 7l5 5-5 5"/><circle class="pt" cx="4.3" cy="12" r="1.7"/>',
  giu: '<path d="M6 9.5l6 6 6-6"/>',
  chiudi: '<path d="M6 6l12 12M18 6L6 18"/>',
  spunta: '<path d="M5 12.8l4.4 4.4L19 7.2"/>',
  pausa: '<path d="M9 6v12M15 6v12"/>',
  play: '<path d="M8.5 5.8l10 6.2-10 6.2z"/>',
  // bollino pieno con la spunta: recensione verificata
  verificata: '<circle class="pt" cx="12" cy="12" r="10.6"/><path d="M7.4 12.4l3.1 3.1 6.1-6.3"/>',
  // la mano del tutorial: un dito che tocca, con il punto sotto il polpastrello
  mano: '<path d="M9.6 14.2V6.3a1.7 1.7 0 0 1 3.4 0v5l4.2.9a2.5 2.5 0 0 1 2 2.7l-.4 3.3a3.7 3.7 0 0 1-3.7 3.3h-2.7a3.7 3.7 0 0 1-3-1.6l-3.3-4.7a1.6 1.6 0 0 1 2.4-2.1z"/><circle class="pt" cx="11.3" cy="2.3" r="1.3"/>',
};

// Per gli script che costruiscono pezzi di pagina (la chat): restituisce l'SVG come testo.
export const svgIcona = (nome, classe = '') => `<svg class="ico ${classe}" viewBox="0 0 24 24" aria-hidden="true">${icone[nome]}</svg>`;
