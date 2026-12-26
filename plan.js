// Programme : exercices, mouvements, erreurs, paliers. Aucune donnée personnelle ici.
// Matériel : un lit et un meuble solide. Ni mur, ni chaise, ni saut.

// Les poses sont expliquées dans bonhomme.js. Film = [pose, secondes pour y arriver, secondes de tenue].
const inverse = pose => { // échange côté proche et côté loin
  const [n, b, m1, m2, p1, p2, ...t] = pose.split(' ');
  return [n, b, m2, m1, p2, p1, ...t].join(' ');
};
const miroir = pose => inverse(pose.replace(/(-?[\d.]+),/g, (_, x) => `${100 - x},`)); // de face : gauche ↔ droite

const DEBOUT = '50,28 50,55 52,54 48,54 48,94 51,94';
const FACE = '50,28 50,55 39,55 61,55 45,94 55,94';
const GARDE = '50,29 50,57 61,27 59,25 62,94 38,94';
const DIRECT1 = '53,29 50,57 79,29 62,25 62,94 38,94';
const DIRECT2 = '53,29 50,57 64,27 79,29 62,94 38,94';
const ESQUIVE = '54,37 47,62 65,35 63,33 62,94 38,94';
const GARDE_FACE = '50,28 50,55 47,29 53,29 38,94 62,94';
const ARME = '51,28 50,55 47,29 69,22/71,33 38,94 62,94';
const CROCHET = '47,29 50,55 43,30 45,26/61,28 38,94 62,94';
const ASSIS_GARDE = '38,43 36,70 49,41 47,39 56,94 59,94';
const PATTES = '66,67 40,72 66,93 66,93 20,92/40,92 20,92/40,92 77,64';
const TENDU = '66,67 40,72 91,63 66,93 20,92/40,92 1,68/20.5,70 77,64';
const MARCHE = '50,28 50,55 43,51 61,49 58,82 50,94';
const GENOU = '46,30 50,55 40,23/29,32 53,23/57,42 47,70/44,51 55,94';
const TETE_FACE = '50,28 50,55 43,20/31,27 57,20/69,27 45,94 55,94';
const ETOILE = '52,29 52,56 30,8 74,8 45,94 71,94';
// Mains sur les épaules, les coudes tournent vers l'arrière
const RONDS = [0, 1, 2, 3, 4, 5, 6, 7].map(i => {
  const a = -i * Math.PI / 4, c = `52,27/${(50 + 13 * Math.cos(a)).toFixed(1)},${(29 + 13 * Math.sin(a)).toFixed(1)}`;
  return [`50,28 50,55 ${c} ${c} 48,94 51,94`, 0.3, 0];
});

export const EXOS = {
  // Échauffement
  marche: { nom: 'Marche sur place, lente', cardio: true, aide: 'Soulève un pied puis l’autre, sans taper le sol. Balance les bras.',
    film: [[MARCHE, 0.45, 0.05], [DEBOUT, 0.4, 0], [inverse(MARCHE), 0.45, 0.05], [DEBOUT, 0.4, 0]],
    erreurs: [['Taper le pied au sol', 'pose-le sans bruit'], ['Se pencher en arrière', 'dos droit, ventre serré'], ['Bras immobiles', 'balance-les']] },
  epaules: { nom: 'Ronds d’épaules', continu: true, aide: 'Mains sur les épaules : dessine de grands ronds avec les coudes, vers l’arrière.',
    film: [...RONDS],
    erreurs: [['Petits ronds rapides', 'grands et lents'], ['Épaules près des oreilles', 'relâche-les en bas'], ['Creuser le dos', 'ventre un peu serré']] },
  buste: { nom: 'Rotation du buste', face: true, aide: 'Mains devant la poitrine, tourne doucement d’un côté puis de l’autre.',
    film: [['52,28 50,55 60,37/47,40 66,37/70,42 42,94 58,94', 1.2, 0.2], [miroir('52,28 50,55 60,37/47,40 66,37/70,42 42,94 58,94'), 1.2, 0.2]],
    erreurs: [['Tourner avec élan', 'lentement'], ['Le bassin tourne aussi', 'hanches vers l’avant'], ['Bloquer sa respiration', 'souffle en tournant']] },
  chevilles: { nom: 'Chevilles, assis sur le lit', decor: 'assis', cheville: true, aide: 'Une jambe tendue : dessine des ronds avec le pied. Change à mi-temps.',
    film: [['38,43 36,70 28,66 26,66 75,76 57,94', 1, 1]],
    erreurs: [['Toute la jambe bouge', 'seulement la cheville'], ['Petits ronds', 'les plus grands possible'], ['Dos rond', 'grandis-toi']] },

  // Jambes
  assisLit: { nom: 'Assis-debout sur le lit', decor: 'assis', jambes: true, aide: 'Assieds-toi lentement au bord du lit, puis relève-toi en poussant dans les talons.',
    film: [['56,28 55,55 81,34 79,34 55,94 58,94', 0.5, 0.3], ['58,40 45,64 82,46 80,46 55,94 58,94', 0.9, 0], ['40,43 36,70 64,47 62,47 55,94 58,94', 0.6, 0.2], ['57,47 38,69 81,52 79,52 55,94 58,94', 0.5, 0]],
    erreurs: [['Se laisser tomber', 'descends en freinant'], ['Genoux qui rentrent', 'genoux au-dessus des pieds'], ['Talons qui se lèvent', 'pousse dans les talons']] },
  jambeArriere: { nom: 'Jambe vers l’arrière', decor: 'meuble', arcJambes: true, jambes: true, aide: 'Mains sur un meuble solide. Pousse une jambe vers l’arrière, serre la fesse. Change à mi-temps.',
    film: [['57,30 50,56 71,52 72,52 52,94 50,94', 0.9, 0.2], ['59,31 50,56 71,52 72,52 24,84 50,94', 0.9, 0.4]],
    erreurs: [['Creuser le bas du dos', 'ventre serré'], ['Balancer la jambe', 'monte-la lentement'], ['Tirer sur le meuble', 'il sert juste à l’équilibre']] },
  jambeCote: { nom: 'Jambe sur le côté', face: true, decor: 'meubleG', jambes: true, aide: 'Une main sur un meuble solide. Écarte la jambe, sans pencher. Change à mi-temps.',
    film: [['46,28 46,55 26,52 57,55 42,94 51,94', 0.9, 0.2], ['46,28 46,55 26,52 57,55 42,94 76,85', 0.9, 0.4]],
    erreurs: [['Pencher le buste', 'reste droit, monte moins haut'], ['Pied tourné vers le haut', 'pied vers l’avant'], ['Laisser retomber la jambe', 'freine la descente']] },
  pont: { nom: 'Pont : lever le bassin', jambes: true, aide: 'Sur le dos, pieds à plat. Monte le bassin, serre les fesses, redescends.',
    film: [['22,90 48,90 46,93/34,92 46,93/34,92 71,94 74,94 12,87', 1.2, 0.2], ['22,90 47,77 46,93/34,92 46,93/34,92 71,94 74,94 12,87', 1, 0.7]],
    erreurs: [['Creuser le dos en haut', 'arrête quand le corps est droit'], ['Pousser sur les orteils', 'pousse dans les talons'], ['Pousser avec la nuque', 'tête posée, relâchée']] },

  // Bras et dos
  pompesLit: { nom: 'Pompes au bord du lit', decor: 'cadre', aide: 'Mains sur le cadre du lit, pas sur le matelas. Descends la poitrine, puis repousse.',
    film: [['66,52 43.6,66.4 72,77 73,77 9,88 9,88', 0.9, 0.2], ['72,63 47,73 72,77 73,77 9,88 9,88', 1.2, 0.1]],
    film1: [['64,52 48,75 72,77 73,77 20,92/38,92 19,92/37,92', 0.9, 0.2], ['73,65 53,82 72,77 73,77 20,92/38,92 19,92/37,92', 1.2, 0.1]],
    erreurs: [['Le bassin tombe', 'fesses et ventre serrés'], ['Coudes écartés à fond', 'coudes vers l’arrière'], ['Mains sur le matelas', 'mains sur le cadre dur']] },
  brasCotes: { nom: 'Bras sur les côtés', face: true, arc: true, aide: 'Bras tendus, monte-les jusqu’aux épaules, redescends lentement.',
    film: [[FACE, 1.4, 0.2], ['50,28 50,55 16,30 84,30 45,94 55,94', 1.1, 0.3]],
    erreurs: [['Hausser les épaules', 'épaules basses'], ['Prendre de l’élan', 'buste immobile'], ['Monter trop haut', 'arrête à hauteur d’épaules']] },
  dos: { nom: 'Lever les bras, sur le ventre', pointe: true, aide: 'À plat ventre, bras devant. Lève les bras et le haut du dos, puis repose.',
    film: [['69,89 43,90 94,92 94,93 3,91 3,92 79,86', 1.2, 0.3], ['68,83 43,90 92,77 92,79 3,91 3,92 78,77', 1, 0.8]],
    erreurs: [['Casser la nuque', 'regarde le sol'], ['Monter d’un coup', 'petit mouvement lent'], ['Forcer dans le bas du dos', 'serre les fesses, monte moins']] },

  // Ventre
  genouCoude: { nom: 'Genou vers coude, debout', face: true, cardio: true, jambes: true, aide: 'Mains près de la tête. Monte un genou vers le coude opposé, doucement. Alterne.',
    film: [[GENOU, 0.6, 0.15], [TETE_FACE, 0.5, 0.05], [miroir(GENOU), 0.6, 0.15], [TETE_FACE, 0.5, 0.05]],
    erreurs: [['Tirer sur la nuque', 'mains légères'], ['Seul le coude descend', 'monte le genou d’abord'], ['Aller trop vite', 'contrôle, souffle en montant']] },
  oiseau: { nom: 'Bras et jambe opposés', jambes: true, arc: true, pointe: true, aide: 'À quatre pattes, coussin sous les genoux. Tends un bras et la jambe opposée. Alterne.',
    film: [[TENDU, 1, 0.6], [PATTES, 0.9, 0.1], [inverse(TENDU), 1, 0.6], [PATTES, 0.9, 0.1]],
    erreurs: [['Creuser le dos', 'ventre serré, dos plat'], ['Le bassin bascule', 'monte la jambe moins haut'], ['Lever la tête', 'regarde le sol']] },
  gainage: { nom: 'Planche sur les avant-bras', fixe: true, aide: 'Coudes sous les épaules, corps droit. Tiens sans bouger, en respirant.',
    film: [['72,79 45,83 85,93/72,92 86,93/73,92 4.5,88 4.5,88 82,76', 2, 0], ['72,79 45,82 85,93/72,92 86,93/73,92 4.5,88 4.5,88 82,75.5', 2, 0]],
    film1: [['72,79 47,87 85,93/72,92 86,93/73,92 8,91/27,92 7,91/26,92 82,76', 2, 0], ['72,79 47,86 85,93/72,92 86,93/73,92 8,91/27,92 7,91/26,92 82,75.5', 2, 0]],
    erreurs: [['Le bassin tombe', 'serre ventre et fesses'], ['Fesses en l’air', 'corps en ligne droite'], ['Bloquer sa respiration', 'souffle doucement']] },

  // Souffle, sans saut
  boxe: { nom: 'Shadow boxing : directs', cardio: true, aide: 'Un pied devant, mains au menton. Tends un poing devant toi, ramène-le, puis l’autre.',
    film: [[DIRECT1, 0.18, 0.06], [GARDE, 0.24, 0.35], [DIRECT2, 0.18, 0.06], [GARDE, 0.24, 0.35]],
    erreurs: [['Coude tendu à fond, sec', 'garde-le un peu souple'], ['L’autre main descend', 'elle reste au menton'], ['Frapper avec le bras seul', 'tourne la hanche']] },
  crochets: { nom: 'Shadow boxing : crochets', face: true, cardio: true, aide: 'Coude plié à hauteur d’épaule, frappe de côté vers le milieu en tournant le buste.',
    film: [[ARME, 0.25, 0.05], [CROCHET, 0.2, 0.08], [GARDE_FACE, 0.3, 0.3], [miroir(ARME), 0.25, 0.05], [miroir(CROCHET), 0.2, 0.08], [GARDE_FACE, 0.3, 0.3]],
    erreurs: [['Coude trop bas', 'coude à hauteur du poing'], ['Grand geste large', 'geste court, près de toi'], ['Genou tordu', 'le pied tourne avec la hanche']] },
  uppercuts: { nom: 'Shadow boxing : uppercuts', cardio: true, aide: 'Descends un peu le poing, puis frappe vers le haut, comme sous un menton. Alterne.',
    film: [['50,32 49,60 60,48 60,28 62,94 38,94', 0.28, 0.03], ['52,28 50,56 68,19 61,25 62,94 38,94', 0.2, 0.08], [GARDE, 0.26, 0.25], ['50,32 49,60 62,30 60,48 62,94 38,94', 0.28, 0.03], ['52,28 50,56 63,27 68,19 62,94 38,94', 0.2, 0.08], [GARDE, 0.26, 0.25]],
    erreurs: [['Reculer le bras loin', 'petit geste, coude près du corps'], ['Jambes raides', 'plie puis pousse'], ['L’autre main descend', 'elle reste au menton']] },
  esquive: { nom: 'Shadow boxing : esquive', cardio: true, aide: 'Mains au menton. Plie un peu les genoux pour passer sous un coup, puis remonte.',
    film: [[ESQUIVE, 0.4, 0.1], [GARDE, 0.45, 0.35]],
    erreurs: [['Se pencher en avant', 'plie les genoux'], ['Regarder le sol', 'regarde devant toi'], ['Baisser les mains', 'mains au menton']] },
  combo: { nom: 'Shadow boxing : enchaînement', cardio: true, aide: 'Direct, direct, crochet, esquive. Souffle à chaque coup.',
    film: [[DIRECT1, 0.18, 0.06], [GARDE, 0.22, 0.05], [DIRECT2, 0.18, 0.06], [GARDE, 0.22, 0.1], ['53,29 50,57 68,27/63,21 63,25 62,94 38,94', 0.24, 0.08], [GARDE, 0.25, 0.1], [ESQUIVE, 0.4, 0.1], [GARDE, 0.45, 0.5]],
    erreurs: [['Se dépêcher', 'un coup propre, puis le suivant'], ['Baisser la garde', 'reviens au menton à chaque fois'], ['Bloquer sa respiration', 'souffle à chaque coup']] },
  pasCote: { nom: 'Pas sur le côté', face: true, cardio: true, jambes: true, aide: 'Un pas à droite, ramène l’autre pied. Puis à gauche. Sans sauter.',
    film: [['50,30 50,57 39,56 61,56 33,94 67,94', 0.4, 0], ['60,28 60,55 49,54 71,54 56,94 64,94', 0.4, 0.1], ['50,30 50,57 39,56 61,56 33,94 67,94', 0.4, 0], ['40,28 40,55 29,54 51,54 36,94 44,94', 0.4, 0.1]],
    erreurs: [['Sautiller', 'toujours un pied au sol'], ['Jambes raides', 'genoux un peu pliés'], ['Taper le pied', 'pose-le sans bruit']] },
  etoile: { nom: 'Étoile sans saut', face: true, arc: true, cardio: true, jambes: true, aide: 'Pose un pied sur le côté en montant les bras, reviens, puis l’autre côté.',
    film: [[ETOILE, 0.5, 0.05], [FACE, 0.5, 0.05], [miroir(ETOILE), 0.5, 0.05], [FACE, 0.5, 0.05]],
    erreurs: [['Sauter', 'un pied après l’autre'], ['Creuser le dos bras en l’air', 'ventre serré'], ['Taper le pied', 'pose-le doucement']] },
  talons: { nom: 'Talons vers les fesses', cardio: true, jambes: true, aide: 'Plie une jambe vers l’arrière puis l’autre, sans sauter.',
    film: [['50,28 50,55 61,49 44,51 32,72 50,94', 0.4, 0.05], [DEBOUT, 0.35, 0.05], ['50,28 50,55 44,51 61,49 50,94 32,72', 0.4, 0.05], [DEBOUT, 0.35, 0.05]],
    erreurs: [['Se pencher en avant', 'reste droit'], ['Le genou part devant', 'genou vers le sol'], ['Reposer fort le pied', 'sans bruit']] },

  // Assis au bord du lit : ne sollicitent pas les jambes
  boxeAssise: { nom: 'Boxe assise', decor: 'assis', cardio: true, aide: 'Assis, dos droit. Donne des coups de poing devant toi, l’un après l’autre.',
    film: [['39,43 36,70 65,44 49,39 56,94 59,94', 0.18, 0.06], [ASSIS_GARDE, 0.24, 0.35], ['39,43 36,70 50,41 65,44 56,94 59,94', 0.18, 0.06], [ASSIS_GARDE, 0.24, 0.35]],
    erreurs: [['Dos rond', 'grandis-toi'], ['Coude tendu à fond, sec', 'garde-le un peu souple'], ['L’autre main descend', 'elle reste au menton']] },
  brasAssis: { nom: 'Bras vers le ciel, assis', decor: 'assis', aide: 'Assis, pousse les deux bras vers le plafond, puis ramène-les aux épaules.',
    film: [['38,43 36,70 47,38 45,38 56,94 59,94', 1.2, 0.2], ['38,43 36,70 44,18 42,18 56,94 59,94', 1, 0.3]],
    erreurs: [['Creuser le dos', 'ventre serré'], ['Épaules près des oreilles', 'relâche-les'], ['Laisser tomber les bras', 'freine la descente']] },
  torsionAssise: { nom: 'Coude vers genou, assis', decor: 'assis', cardio: true, aide: 'Assis, mains près de la tête. Penche un coude vers le genou opposé. Alterne.',
    film: [['50,49 36,70 57,42/56,61 53,40/60,52 56,94 57,86', 0.7, 0.15], ['38,43 36,70 45,34/50,45 43,33/49,43 56,94 59,94', 0.6, 0.1], ['50,49 36,70 53,40/60,52 57,42/56,61 57,86 59,94', 0.7, 0.15], ['38,43 36,70 45,34/50,45 43,33/49,43 56,94 59,94', 0.6, 0.1]],
    erreurs: [['Tirer sur la nuque', 'mains légères'], ['Aller vite', 'lentement, en soufflant'], ['S’affaler entre deux', 'redresse-toi bien']] },

  // Retour au calme
  mollets: { nom: 'Étirer les mollets', decor: 'meuble', aide: 'Mains sur un meuble solide, une jambe derrière, talon au sol. Change à mi-temps.',
    film: [['53,35 41,60 72,52 73,52 54,94 19,94', 2.5, 1], ['54,36 42,61 72,52 73,52 54,94 19,94', 2.5, 1]],
    erreurs: [['Le talon se lève', 'rapproche le pied'], ['Pied tourné dehors', 'pied droit devant'], ['Forcer ou donner des coups', 'étire sans douleur']] },
  cuisse: { nom: 'Étirer la cuisse', decor: 'meuble', pointe: true, aide: 'Une main sur un meuble solide, attrape ta cheville derrière toi. Change à mi-temps.',
    film: [['54,30 52,56 39,52 70,51 37,58 53,94', 2.5, 1], ['54,29.5 52,56 39,51 70,51 37,57 53,94', 2.5, 1]],
    erreurs: [['Creuser le dos', 'rentre un peu le bassin'], ['Le genou part devant', 'genoux côte à côte'], ['Tirer fort', 'sans douleur au genou']] },
  bras: { nom: 'Étirer les épaules', face: true, aide: 'Un bras en travers de la poitrine, tiens-le avec l’autre. Change à mi-temps.',
    film: [['50,28 50,55 67,35 56,37/66,42 45,94 55,94', 2.5, 1], ['50,28 50,55 68,34 57,36/67,41 45,94 55,94', 2.5, 1]],
    erreurs: [['L’épaule monte', 'garde-la basse'], ['Tirer sur le coude', 'tiens juste au-dessus'], ['Tourner le buste', 'reste de face']] },
  souffle: { nom: 'Respirer, assis', decor: 'assis', aide: 'Inspire par le nez 4 secondes, souffle par la bouche 6 secondes.',
    film: [['38,41 36,70 50,64 48,64 56,94 59,94', 4, 0], ['39,44 36,70 50,64 48,64 56,94 59,94', 6, 0]],
    erreurs: [['Épaules qui montent', 'gonfle le ventre'], ['Souffler d’un coup', 'lentement, 6 secondes'], ['Se forcer', 'raccourcis si besoin']] },
};

const ECHAUFFEMENT = ['marche', 'epaules', 'buste', 'chevilles'];
const CALME = ['mollets', 'cuisse', 'bras', 'souffle'];

export const SEANCES = [
  { nom: 'Force A', circuit: ['assisLit', 'pompesLit', 'pont', 'brasCotes', 'genouCoude'] },
  { nom: 'Shadow boxing', circuit: ['boxe', 'crochets', 'uppercuts', 'esquive', 'combo'] },
  { nom: 'Force B', circuit: ['jambeCote', 'dos', 'assisLit', 'pompesLit', 'oiseau'] },
  { nom: 'Cardio mélangé', circuit: ['combo', 'pasCote', 'etoile', 'talons', 'marche'] },
  { nom: 'Force C', circuit: ['jambeArriere', 'pompesLit', 'pont', 'dos', 'gainage'] },
];

// Version 5 min : jambes, bras, souffle, ventre. Une zone se repose pendant que l'autre travaille.
export const COURTE = { nom: 'Version 5 min', circuit: ['assisLit', 'pompesLit', 'combo', 'gainage'] };

// Temps [effort, pause] en secondes pour les niveaux 1, 2 et 3
export const TEMPS = {
  force: [[30, 30], [40, 20], [45, 15]],
  cardio: [[30, 30], [40, 20], [50, 15]],
  tenu: [[20, 40], [30, 30], [45, 15]],
  court: [[35, 25], [40, 20], [45, 15]], // version 5 min, sauf les positions tenues
};

// Ce qui change d'un niveau à l'autre : [temps, niveau 1, niveau 2, niveau 3]
export const NIVEAUX = {
  assisLit: ['force', 'Aide-toi des mains sur les cuisses.', 'Bras tendus devant, sans les mains.', 'Descends en 3 secondes, effleure le lit et remonte.'],
  pompesLit: ['force', 'Genoux au sol, petit mouvement.', 'Jambes tendues, descends à moitié.', 'Jambes tendues, poitrine près du cadre, lentement.'],
  jambeArriere: ['force', 'Petit mouvement, deux mains sur le meuble.', 'Plus haut, tiens 1 seconde.', 'Tiens 3 secondes en haut.'],
  jambeCote: ['force', 'Petit écart, main bien appuyée.', 'Plus haut, tiens 1 seconde.', 'Tiens 3 secondes, sans toucher le sol entre deux.'],
  brasCotes: ['force', 'Mains vides.', 'Tiens 2 secondes en haut.', 'Redescends en 3 secondes (petites bouteilles si tu en as).'],
  dos: ['force', 'Lève seulement les bras.', 'Lève les bras et le haut de la poitrine.', 'Monte lentement et tiens 2 secondes en haut.'],
  genouCoude: ['cardio', 'Lentement, genou à mi-hauteur.', 'Genou à hauteur de hanche.', 'Plus vite, sans taper le pied.'],
  gainage: ['tenu', 'Genoux au sol.', 'Jambes tendues, sur les orteils.', 'Jambes tendues, serre tout le corps très fort.'],
  pont: ['force', 'Monte à mi-hauteur.', 'Monte haut, tiens 2 secondes.', 'Tiens 5 secondes en haut.'],
  oiseau: ['force', 'Tends seulement le bras ou seulement la jambe.', 'Bras et jambe opposés ensemble.', 'Tiens 3 secondes, puis coude et genou se touchent.'],
  boxe: ['cardio', 'Lentement, apprends le geste.', 'Rythme régulier, tourne les hanches.', 'Vite, deux directs de suite à chaque bras.'],
  crochets: ['cardio', 'Lentement, petit geste.', 'Tourne le buste et le pied arrière.', 'Vite, deux crochets de suite.'],
  uppercuts: ['cardio', 'Lentement, jambes presque droites.', 'Plie les genoux et pousse avec les jambes.', 'Vite, sans baisser la garde.'],
  esquive: ['cardio', 'Plie très peu les genoux.', 'Plie plus, passe de gauche à droite.', 'Esquive puis deux coups en remontant.'],
  combo: ['cardio', 'Direct, direct.', 'Direct, direct, crochet, esquive.', 'Ajoute un uppercut et avance ou recule d’un pas.'],
  pasCote: ['cardio', 'Petits pas, mains sur les hanches.', 'Grands pas, bras qui balancent.', 'Grands pas, genoux un peu pliés, plus vite.'],
  etoile: ['cardio', 'Bras jusqu’aux épaules.', 'Bras au-dessus de la tête.', 'Plus vite, toujours un pied au sol.'],
  talons: ['cardio', 'Lentement, main sur un meuble si besoin.', 'Rythme régulier avec les bras.', 'Plus vite, sans sauter.'],
  marche: ['cardio', 'Tranquille.', 'Genoux plus hauts, bras actifs.', 'Vite, sans taper le sol.'],
  boxeAssise: ['cardio', 'Lentement.', 'Rythme régulier.', 'Vite, dos toujours droit.'],
  brasAssis: ['force', 'Mains vides.', 'Tiens 2 secondes en haut.', 'Descente en 3 secondes (petites bouteilles si tu en as).'],
  torsionAssise: ['cardio', 'Petit mouvement.', 'Coude près du genou.', 'Plus vite, pieds légèrement levés.'],
};

export const niveauDe = (id, palier, choix = {}) => choix[id] ?? PALIERS[palier].niveau;

export function tempsDe(id, niveau, courte) {
  const genre = NIVEAUX[id][0];
  return TEMPS[courte && genre !== 'tenu' ? 'court' : genre][niveau - 1];
}

export const PALIERS = [
  { niveau: 1, tours: 3 },
  { niveau: 2, tours: 3 },
  { niveau: 2, tours: 4 },
  { niveau: 3, tours: 4 },
  { niveau: 3, tours: 5 },
  { niveau: 3, tours: 5 },
];

const SECOURS = ['boxeAssise', 'brasAssis', 'torsionAssise', 'dos', 'brasCotes'];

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

// palier : 0 à 5. numero : nombre de séances normales déjà faites. courte : version 5 min.
export function construire({ numero, palier, interdits = [], niveaux = {}, courte = false }) {
  const s = courte ? COURTE : SEANCES[numero % SEANCES.length];
  const tours = courte ? 1 : PALIERS[palier].tours;
  const circuit = remplacer(s.circuit, interdits);
  const etapes = [];
  const ajouter = (id, partie, duree, repos, niveau) => etapes.push({ id, partie, duree, repos, niveau });
  const debut = remplacer(courte ? ['marche'] : ECHAUFFEMENT, interdits);
  debut.forEach(id => ajouter(id, 'Échauffement', courte ? 60 : 45, 0));
  for (let t = 1; t <= tours; t++) {
    circuit.forEach(id => {
      const n = niveauDe(id, palier, niveaux);
      ajouter(id, tours > 1 ? `Circuit, tour ${t}/${tours}` : 'Circuit', ...tempsDe(id, n, courte), n);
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
