// Interazioni della Home: scena 3D, respiro guidato, quadro delle quattro parti, palazzo e recensioni.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { piani } from '../data/sito.js';

gsap.registerPlugin(ScrollTrigger);
const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const segnali = { pressione: 0, respiro: 0, cruscotto: 0.1 };
window.__segnali = segnali;

/* ======================================================================
   1 · SEGNALE DI PRESSIONE (velocità del cursore, del dito o dello scroll)
   ====================================================================== */
let spinta = 0;
let ultimo = null;
function misura(x, y, t) {
  if (ultimo) {
    const dt = Math.max(t - ultimo.t, 1);
    const v = Math.hypot(x - ultimo.x, y - ultimo.y) / dt; // px/ms
    spinta = Math.max(spinta, clamp(v / 2.4));
  }
  ultimo = { x, y, t };
}
window.addEventListener('pointermove', (e) => misura(e.clientX, e.clientY, e.timeStamp), { passive: true });


/* ======================================================================
   2 · LA PRESSIONE DECADE: fermarsi riporta la calma (muove la scena 3D)
   ====================================================================== */
let prec = performance.now();
function tick(ora) {
  const dt = Math.min((ora - prec) / 1000, 0.05);
  prec = ora;
  spinta *= Math.pow(0.04, dt);
  const target = segnali.respiro > 0 ? 0 : spinta;
  segnali.pressione += (target - segnali.pressione) * (1 - Math.pow(0.002, dt));
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* ======================================================================
   3 · SCENA 3D (caricata dopo il primo disegno, solo se c'è WebGL)
   ====================================================================== */
const tela = document.querySelector('.tela-3d');
if (tela) {
  const avvia = () => import('./scena3d.js').then(({ avviaScena }) => avviaScena(tela, segnali)).catch(() => {});
  if ('requestIdleCallback' in window) requestIdleCallback(avvia, { timeout: 1200 });
  else setTimeout(avvia, 400);
}

/* ======================================================================
   6 · RESPIRA CON ME (3 cicli: inspira 4 s, espira 6 s)
   ====================================================================== */
const btnStart = document.querySelector('[data-respiro-start]');
const btnStop = document.querySelector('[data-respiro-stop]');
const faseEl = document.querySelector('.respiro-fase');
const contoEl = document.querySelector('[data-respiro-conto]');
const progresso = document.querySelector('.anello-progresso');
const fineEl = document.querySelector('.respiro-fine');
const INS = 4, ESP = 6, CICLI = 3, TOT = (INS + ESP) * CICLI;
let respiroRaf = 0;
let inizio = 0;
const morbido = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));

function fermaRespiro(completato) {
  cancelAnimationFrame(respiroRaf);
  respiroRaf = 0;
  btnStop.hidden = true;
  btnStart.hidden = false;
  btnStart.firstChild.textContent = completato ? 'Ancora ' : 'Inizia ';
  gsap.to(segnali, { respiro: 0, duration: 1.2, ease: 'sine.inOut' });
  progresso.style.strokeDashoffset = '1';
  if (completato) {
    faseEl.textContent = 'Fatto.';
    contoEl.textContent = '00';
    fineEl.hidden = false;
    if (!ridotto) gsap.fromTo(fineEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' });
  } else {
    faseEl.textContent = 'Pronto?';
    contoEl.textContent = '30';
  }
}
function passoRespiro(ora) {
  const t = (ora - inizio) / 1000;
  if (t >= TOT) return fermaRespiro(true);
  const nelCiclo = t % (INS + ESP);
  const inspira = nelCiclo < INS;
  const v = inspira ? morbido(nelCiclo / INS) : 1 - morbido((nelCiclo - INS) / ESP);
  segnali.respiro = v;
  const testo = inspira ? 'Inspira' : 'Espira';
  if (faseEl.textContent !== testo) faseEl.textContent = testo;
  contoEl.textContent = String(Math.ceil(TOT - t)).padStart(2, '0');
  progresso.style.strokeDashoffset = String(1 - t / TOT);
  respiroRaf = requestAnimationFrame(passoRespiro);
}
btnStart?.addEventListener('click', () => {
  fineEl.hidden = true;
  btnStart.hidden = true;
  btnStop.hidden = false;
  btnStop.focus();
  inizio = performance.now();
  respiroRaf = requestAnimationFrame(passoRespiro);
});
btnStop?.addEventListener('click', () => { fermaRespiro(false); btnStart.focus(); });

/* ======================================================================
   IL QUADRO: tocchi una parte, va in tilt, e si vede cosa fanno le altre.
   Poi si confronta "Oggi" con "Dopo il percorso".
   ====================================================================== */
const quadro = document.querySelector('[data-tilt]');
if (quadro) {
  const parti = [...quadro.querySelectorAll('[data-parte]')];
  const bottoni = [...quadro.querySelectorAll('[data-allenato]')];
  const esito = quadro.querySelector('[data-esito]');
  const passi = [...quadro.querySelectorAll('.tilt-passo')];
  const ids = parti.map((el) => el.dataset.parte);
  // parole per lo stato di ogni parte: in equilibrio / quando si sposta
  const LETTURE = {
    pensiero: ['Lucida', 'Agitata'],
    emozione: ['Serene', 'In ansia'],
    corpo: ['Sciolto', 'Rigido'],
    fisiologia: ['Regolare', 'Affannato'],
  };
  // pezzi di frase: soggetto, "va in tilt e si porta dietro", cosa fa dopo il percorso
  const FRASI = {
    pensiero: ['la testa', 'va in tilt e si porta dietro', 'la testa può agitarsi'],
    emozione: ['le emozioni', 'vanno in tilt e si portano dietro', 'le emozioni possono salire'],
    corpo: ['il corpo', 'va in tilt e si porta dietro', 'il corpo può irrigidirsi'],
    fisiologia: ['il respiro', 'va in tilt e si porta dietro', 'il respiro può accorciarsi'],
  };
  const nomeBreve = { pensiero: 'testa', emozione: 'emozioni', corpo: 'corpo', fisiologia: 'respiro' };
  const elenco = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}` : a[0]);
  // sfumatura continua: azzurro in equilibrio, poi verde, giallo, arancione, rosso
  const SCALA = [[0, 178], [0.12, 140], [0.3, 58], [0.5, 30], [0.72, 0]];
  const colore = (d) => {
    let h = 0;
    for (let k = 1; k < SCALA.length; k++) {
      const [d0, h0] = SCALA[k - 1];
      const [d1, h1] = SCALA[k];
      if (d <= d1) { h = h0 + (h1 - h0) * ((d - d0) / (d1 - d0)); break; }
    }
    return `hsl(${Math.max(0, h).toFixed(0)} 90% 58%)`;
  };
  let inTilt = null;
  let allenato = false;
  let confrontato = false;
  const attese = [];

  // quanto è fuori equilibrio una parte (0 = in equilibrio, 1 = in fondo al rosso)
  const distanza = (id) => {
    if (!inTilt) return 0;
    if (id === inTilt) return allenato ? 0.36 : 0.9;
    return allenato ? 0.05 : 0.52;
  };
  function mostra(el) {
    const id = el.dataset.parte;
    const d = distanza(id);
    el.style.setProperty('--stato', colore(d));
    el.style.setProperty('--bagliore', d.toFixed(2));
    el.querySelector('.lancetta').style.transform = `rotate(${(-58 + d * 132).toFixed(1)}deg)`;
    el.querySelector('[data-val]').textContent = LETTURE[id][d < 0.18 ? 0 : 1];
  }
  function aggiorna(aCascata) {
    attese.splice(0).forEach(clearTimeout);
    parti.forEach((el) => {
      const mio = el.dataset.parte === inTilt;
      el.setAttribute('aria-pressed', String(mio));
      // prima si muove la parte toccata, un attimo dopo le altre: si vede chi trascina chi
      if (aCascata && !mio && !ridotto) attese.push(setTimeout(() => mostra(el), 420));
      else mostra(el);
    });
    bottoni.forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.allenato === 'si') === allenato)));
    segnali.cruscotto = clamp(ids.reduce((a, id) => a + distanza(id), 0) / 4);
    quadro.classList.toggle('ha-tilt', !!inTilt);
    quadro.classList.toggle('allenato', allenato);
    quadro.classList.toggle('invita', !!inTilt && !confrontato);
    passi[0]?.classList.toggle('fatto', !!inTilt);
    passi[1]?.classList.toggle('fatto', confrontato);
    const altri = elenco(ids.filter((x) => x !== inTilt).map((x) => nomeBreve[x]));
    let testo;
    if (!inTilt) testo = allenato ? 'Ora tocca una parte: guarda quanto reggono le altre.' : 'Tutto in equilibrio: le quattro parti lavorano insieme.';
    else if (allenato) testo = `Con il percorso alleniamo proprio questo: ${FRASI[inTilt][2]}, ma ${altri} reggono.`;
    else testo = `Oggi ${FRASI[inTilt][0]} ${FRASI[inTilt][1]} ${altri}.`;
    esito.textContent = testo;
  }
  parti.forEach((el) => el.addEventListener('click', () => {
    quadro.classList.add('toccato');
    inTilt = inTilt === el.dataset.parte ? null : el.dataset.parte;
    aggiorna(true);
  }));
  bottoni.forEach((b) => b.addEventListener('click', () => {
    allenato = b.dataset.allenato === 'si';
    if (allenato && inTilt) confrontato = true;
    aggiorna(false);
  }));
  quadro.querySelector('[data-equilibrio]')?.addEventListener('click', () => { inTilt = null; aggiorna(false); });
  aggiorna(false);
}

/* ======================================================================
   PERCHÉ LA PSICOLOGIA FUNZIONALE: il grattacielo
   Scorrendo: i piani salgono su una base sottile e oscillano;
   poi arrivano le fondamenta sui quattro piani e la torre si ferma.
   ====================================================================== */
const torreBox = document.querySelector('.torre-box');
if (torreBox) {
  const torre = torreBox.querySelector('.torre');
  const pianiTorre = [...torreBox.querySelectorAll('[data-piano]')];
  const fondi = [...torreBox.querySelectorAll('[data-fondo]')];
  const fase = torreBox.querySelector('[data-fase]');
  let prog = ridotto ? 1 : 0;
  let ampiezza = 0;
  let testo = '';
  function disegnaTorre(p) {
    const costruiti = clamp(0.25 + p / 0.5) * pianiTorre.length;
    pianiTorre.forEach((el, k) => el.classList.toggle('su', k < costruiti));
    const fondamenta = clamp((p - 0.5) / 0.25);
    fondi.forEach((el, k) => el.classList.toggle('su', fondamenta > k / fondi.length + 0.01));
    ampiezza = (costruiti / pianiTorre.length) * 4.5 * (1 - fondamenta);
    torreBox.classList.toggle('instabile', ampiezza > 2.2);
    torreBox.classList.toggle('stabile', fondamenta >= 0.99);
    torreBox.classList.toggle('con-piani', costruiti >= 1);
    torreBox.classList.toggle('con-fondamenta', fondamenta > 0);
    const nuovo = fondamenta >= 0.99 ? 'Con le fondamenta su tutte e 4 le parti di te, il palazzo resta in piedi.'
      : fondamenta > 0 ? 'Arrivano le fondamenta: testa, emozioni, corpo, respiro…'
      : costruiti >= 3 ? 'Su una base stretta, più sale e più traballa.'
      : 'Questo palazzo sono i tuoi obiettivi. Scorri e guarda.';
    if (nuovo !== testo) { testo = nuovo; fase.textContent = nuovo; }
  }
  disegnaTorre(prog);
  // PC: la frase più vicina al centro dello schermo è quella attiva e guida la costruzione
  // telefono: palazzo e scheda restano fermi; lo scorrimento sceglie la scheda (una ogni quarto di sezione)
  const passi = [...document.querySelectorAll('.passo')];
  const telefono = window.matchMedia('(max-width: 860px)');
  const attiva = (k) => passi.forEach((el, j) => el.classList.toggle('attivo', j === k));
  const segnaPasso = () => {
    if (telefono.matches) return;
    const centro = window.innerHeight * 0.5;
    let migliore = 0, dist = Infinity;
    passi.forEach((el, j) => { const r = el.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - centro); if (d < dist) { dist = d; migliore = j; } });
    attiva(migliore);
  };
  attiva(0);
  segnaPasso();
  window.addEventListener('scroll', segnaPasso, { passive: true });
  if (ridotto && !telefono.matches) passi.forEach((el) => el.classList.add('attivo'));
  const mmTorre = gsap.matchMedia();
  mmTorre.add('(max-width: 860px)', () => {
    const st = ScrollTrigger.create({
      trigger: '.storia', start: 'top 74px', end: 'bottom bottom',
      onUpdate: (x) => { attiva(Math.min(passi.length - 1, Math.floor(x.progress * passi.length))); prog = ridotto ? 1 : x.progress; disegnaTorre(prog); },
    });
    return () => st.kill();
  });
  if (!ridotto) {
    mmTorre.add('(min-width: 861px)', () => {
      const st = ScrollTrigger.create({
        trigger: '.passi', start: 'top 60%', end: 'bottom 75%', scrub: 0.5,
        onUpdate: (x) => { prog = x.progress; disegnaTorre(prog); },
      });
      return () => st.kill();
    });
    const oscilla = (t) => {
      const angolo = ampiezza * Math.sin(t / 1000 * 2.4) + ampiezza * 0.25 * Math.sin(t / 1000 * 5.3);
      torre.style.transform = `rotate(${angolo.toFixed(2)}deg)`;
      requestAnimationFrame(oscilla);
    };
    requestAnimationFrame(oscilla);
  }
}

/* ======================================================================
   RECENSIONI — nastro infinito: scorre da solo, si ferma col bottone,
   passandoci sopra o trascinandolo; "Leggi tutta" apre la recensione intera
   ====================================================================== */
const binarioRec = document.querySelector('[data-rec-binario]');
const nastroRec = document.querySelector('[data-rec-nastro]');
if (binarioRec && nastroRec) {
  const bottonePlay = document.querySelector('[data-rec-play]');
  const testoPlay = document.querySelector('[data-rec-play-testo]');
  const dialogo = document.querySelector('[data-rec-dialog]');
  const corpoDialogo = document.querySelector('[data-rec-dialog-corpo]');
  const VEL = 38; // px al secondo
  let x = 0;
  let periodo = 1;
  let passo = 400;
  let inCorsa = !ridotto;
  let sopra = false;
  let visibile = false;
  let tween = null;

  const misura = () => {
    const schede = nastroRec.children;
    const n = schede.length / 2;
    periodo = schede[n].offsetLeft - schede[0].offsetLeft;
    passo = schede[1].offsetLeft - schede[0].offsetLeft;
  };
  const avvolgi = () => {
    while (x <= -periodo) x += periodo;
    while (x > 0) x -= periodo;
  };
  const disegna = () => { avvolgi(); nastroRec.style.transform = `translate3d(${x}px,0,0)`; };
  const aggiornaPlay = () => {
    bottonePlay.classList.toggle('ferma', !inCorsa);
    testoPlay.textContent = inCorsa ? 'Ferma' : 'Fai scorrere';
    bottonePlay.setAttribute('aria-label', inCorsa ? 'Ferma lo scorrimento' : 'Fai scorrere le recensioni');
  };
  misura();
  window.addEventListener('resize', () => { misura(); disegna(); });
  aggiornaPlay();

  let prima = performance.now();
  const giro = (ora) => {
    const dt = Math.min(0.05, (ora - prima) / 1000);
    prima = ora;
    if (inCorsa && !sopra && !trascino && !tween && visibile && !dialogo.open) { x -= VEL * dt; disegna(); }
    requestAnimationFrame(giro);
  };
  requestAnimationFrame(giro);
  new IntersectionObserver(([v]) => { visibile = v.isIntersecting; }).observe(binarioRec);

  bottonePlay.addEventListener('click', () => { inCorsa = !inCorsa; aggiornaPlay(); });
  const sposta = (verso) => {
    inCorsa = false; aggiornaPlay();
    tween?.kill();
    // si ferma sempre a filo di una scheda
    const arrivo = Math.round((x - verso * passo) / passo) * passo;
    const stato = { x };
    tween = gsap.to(stato, { x: arrivo, duration: ridotto ? 0 : 0.6, ease: 'power3.out', onUpdate: () => { x = stato.x; disegna(); }, onComplete: () => { tween = null; } });
  };
  document.querySelector('[data-rec-prec]')?.addEventListener('click', () => sposta(-1));
  document.querySelector('[data-rec-succ]')?.addEventListener('click', () => sposta(1));

  // col mouse: passandoci sopra si ferma
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    binarioRec.addEventListener('mouseenter', () => { sopra = true; });
    binarioRec.addEventListener('mouseleave', () => { sopra = false; });
  }
  binarioRec.addEventListener('focusin', () => { sopra = true; });
  binarioRec.addEventListener('focusout', () => { sopra = false; });

  // trascinamento con dito o mouse
  let trascino = false;
  let inizio = null;
  let appenaTrascinato = false;
  binarioRec.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    tween?.kill(); tween = null;
    inizio = { px: e.clientX, py: e.clientY, x, id: e.pointerId };
  });
  binarioRec.addEventListener('pointermove', (e) => {
    if (!inizio || e.pointerId !== inizio.id) return;
    const dx = e.clientX - inizio.px;
    if (!trascino) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - inizio.py)) return;
      trascino = true;
      binarioRec.classList.add('trascina');
      binarioRec.setPointerCapture(e.pointerId);
    }
    x = inizio.x + dx;
    disegna();
  });
  const fineTrascino = () => {
    if (trascino) { appenaTrascinato = true; setTimeout(() => { appenaTrascinato = false; }, 0); }
    trascino = false; inizio = null;
    binarioRec.classList.remove('trascina');
  };
  binarioRec.addEventListener('pointerup', fineTrascino);
  binarioRec.addEventListener('pointercancel', fineTrascino);
  binarioRec.addEventListener('click', (e) => { if (appenaTrascinato) { e.preventDefault(); e.stopPropagation(); } }, true);

  // "Leggi tutta": la recensione intera in una finestra
  nastroRec.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rec-apri]');
    if (!b) return;
    const li = b.closest('.recensione');
    const scheda = li.querySelector('.rec-scheda').cloneNode(true);
    scheda.querySelector('[data-rec-apri]')?.remove();
    scheda.querySelector('.rec-nome').id = 'rec-dialog-nome';
    corpoDialogo.className = `rec-dialog-corpo ${[...li.classList].find((c) => c.startsWith('p-')) || ''}`;
    corpoDialogo.replaceChildren(...scheda.childNodes);
    window.__lenis?.stop();
    dialogo.showModal();
  });
  dialogo.addEventListener('close', () => { window.__lenis?.start(); });
  dialogo.addEventListener('click', (e) => { if (e.target === dialogo) dialogo.close(); });
  document.querySelector('[data-rec-chiudi]')?.addEventListener('click', () => dialogo.close());
}
