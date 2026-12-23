// Programme : exercices, dessins, paliers. Aucune donnée personnelle ici.

// Une pose = tête, cou, bassin, puis bras 1 (coude, main), bras 2, jambe 1 (genou, pied), jambe 2.
// Repère 100 × 100, sol à y = 94, de profil le bonhomme regarde à droite.
const DEBOUT = '50,18 50,28 50,55 47,42 46,55 53,42 54,55 47,74 45,94 53,74 55,94';
const ASSIS = '40,30 40,40 42,66 43,53 54,60 45,53 56,60 62,66 63,94 66,68 68,94';

export const EXOS = {
  // Échauffement
  marche: { nom: 'Marche sur place, lente', aide: 'Soulève un pied puis l’autre, sans taper le sol. Balance les bras.',
    poses: ['50,18 50,28 50,55 58,40 66,46 43,41 38,52 50,75 49,94 60,68 57,86', '50,18 50,28 50,55 43,41 38,52 58,40 66,46 60,68 57,86 50,75 49,94'] },
  epaules: { nom: 'Ronds d’épaules', aide: 'Fais de grands ronds lents avec les épaules, vers l’arrière.',
    poses: [DEBOUT, '50,18 50,28 50,55 38,36 36,48 62,36 64,48 47,74 45,94 53,74 55,94'] },
  buste: { nom: 'Rotation du buste', aide: 'Mains devant la poitrine, tourne doucement à gauche puis à droite.',
    poses: ['50,18 50,28 50,55 36,40 50,38 64,40 52,38 45,74 40,94 55,74 60,94', '54,18 52,28 50,55 66,38 70,32 60,42 68,34 45,74 40,94 55,74 60,94'] },
  chevilles: { nom: 'Chevilles, assis', siege: true, aide: 'Assis, une jambe tendue : dessine des ronds avec le pied. Change à mi-temps.',
    poses: ['40,30 40,40 42,66 43,53 54,60 45,53 56,60 62,66 63,94 66,66 88,70', '40,30 40,40 42,66 43,53 54,60 45,53 56,60 62,66 63,94 66,66 86,60'] },

  // Force
  chaise: { nom: 'Assis-debout sur la chaise', siege: true, jambes: true, aide: 'Assieds-toi lentement, puis relève-toi en poussant dans les talons. Chaise contre le mur.',
    poses: ['54,30 52,40 42,66 60,46 70,46 60,48 70,48 62,66 63,94 66,68 68,94', '56,16 55,26 52,54 66,34 78,36 66,36 78,38 56,74 57,94 60,74 62,94'] },
  pompesMur: { nom: 'Pompes contre le mur', mur: true, aide: 'Mains au mur à hauteur d’épaules, corps droit. Approche la poitrine, puis repousse.',
    poses: ['54,20 52,29 40,56 65,32 82,30 65,35 82,33 32,74 24,94 34,74 27,94', '68,24 65,33 48,58 62,47 82,32 62,50 82,35 36,75 24,94 38,75 27,94'] },
  anges: { nom: 'Bras contre le mur', aide: 'Dos au mur. Monte les bras en les gardant proches du mur, puis redescends.', face: true,
    poses: ['50,18 50,28 50,56 32,36 30,20 68,36 70,20 45,75 42,94 55,75 58,94', '50,18 50,28 50,56 36,18 44,4 64,18 56,4 45,75 42,94 55,75 58,94'] },
  jambeArriere: { nom: 'Jambe vers l’arrière', siege: true, jambes: true, aide: 'Tiens la chaise. Pousse une jambe vers l’arrière, serre la fesse. Change à mi-temps.',
    poses: ['54,20 53,30 48,56 60,44 68,62 62,44 70,62 49,75 50,94 51,75 53,94', '60,24 57,33 46,56 62,47 68,62 64,47 70,62 48,75 50,94 30,66 14,74'] },
  jambeCote: { nom: 'Jambe sur le côté', face: true, jambes: true, aide: 'Une main sur la chaise ou le mur. Écarte la jambe sur le côté, sans pencher. Change à mi-temps.',
    poses: [DEBOUT, '48,18 48,28 50,55 36,38 28,48 62,38 66,50 47,74 45,94 64,70 78,86'] },
  brasCotes: { nom: 'Bras sur les côtés', face: true, aide: 'Bras tendus, monte-les jusqu’aux épaules, redescends lentement.',
    poses: [DEBOUT, '50,18 50,28 50,55 36,30 20,30 64,30 80,30 45,75 43,94 55,75 57,94'] },
  genouCoude: { nom: 'Genou vers coude, debout', jambes: true, aide: 'Mains près de la tête. Monte un genou vers le coude opposé, doucement. Alterne.',
    poses: ['50,18 50,28 50,55 36,32 46,18 64,32 54,18 47,74 45,94 53,74 55,94', '54,22 52,31 50,55 40,40 50,22 64,46 56,24 50,75 50,94 68,52 62,72'] },
  murAssis: { nom: 'La chaise au mur', mur: 'g', min: 3, jambes: true, aide: 'Dos au mur, glisse un peu vers le bas et tiens. Pas trop bas. Remonte si ça fait mal.',
    poses: ['18,28 18,38 20,66 30,50 40,62 32,50 42,62 46,66 46,94 50,68 52,94'] },
  pont: { nom: 'Pont : lever le bassin', min: 3, jambes: true, aide: 'Sur le dos, pieds à plat. Monte le bassin, serre les fesses, redescends.',
    poses: ['12,86 22,88 48,90 34,92 46,92 34,92 46,92 64,70 72,92 66,70 76,92', '12,86 22,87 48,70 32,92 44,92 32,92 44,92 68,68 72,92 70,68 76,92'] },
  oiseau: { nom: 'Bras et jambe opposés', min: 3, jambes: true, aide: 'À quatre pattes (coussin sous les genoux). Tends un bras et la jambe opposée. Alterne.',
    poses: ['76,56 68,62 40,64 68,78 68,92 72,78 72,92 36,90 18,90 40,90 22,90', '78,52 68,60 40,64 68,78 68,92 82,56 94,52 36,90 18,90 24,62 6,60'] },
  pompesChaise: { nom: 'Pompes sur la chaise', siege: true, min: 4, aide: 'Chaise contre le mur, mains sur l’assise. Descends la poitrine, puis repousse.',
    poses: ['68,38 62,45 40,64 64,56 66,68 66,56 68,68 24,78 10,94 26,78 13,94', '74,50 68,56 44,71 56,56 66,68 58,58 68,68 27,82 10,94 29,82 13,94'] },

  // Cardio sans saut
  boxe: { nom: 'Shadow boxing : directs', aide: 'Un pied devant, mains au menton. Tends un poing devant toi, ramène-le, puis l’autre.',
    poses: ['50,18 50,28 50,55 66,30 82,30 56,42 62,26 60,74 64,94 42,74 36,94', '50,18 50,28 50,55 56,42 62,26 66,30 82,30 60,74 64,94 42,74 36,94'] },
  crochets: { nom: 'Shadow boxing : crochets', face: true, aide: 'Coude plié à hauteur d’épaule, frappe de côté vers le milieu en tournant le buste.',
    poses: ['50,18 50,28 50,55 36,44 43,28 64,44 57,28 42,75 36,94 58,75 64,94', '46,18 47,28 50,55 34,44 40,28 72,28 48,34 42,75 36,94 58,75 64,94'] },
  uppercuts: { nom: 'Shadow boxing : uppercuts', aide: 'Descends un peu le poing, puis frappe vers le haut, comme sous un menton. Alterne.',
    poses: ['50,20 50,30 50,56 46,46 60,50 56,44 62,28 61,75 64,94 42,75 36,94', '50,18 50,28 50,55 64,42 68,22 56,42 62,26 60,74 64,94 42,74 36,94'] },
  esquive: { nom: 'Shadow boxing : esquive', aide: 'Mains au menton. Plie un peu les genoux pour passer sous un coup, puis remonte.',
    poses: ['50,18 50,28 50,55 56,42 62,26 58,42 64,28 60,74 64,94 42,74 36,94', '56,32 52,41 46,64 60,52 66,38 62,52 68,40 63,76 64,94 40,78 36,94'] },
  combo: { nom: 'Shadow boxing : enchaînement', aide: 'Direct, direct, crochet, esquive. Recommence à ton rythme, en soufflant à chaque coup.',
    poses: ['50,18 50,28 50,55 66,30 82,30 56,42 62,26 60,74 64,94 42,74 36,94', '56,32 52,41 46,64 60,52 66,38 62,52 68,40 63,76 64,94 40,78 36,94'] },
  pasCote: { nom: 'Pas sur le côté', face: true, jambes: true, aide: 'Un pas à droite, ramène l’autre pied. Puis à gauche. Sans sauter.',
    poses: [DEBOUT, '44,18 44,28 44,55 32,38 26,46 56,38 62,46 42,75 38,94 58,72 70,94'] },
  etoile: { nom: 'Étoile sans saut', face: true, jambes: true, aide: 'Pose un pied sur le côté en montant les bras, reviens, puis l’autre côté.',
    poses: [DEBOUT, '48,18 48,28 48,55 34,24 24,10 62,24 72,10 45,75 42,94 62,72 76,94'] },
  talons: { nom: 'Talons vers les fesses', jambes: true, aide: 'Plie une jambe vers l’arrière puis l’autre, sans sauter.',
    poses: ['50,18 50,28 50,55 58,40 66,36 60,42 68,38 50,75 50,94 48,74 30,66', DEBOUT] },

  // Assis : ne sollicitent pas les jambes
  boxeAssise: { nom: 'Boxe assise', siege: true, aide: 'Assis, dos droit. Donne des coups de poing devant toi, l’un après l’autre.',
    poses: ['40,30 40,40 42,66 56,42 72,42 44,54 52,42 62,66 63,94 66,68 68,94', '40,30 40,40 42,66 44,54 52,42 56,42 72,42 62,66 63,94 66,68 68,94'] },
  brasAssis: { nom: 'Bras vers le ciel, assis', siege: true, aide: 'Assis, pousse les deux bras vers le plafond, puis ramène-les aux épaules.',
    poses: ['40,30 40,40 42,66 34,52 36,40 50,52 48,40 62,66 63,94 66,68 68,94', '40,30 40,40 42,66 36,24 38,8 46,24 46,8 62,66 63,94 66,68 68,94'] },
  torsionAssise: { nom: 'Coude vers genou, assis', siege: true, aide: 'Assis, mains près de la tête. Penche un coude vers le genou opposé. Alterne.',
    poses: ['40,30 40,40 42,66 28,44 38,30 52,44 42,30 62,66 63,94 66,68 68,94', '52,38 49,46 42,66 40,56 50,36 64,58 54,38 62,66 63,94 66,68 68,94'] },

  // Retour au calme
  mollets: { nom: 'Étirer les mollets', mur: true, aide: 'Mains au mur, une jambe derrière, talon au sol. Change à mi-temps.',
    poses: ['60,24 57,33 48,57 70,36 82,34 70,38 82,36 58,74 58,94 34,76 20,94'] },
  cuisse: { nom: 'Étirer la cuisse', siege: true, aide: 'Tiens la chaise, attrape ta cheville derrière toi. Change à mi-temps.',
    poses: ['54,18 53,28 50,55 62,42 68,62 44,44 36,58 51,75 52,94 50,76 36,60'] },
  bras: { nom: 'Étirer les épaules', face: true, aide: 'Un bras en travers de la poitrine, tiens-le avec l’autre. Change à mi-temps.',
    poses: ['50,18 50,28 50,55 58,38 36,34 40,46 42,34 47,74 45,94 53,74 55,94'] },
  souffle: { nom: 'Respirer, assis', siege: true, aide: 'Inspire par le nez 4 secondes, souffle par la bouche 6 secondes.',
    poses: [ASSIS] },
};

const ECHAUFFEMENT = ['marche', 'epaules', 'buste', 'chevilles'];
const CALME = ['mollets', 'cuisse', 'bras', 'souffle'];

// Chaque case du circuit : [exercice de base, version à partir d'un palier plus haut]
export const SEANCES = [
  { nom: 'Force A', circuit: [['chaise'], ['pompesMur', 'pompesChaise'], ['jambeArriere', 'pont'], ['brasCotes'], ['genouCoude']] },
  { nom: 'Shadow boxing', circuit: [['boxe'], ['crochets'], ['uppercuts'], ['esquive'], ['combo']] },
  { nom: 'Force B', circuit: [['jambeCote', 'murAssis'], ['anges'], ['chaise'], ['pompesMur', 'pompesChaise'], ['genouCoude', 'oiseau']] },
  { nom: 'Cardio mélangé', circuit: [['combo'], ['pasCote'], ['etoile'], ['talons'], ['marche']] },
  { nom: 'Force C', circuit: [['chaise', 'murAssis'], ['pompesMur'], ['jambeArriere', 'oiseau'], ['anges'], ['jambeCote', 'pont']] },
];

// Temps [effort, pause] en secondes pour les niveaux 1, 2 et 3
export const TEMPS = {
  force: [[30, 30], [40, 20], [45, 15]],
  cardio: [[30, 30], [40, 20], [50, 15]],
  tenu: [[20, 40], [30, 30], [45, 15]],
};

// Ce qui change d'un niveau à l'autre : [temps, niveau 1, niveau 2, niveau 3]
export const NIVEAUX = {
  chaise: ['force', 'Aide-toi des mains sur les cuisses.', 'Bras tendus devant, sans les mains.', 'Descends en 3 secondes, effleure la chaise et remonte.'],
  pompesMur: ['force', 'Pieds près du mur, petit mouvement.', 'Pieds plus loin, poitrine près du mur.', 'Pieds plus loin, descends en 3 secondes.'],
  pompesChaise: ['force', 'Descends à moitié.', 'Descends la poitrine près de l’assise.', 'Descends en 3 secondes, tiens 1 seconde en bas.'],
  jambeArriere: ['force', 'Petit mouvement, deux mains sur la chaise.', 'Plus haut, tiens 1 seconde.', 'Tiens 3 secondes en haut.'],
  jambeCote: ['force', 'Petit écart, deux appuis.', 'Plus haut, tiens 1 seconde.', 'Tiens 3 secondes, sans toucher le sol entre deux.'],
  brasCotes: ['force', 'Mains vides.', 'Une petite bouteille d’eau dans chaque main.', 'Bouteilles pleines, redescends en 3 secondes.'],
  anges: ['force', 'Monte seulement jusqu’où c’est facile.', 'Monte plus haut, bras près du mur.', 'Très lentement : 4 secondes pour monter, 4 pour descendre.'],
  genouCoude: ['cardio', 'Lentement, genou à mi-hauteur.', 'Genou à hauteur de hanche.', 'Plus vite, sans taper le pied.'],
  murAssis: ['tenu', 'Glisse très peu.', 'Descends un peu plus.', 'Cuisses presque à plat, seulement sans douleur.'],
  pont: ['force', 'Monte à mi-hauteur.', 'Monte haut, tiens 2 secondes.', 'Tiens 5 secondes en haut.'],
  oiseau: ['force', 'Tends seulement le bras ou seulement la jambe.', 'Bras et jambe opposés ensemble.', 'Tiens 3 secondes, puis coude et genou se touchent.'],
  boxe: ['cardio', 'Lentement, apprends le geste.', 'Rythme régulier, tourne les hanches.', 'Vite, deux directs de suite à chaque bras.'],
  crochets: ['cardio', 'Lentement, petit geste.', 'Tourne le buste et le pied arrière.', 'Vite, deux crochets de suite.'],
  uppercuts: ['cardio', 'Lentement, jambes presque droites.', 'Plie les genoux et pousse avec les jambes.', 'Vite, sans baisser la garde.'],
  esquive: ['cardio', 'Plie très peu les genoux.', 'Plie plus, passe de gauche à droite.', 'Esquive puis deux coups en remontant.'],
  combo: ['cardio', 'Direct, direct.', 'Direct, direct, crochet, esquive.', 'Ajoute un uppercut et avance ou recule d’un pas.'],
  pasCote: ['cardio', 'Petits pas, mains sur les hanches.', 'Grands pas, bras qui balancent.', 'Grands pas, genoux un peu pliés, plus vite.'],
  etoile: ['cardio', 'Bras jusqu’aux épaules.', 'Bras au-dessus de la tête.', 'Plus vite, toujours un pied au sol.'],
  talons: ['cardio', 'Lentement, main sur le mur si besoin.', 'Rythme régulier avec les bras.', 'Plus vite, sans sauter.'],
  marche: ['cardio', 'Tranquille.', 'Genoux plus hauts, bras actifs.', 'Vite, sans taper le sol.'],
  boxeAssise: ['cardio', 'Lentement.', 'Rythme régulier.', 'Vite, sans toucher le dossier.'],
  brasAssis: ['force', 'Mains vides.', 'Une petite bouteille d’eau dans chaque main.', 'Bouteilles pleines, descente en 3 secondes.'],
  torsionAssise: ['cardio', 'Petit mouvement.', 'Coude près du genou.', 'Plus vite, pieds légèrement levés.'],
};

export const niveauDe = (id, palier, choix = {}) => choix[id] ?? PALIERS[palier].niveau;

export const PALIERS = [
  { niveau: 1, tours: 2 },
  { niveau: 2, tours: 2 },
  { niveau: 2, tours: 3 },
  { niveau: 3, tours: 3 },
  { niveau: 3, tours: 4 },
  { niveau: 3, tours: 5 },
];

const SECOURS = ['boxeAssise', 'brasAssis', 'torsionAssise', 'pompesMur', 'brasCotes'];

// Un exercice interdit est remplacé par un autre qui n'est pas déjà dans la liste.
export function remplacant(id, interdits, pris = []) {
  if (!interdits.includes(id)) return id;
  return SECOURS.find(s => !interdits.includes(s) && !pris.includes(s))
    ?? SECOURS.find(s => !interdits.includes(s)) ?? 'souffle';
}

function remplacer(ids, interdits) {
  const pris = ids.filter(i => !interdits.includes(i));
  return ids.map(id => {
    const r = remplacant(id, interdits, pris);
    if (r !== id) pris.push(r);
    return r;
  });
}

// palier : 0 à 5. numero : nombre de séances déjà faites. courte : version 5 min.
export function construire({ numero, palier, interdits = [], niveaux = {}, courte = false }) {
  const s = SEANCES[numero % SEANCES.length];
  const tours = courte ? 1 : PALIERS[palier].tours;
  const circuit = remplacer(
    s.circuit.map(([base, dur]) => (dur && palier + 1 >= EXOS[dur].min ? dur : base)), interdits);
  const etapes = [];
  const ajouter = (id, partie, duree, repos, niveau) => etapes.push({ id, partie, duree, repos, niveau });
  const debut = remplacer(courte ? ['marche'] : ECHAUFFEMENT.slice(0, 3).concat('chevilles'), interdits);
  debut.forEach(id => ajouter(id, 'Échauffement', courte ? 60 : 45, 0));
  for (let t = 1; t <= tours; t++) {
    const liste = courte ? circuit.slice(0, 4) : circuit;
    liste.forEach(id => {
      const n = niveauDe(id, palier, niveaux);
      ajouter(id, tours > 1 ? `Circuit, tour ${t}/${tours}` : 'Circuit', ...TEMPS[NIVEAUX[id][0]][n - 1], n);
    });
  }
  if (!courte) remplacer(CALME, interdits).forEach(id => ajouter(id, 'Retour au calme', 30, 0));
  const secondes = etapes.reduce((n, e) => n + e.duree + e.repos, 0);
  return { nom: s.nom, etapes, minutes: Math.round(secondes / 60) };
}

// Ressenti : 'facile', 'bien' ou 'dur'. Deux « facile » de suite montent d'un palier.
export function ajuster({ palier, faciles }, ressenti) {
  if (ressenti === 'dur') return { palier: Math.max(0, palier - 1), faciles: 0 };
  if (ressenti !== 'facile') return { palier, faciles: 0 };
  if (faciles + 1 < 2) return { palier, faciles: faciles + 1 };
  return { palier: Math.min(PALIERS.length - 1, palier + 1), faciles: 0 };
}

export function dessin(id) {
  const e = EXOS[id];
  const une = pose => {
    const [t, n, b, c1, m1, c2, m2, g1, p1, g2, p2] = pose.split(' ').map(x => x.split(',').map(Number));
    const l = (...pts) => `<polyline points="${pts.map(q => q.join(',')).join(' ')}"/>`;
    const decor = (e.mur === true ? '<path class="decor" d="M85 4V94"/>' : e.mur ? '<path class="decor" d="M13 4V94"/>' : '')
      + (e.siege ? chaise(id) : '');
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><path class="decor" d="M2 96H98"/>${decor}`
      + `<g class="loin">${l(n, c2, m2)}${l(b, g2, p2)}</g>${l(n, b)}${l(n, c1, m1)}${l(b, g1, p1)}`
      + `<circle cx="${t[0]}" cy="${t[1]}" r="8"/></svg>`;
  };
  return e.poses.map(une).join('<span class="fleche">→</span>');
}

// La chaise est sous le bassin quand on est assis, devant ou à côté quand on la tient.
function chaise(id) {
  if (['jambeArriere', 'cuisse'].includes(id)) return '<path class="decor" d="M70 62V94M84 62V94M70 62H84M84 62V38"/>';
  if (id === 'pompesChaise') return '<path class="decor" d="M64 70V94M82 70V94M64 70H82M82 70V46"/>';
  return '<path class="decor" d="M34 70V94M52 70V94M34 70H52M34 70V40"/>';
}
