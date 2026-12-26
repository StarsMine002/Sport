// Bonhomme bâton animé. Une pose = « cou bassin main1 main2 pied1 pied2 [tête] », en x,y.
// Repère 100 × 100, sol à y = 94. De profil il regarde à droite ; 1 = côté proche, 2 = côté loin.
// Les coudes et genoux sont calculés (longueurs fixes), ou donnés après une barre : « x,y/cx,cy ».
import { EXOS } from './plan.js';

const BRAS = 13, JAMBE = 20;
const melange = (a, b, k) => a + (b - a) * k;
const entre = (p, q, k) => p.map((v, i) => melange(v, q[i], k));

function lirePose(texte) {
  const [n, b, m1, m2, p1, p2, t] = texte.split(' ').map(mot => {
    const [bout, pli] = mot.split('/').map(x => x.split(',').map(Number));
    return { bout, pli };
  });
  return { n: n.bout, b: b.bout, m1, m2, p1, p2, t: t?.bout };
}

// Articulation entre a et c, deux os de longueur l, pliée du côté « sens ».
function plier(a, c, l, sens) {
  const dx = c[0] - a[0], dy = c[1] - a[1], d = Math.hypot(dx, dy) || 0.01;
  const h = Math.sqrt(Math.max(0, l * l - (d * d) / 4));
  const bout = d > 2 * l ? [a[0] + (dx / d) * 2 * l, a[1] + (dy / d) * 2 * l] : c;
  return { pli: [(a[0] + bout[0]) / 2 + (sens * dy / d) * h, (a[1] + bout[1]) / 2 - (sens * dx / d) * h], bout };
}

function membre(a, A, B, k, l, sens, { arc, depuis }) {
  let bout = entre(A.bout, B.bout, k);
  if (arc) { // le bout tourne autour de l'épaule ou de la hanche au lieu d'aller tout droit
    const pol = (m, o) => [Math.atan2(m[1] - o[1], m[0] - o[0]), Math.hypot(m[0] - o[0], m[1] - o[1])];
    const [u, r] = pol(A.bout, depuis[0]), [v, s] = pol(B.bout, depuis[1]);
    const ecart = Math.atan2(Math.sin(v - u), Math.cos(v - u));
    const angle = u + ecart * k, rayon = melange(r, s, k);
    bout = [a[0] + rayon * Math.cos(angle), a[1] + rayon * Math.sin(angle)];
  }
  if (A.pli || B.pli) {
    const pli = (M, o) => M.pli ?? (sens ? plier(o, M.bout, l, sens).pli : entre(o, M.bout, 0.5));
    return { pli: entre(pli(A, depuis[0]), pli(B, depuis[1]), k), bout };
  }
  return sens ? plier(a, bout, l, sens) : { pli: entre(a, bout, 0.5), bout };
}

const filmDe = (e, niveau) => (niveau === 1 && e.film1) || e.film;

// Durées réelles : le cardio accélère avec le niveau, la force ralentit au niveau 3.
function facteur(e, niveau) {
  if (!niveau || e.fixe) return 1;
  return (e.cardio ? [1.4, 1, 0.75] : [1, 1, 1.5])[niveau - 1];
}

export function squelette(id, secondes = 0, niveau) {
  const e = EXOS[id], film = filmDe(e, niveau), f = facteur(e, niveau);
  // Chaque image : [pose, secondes pour y arriver, secondes de tenue]
  const total = film.reduce((s, i) => s + i[1] + i[2], 0) * f;
  let t = (secondes % total) / f, i = 0;
  while (i < film.length - 1 && t >= film[i][1] + film[i][2]) { t -= film[i][1] + film[i][2]; i++; }
  let k = film[i][1] ? Math.min(1, t / film[i][1]) : 1;
  if (!e.continu) k = k * k * (3 - 2 * k);
  const A = lirePose(film[(i + film.length - 1) % film.length][0]), B = lirePose(film[i][0]);

  const n = entre(A.n, B.n, k), b = entre(A.b, B.b, k);
  const epaule = (p, c) => (e.face ? [p[0] + c * 8, p[1] + 2] : p);
  const hanche = (p, c) => (e.face ? [p[0] + c * 4, p[1]] : p);
  const bras = (nom, c) => membre(epaule(n, c), A[nom], B[nom], k, BRAS, e.face ? c : -1,
    { arc: e.arc, depuis: [epaule(A.n, c), epaule(B.n, c)] });
  const jambe = (nom, c) => membre(hanche(b, c), A[nom], B[nom], k, JAMBE, e.face ? 0 : 1,
    { arc: e.arcJambes, depuis: [hanche(A.b, c), hanche(B.b, c)] });
  const haut = p => p.t ?? [p.n[0] + ((p.n[0] - p.b[0]) / 27) * 10, p.n[1] + ((p.n[1] - p.b[1]) / 27) * 10];
  return {
    n, b, tete: entre(haut(A), haut(B), k), face: e.face,
    e1: epaule(n, -1), e2: epaule(n, 1), h1: hanche(b, -1), h2: hanche(b, 1),
    m1: bras('m1', -1), m2: bras('m2', 1), p1: jambe('p1', -1), p2: jambe('p2', 1),
  };
}

function pied(e, { pli, bout }, cote, secondes) {
  if (e.face) return [bout[0] + cote * 5, bout[1]];
  const d = Math.hypot(bout[0] - pli[0], bout[1] - pli[1]) || 1;
  const x = (bout[0] - pli[0]) / d, y = (bout[1] - pli[1]) / d;
  if (e.pointe) return [bout[0] + x * 5, Math.min(94, bout[1] + y * 5)];
  if (e.cheville && cote < 0) {
    const a = -1.3 + 0.6 * Math.sin(secondes * 2.5);
    return [bout[0] + 7 * Math.cos(a), bout[1] + 7 * Math.sin(a)];
  }
  if (bout[1] >= 92) return [bout[0] + 6, bout[1]];
  return [bout[0] + y * 6, Math.min(94, bout[1] - x * 6)];
}

function corps(id, secondes, niveau) {
  const e = EXOS[id], s = squelette(id, secondes, niveau);
  const l = (...pts) => `<polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}"/>`;
  const bras = (o, m) => l(o, m.pli, m.bout);
  const jambe = (o, p, c) => l(o, p.pli, p.bout, pied(e, p, c, secondes));
  const loin = bras(s.e2, s.m2) + jambe(s.h2, s.p2, 1);
  return (e.face ? loin + l(s.e1, s.e2) + l(s.h1, s.h2) : `<g class="loin">${loin}</g>`)
    + l(s.n, s.b) + jambe(s.h1, s.p1, -1)
    + `<circle cx="${s.tete[0].toFixed(1)}" cy="${s.tete[1].toFixed(1)}" r="7"/>` + bras(s.e1, s.m1);
}

const DECORS = {
  assis: '<path d="M2 74H42V82H2M2 82V94M38 82V94M42 82H2"/>',            // assis au bord du lit
  cadre: '<path d="M70 78H98M70 78V86H98M74 86V94M80 78V72H98"/>',         // mains sur le cadre
  meuble: '<path d="M70 94V54H96V94M70 67H96M70 80H96"/>',
  meubleG: '<path d="M26 94V54H2V94M26 67H2M26 80H2"/>',
};

export function dessin(id, niveau, secondes = 0) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g class="decor"><path d="M2 96H98"/>${DECORS[EXOS[id].decor] ?? ''}</g>`
    + `<g class="corps">${corps(id, secondes, niveau)}</g></svg>`;
}

// Anime le dessin de « boite » tant qu'il est à l'écran. figer() vrai = le mouvement s'arrête.
export function animer(boite, id, niveau, figer = () => false) {
  boite.innerHTML = dessin(id, niveau);
  const g = boite.querySelector('.corps');
  let avant, temps = 0;
  requestAnimationFrame(function image(t) {
    if (!g.isConnected) return;
    if (avant !== undefined && !figer()) {
      temps += Math.min(0.1, (t - avant) / 1000);
      g.innerHTML = corps(id, temps, niveau);
    }
    avant = t;
    requestAnimationFrame(image);
  });
}
