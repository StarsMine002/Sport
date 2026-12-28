// Programme : exercices, mouvements, erreurs, zones et niveaux. Aucune donnée personnelle ici.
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

// Mouvements des niveaux. f = famille : « J'ai mal » retire toute la famille. cotes = change de côté à mi-temps.
const COUCHE = '32,90 58,90 33,65 31,65 79,70/59,70 79,70/59,70 22,87';
const TALON = '32,90 58,90 33,65 31,65 76,92/67,73 79,70/59,70 22,87';
const OPPOSES = '32,90 58,90 33,65 7,86 94,84/77,83 79,70/59,70 22,87';
const PONT_HAUT = '22,90 47,77 46,93/34,92 46,93/34,92 71,94 74,94 12,87';
const PONT_PIED = '22,90 47,77 46,93/34,92 46,93/34,92 74,63/55,58 74,94 12,87';
const SQUAT = ['51,28 50,55 75,34 73,34 50,94 53,94', '52,50 34,72 77,50 75,50 50,94 53,94'];
const POMPE = ['71,68 45.8,76.8 72,93 73,93 8,90 8,90', '74,83 47.8,85.8 72,93 73,93 8,90 8,90'];
const GENOUX_HAUTS = '50,28 50,55 42,50 62,44 67,73/69,53 50,94';
const PAS_ARRIERE = '52,32 50,59 64,40 44,54 50,94 28,92';
const OURS = '66,67 40,72 66,93 66,93 22,92/43,88 22,92/43,88 77,64';
const OURS_TENDU = '66,67 40,72 91,63 66,93 22,92/43,88 1,68/20.5,70 77,64';
const GRIMPE_LIT = '66,52 43.6,66.4 72,77 73,77 46,86/62,74 9,88';
const GRIMPE_SOL = '71,68 45.8,76.8 72,93 73,93 48,91/64,84 8,90';
const { assisLit, pont, pompesLit, oiseau, gainage, dos } = EXOS;
const bosse = [['Creuser le dos', 'ventre serré, dos plat'], ['Arrondir le dos', 'poitrine ouverte'], ['Plier surtout les genoux', 'recule les fesses']];
const creuse = [['Le bas du dos décolle', 'colle-le au sol, ou descends d’un niveau'], ['Tirer sur la nuque', 'regarde tes genoux'], ['Bloquer sa respiration', 'souffle doucement']];

Object.assign(EXOS, {
  // Jambes
  assisMains: { ...assisLit, f: 'assisLit', nom: 'Assis-debout, avec les mains', aide: 'Pousse avec les mains sur tes cuisses pour te relever du bord du lit. Rassieds-toi lentement.',
    film: [['56,28 55,55 60,53 58,53 55,94 58,94', 0.6, 0.3], ['58,40 45,64 66,62 64,62 55,94 58,94', 0.9, 0], ['40,43 36,70 56,62 54,62 55,94 58,94', 0.6, 0.3], ['57,47 38,69 64,64 62,64 55,94 58,94', 0.6, 0]] },
  squatLit: { ...assisLit, f: 'squat', nom: 'Squat qui effleure le lit', aide: 'Descends jusqu’à effleurer le bord du lit, sans t’asseoir, puis remonte.',
    film: [['56,28 55,55 81,34 79,34 55,94 58,94', 0.6, 0.2], ['58,40 45,64 82,46 80,46 55,94 58,94', 0.7, 0], ['57,47 38,69 81,52 79,52 55,94 58,94', 0.5, 0.2], ['58,40 45,64 82,46 80,46 55,94 58,94', 0.5, 0]] },
  squat: { ...assisLit, f: 'squat', decor: undefined, nom: 'Squat', aide: 'Pieds écartés comme les épaules. Recule les fesses, descends, puis remonte. Arrête-toi avant que ça tire.',
    film: [[SQUAT[0], 1, 0.2], [SQUAT[1], 1.3, 0.1]] },
  squatLent: { ...assisLit, f: 'squat', decor: undefined, nom: 'Squat lent', aide: 'Descends en 3 secondes, reste 1 seconde en bas, puis remonte.',
    film: [[SQUAT[0], 1, 0.2], [SQUAT[1], 3, 1]] },
  fenteAppui: { nom: 'Fente, une main en appui', f: 'fente', cotes: true, decor: 'meuble', jambes: true, aide: 'Un pied loin devant, une main sur un meuble solide. Descends tout droit, puis remonte.',
    film: [['52,34 46,60 70.5,52 50,58 63,94 27,92', 1, 0.2], ['52,47 46,73 70.5,52 50,71 63,94 27,92', 1.4, 0.1]],
    erreurs: [['Le genou avant rentre', 'genou au-dessus du pied'], ['Taper le genou au sol', 'freine, arrête juste avant'], ['Se pencher en avant', 'buste presque droit']] },
  fente: { nom: 'Fente sur place', f: 'fente', cotes: true, jambes: true, aide: 'Un pied loin devant. Descends tout droit, puis remonte, sans bouger les pieds.',
    film: [['47,33 47,60 47,58/40,48 45,58/38,48 66,94 28,92', 1, 0.2], ['47,45 47,72 47,70/40,60 45,70/38,60 66,94 28,92', 1.4, 0.1]],
    erreurs: [['Le genou avant rentre', 'genou au-dessus du pied'], ['Taper le genou au sol', 'freine, arrête juste avant'], ['Pieds sur une ligne', 'écarte-les un peu pour l’équilibre']] },
  assisUne: { nom: 'Assis-debout sur une jambe', cotes: true, decor: 'assis', jambes: true, aide: 'Une main sur un meuble solide à côté du lit. Une jambe devant, en l’air : lève-toi avec l’autre.',
    film: [['56,28 55,55 81,34 79,34 55,94 84,80', 0.6, 0.3], ['58,40 45,64 82,46 80,46 55,94 78,84', 1.2, 0], ['40,43 36,70 64,47 62,47 55,94 73,82', 0.8, 0.3], ['57,47 38,69 81,52 79,52 55,94 74,83', 0.6, 0]],
    erreurs: [['Se laisser tomber', 'descends en freinant'], ['Le genou rentre', 'genou au-dessus du pied'], ['Pas de main en appui', 'garde le meuble à portée']] },

  // Fessiers
  pontPetit: { ...pont, f: 'pont', nom: 'Petit pont', aide: 'Sur le dos, pieds à plat. Monte le bassin à mi-hauteur, serre les fesses, redescends.',
    film: [[pont.film[0][0], 1.1, 0.2], ['22,90 48,84 46,93/34,92 46,93/34,92 71,94 74,94 12,87', 0.9, 0.5]] },
  pontTenu: { ...pont, f: 'pont', nom: 'Pont tenu', aide: 'Monte le bassin, tiens 3 secondes en serrant les fesses, puis redescends.',
    film: [[pont.film[0][0], 1.2, 0.2], [PONT_HAUT, 1, 3]] },
  pontMarche: { ...pont, f: 'pont', nom: 'Pont en marchant', aide: 'Reste en haut du pont. Lève un pied, repose-le, puis l’autre. Le bassin ne bouge pas.',
    film: [[PONT_HAUT, 0.7, 0.2], [PONT_PIED, 0.7, 0.4], [PONT_HAUT, 0.7, 0.2], [inverse(PONT_PIED), 0.7, 0.4]],
    erreurs: [['Le bassin descend', 'monte moins le pied'], ['Le bassin tourne', 'serre les deux fesses'], ['Aller vite', 'pose le pied sans bruit']] },
  pontUne: { ...pont, f: 'pont', cotes: true, nom: 'Pont sur une jambe', aide: 'Une jambe tendue en l’air. Monte le bassin avec l’autre, puis redescends.',
    film: [['22,90 48,90 46,93/34,92 46,93/34,92 71,94 84,73 12,87', 1.2, 0.2], ['22,90 47,77 46,93/34,92 46,93/34,92 71,94 80,56 12,87', 1, 0.6]] },
  charniere: { nom: 'Penché en avant, dos droit', f: 'charniere', jambes: true, aide: 'Mains sur les hanches. Recule les fesses et penche le buste, dos droit, puis remonte en serrant les fesses.',
    film: [['50,28 50,55 50,52 48,52 50,94 53,94', 0.7, 0.3], ['62,33 47,56 50,53 48,53 50,94 53,94', 0.8, 0], ['69,47 44,57 48,55 46,55 50,94 53,94', 0.8, 0.4], ['62,33 47,56 50,53 48,53 50,94 53,94', 0.7, 0]],
    erreurs: bosse },
  charniereAppui: { nom: 'Penché sur une jambe, en appui', f: 'charniere', cotes: true, arcJambes: true, decor: 'meuble', jambes: true, aide: 'Une main sur un meuble solide. Penche le buste pendant que l’autre jambe part derrière, puis reviens.',
    film: [['53,33 42,57 71.5,52 50,57 42,94 39,94', 1.1, 0.3], ['64,46 40,56 71.5,52 64,70 42,94 2,68', 1.4, 0.4]],
    erreurs: [['Le bassin s’ouvre', 'les deux hanches vers le sol'], ['Arrondir le dos', 'poitrine ouverte'], ['Genou bloqué', 'garde-le un peu plié']] },
  charniereUne: { nom: 'Penché sur une jambe', f: 'charniere', cotes: true, arcJambes: true, jambes: true, aide: 'Penche le buste pendant que l’autre jambe part derrière, puis reviens. Reste près d’un meuble.',
    film: [['50,28 50,55 52,54 48,54 50,94 47,94', 0.8, 0.3], ['65,35 49,55 66,60 63,60 50,94 24,80', 0.8, 0], ['74,51 48,56 74,76 71,76 50,94 10,50', 0.8, 0.4], ['65,35 49,55 66,60 63,60 50,94 24,80', 0.8, 0]],
    erreurs: [['Le bassin s’ouvre', 'les deux hanches vers le sol'], ['Arrondir le dos', 'poitrine ouverte'], ['Genou bloqué', 'garde-le un peu plié']] },

  // Bras
  pompesMeuble: { ...pompesLit, f: 'pompesLit', decor: 'meuble', nom: 'Pompes contre un meuble', aide: 'Mains sur un meuble lourd et bas, qui ne peut ni glisser ni basculer. Approche la poitrine, puis repousse.',
    film: [['52,38 36.8,60.1 71,53 72,53 14,93 14,93', 0.9, 0.2], ['60,44.5 41.5,64 71,53 72,53 14,93 14,93', 1.2, 0.1]],
    erreurs: [['Le bassin tombe', 'fesses et ventre serrés'], ['Coudes écartés à fond', 'coudes vers l’arrière'], ['Meuble qui bouge', 'arrête et choisis-en un autre']] },
  pompesLitGenoux: { ...pompesLit, f: 'pompesLit', nom: 'Pompes au lit, sur les genoux', aide: 'Genoux au sol, mains sur le cadre du lit. Descends la poitrine, puis repousse.', film: pompesLit.film1 },
  pompesGenoux: { ...pompesLit, f: 'pompesLit', decor: undefined, nom: 'Pompes au sol, sur les genoux', aide: 'Un coussin sous les genoux. Corps droit des genoux à la tête. Descends, puis repousse le sol.',
    film: [['69,68 47.9,81.3 70,93 71,93 13,88/31,92 13,88/31,92', 0.9, 0.2], ['75,83 50.5,88 70,93 71,93 13,88/31,92 13,88/31,92', 1.3, 0.1]],
    erreurs: [['Le bassin tombe', 'fesses et ventre serrés'], ['Coudes écartés à fond', 'coudes vers l’arrière'], ['La tête descend d’abord', 'la poitrine en premier']] },
  pompesDescente: { ...pompesLit, f: 'pompesLit', decor: undefined, nom: 'Pompes : descente lente', aide: 'Jambes tendues, descends en 4 secondes. Pose les genoux pour remonter.',
    film: [[POMPE[0], 1.2, 0.3], [POMPE[1], 4, 0.3]],
    erreurs: [['Tomber à la fin', 'freine jusqu’en bas'], ['Le bassin tombe', 'fesses et ventre serrés'], ['Coudes écartés à fond', 'coudes vers l’arrière']] },
  pompes: { ...pompesLit, f: 'pompesLit', decor: undefined, nom: 'Pompes au sol', aide: 'Jambes tendues, corps droit. Descends la poitrine près du sol, puis repousse.',
    film: [[POMPE[0], 0.9, 0.2], [POMPE[1], 1.2, 0.1]],
    erreurs: [['Le bassin tombe', 'fesses et ventre serrés'], ['Coudes écartés à fond', 'coudes vers l’arrière'], ['Demi-descente', 'poitrine près du sol, ou niveau d’avant']] },
  pompesPause: { ...pompesLit, f: 'pompesLit', decor: undefined, nom: 'Pompes avec arrêt en bas', aide: 'Descends, reste 2 secondes juste au-dessus du sol, puis repousse.',
    film: [[POMPE[0], 0.9, 0.2], [POMPE[1], 1.3, 2]],
    erreurs: [['Se poser au sol', 'reste juste au-dessus'], ['Bloquer sa respiration', 'souffle en remontant'], ['Le bassin tombe', 'fesses et ventre serrés']] },
  pompesPieds: { ...pompesLit, f: 'pompesLit', decor: 'assis', nom: 'Pompes, pieds sur le lit', aide: 'Pieds sur le bord du lit, mains au sol. Corps droit. Descends, puis repousse.',
    film: [['76,67 50,66.4 76,93 77,93 10,66 10,66', 0.9, 0.2], ['74.5,84 48.5,76.7 76,93 77,93 10,66 10,66', 1.3, 0.1]],
    erreurs: [['Creuser le dos', 'ventre très serré'], ['La tête descend d’abord', 'la poitrine en premier'], ['Pieds qui glissent', 'pieds nus, bien posés']] },

  // Dos
  oiseauSeul: { ...oiseau, f: 'oiseau', nom: 'Un bras ou une jambe', aide: 'À quatre pattes, coussin sous les genoux. Tends un bras, repose, puis tends une jambe. Alterne les côtés.',
    film: [['66,67 40,72 91,63 66,93 20,92/40,92 20,92/40,92 77,64', 1, 0.5], [PATTES, 0.8, 0.1], ['66,67 40,72 66,93 66,93 20,92/40,92 1,68/20.5,70 77,64', 1, 0.5], [PATTES, 0.8, 0.1]] },
  oiseauTenu: { ...oiseau, f: 'oiseau', nom: 'Bras et jambe opposés, tenus', aide: 'Tends un bras et la jambe opposée, tiens 3 secondes. Alterne.',
    film: [[TENDU, 1, 3], [PATTES, 0.9, 0.1], [inverse(TENDU), 1, 3], [PATTES, 0.9, 0.1]] },
  dosW: { ...dos, f: 'dos', nom: 'Sur le ventre, bras pliés', aide: 'À plat ventre, coudes pliés, mains près de la tête. Décolle un peu les bras et la poitrine, serre le dos.',
    film: [['69,89 43,90 79,91/67,93 79,92/67,93 3,91 3,92 79,86', 1, 0.3], ['68,84 43,90 80,81/65,83 80,82/65,84 3,91 3,92 78,78', 1, 0.7]] },
  dosAnge: { ...dos, f: 'dos', arc: false, nom: 'Ange à l’envers', aide: 'À plat ventre, bras décollés. Fais glisser les bras dans l’air, de la tête jusqu’aux hanches, puis reviens.',
    film: [['68,84 43,90 93,79/80,81 93,80/80,82 3,91 3,92 78,78', 0.8, 0.2], ['68,84 43,90 70,76/69,80 70,77/69,81 3,91 3,92 78,78', 0.8, 0], ['68,84 43,90 43,83/55,83 43,84/55,84 3,91 3,92 78,78', 0.8, 0.3], ['68,84 43,90 70,76/69,80 70,77/69,81 3,91 3,92 78,78', 0.8, 0]],
    erreurs: [['Poser les bras', 'garde-les décollés'], ['Casser la nuque', 'regarde le sol'], ['Hausser les épaules', 'épaules loin des oreilles']] },
  dosY: { ...dos, f: 'dos', nom: 'Sur le ventre, bras en Y', aide: 'À plat ventre, bras devant en Y, pouces vers le plafond. Lève-les, tiens 3 secondes, repose.',
    film: [[dos.film[0][0], 1.2, 0.3], [dos.film[1][0], 1, 3]] },
  superman: { ...dos, f: 'dos', nom: 'Superman', aide: 'À plat ventre, décolle ensemble les bras, la poitrine et les jambes. Tiens 2 secondes, repose.',
    film: [[dos.film[0][0], 1.2, 0.3], ['68,83 43,90 92,77 92,79 4,82 4,83 78,77', 1, 2]] },
  ours: { ...oiseau, nom: 'Bras et jambe, genoux décollés', aide: 'À quatre pattes, décolle les genoux de quelques centimètres. Tends un bras et la jambe opposée. Alterne.',
    film: [[OURS, 0.9, 0.3], [OURS_TENDU, 1, 0.6], [OURS, 0.9, 0.3], [inverse(OURS_TENDU), 1, 0.6]],
    erreurs: [['Les fesses montent', 'dos plat comme une table'], ['Le bassin bascule', 'monte la jambe moins haut'], ['Se dépêcher', 'un côté, puis l’autre']] },
  rameur: { nom: 'Rameur immobile', fixe: true, decor: 'serviette', aide: 'Assis au sol, une serviette sous les pieds. Tire fort dessus, coudes vers l’arrière, sans bouger.',
    film: [['36,61 34,88 60,73 59,73 73,90/54,85 74,90/55,85', 1.5, 0.5], ['35,61 34,88 59,72.5 58,72.5 73,90/54,85 74,90/55,85', 1.5, 0.5]],
    erreurs: [['Dos rond', 'grandis-toi, genoux un peu pliés'], ['Épaules près des oreilles', 'relâche-les en bas'], ['Bloquer sa respiration', 'souffle en tirant']] },

  // Ventre
  insecteTalons: { nom: 'Sur le dos, toucher du talon', f: 'insecte', aide: 'Sur le dos, genoux au-dessus du bassin. Touche le sol d’un talon, reviens, puis l’autre.',
    film: [[TALON, 0.9, 0.15], [COUCHE, 0.8, 0.15], [inverse(TALON), 0.9, 0.15], [COUCHE, 0.8, 0.15]], erreurs: creuse },
  insecte: { nom: 'Sur le dos, bras et jambe opposés', f: 'insecte', arc: true, aide: 'Sur le dos, tends un bras derrière la tête et la jambe opposée, sans les poser. Reviens, puis alterne.',
    film: [[OPPOSES, 1.1, 0.2], [COUCHE, 0.9, 0.15], [inverse(OPPOSES), 1.1, 0.2], [COUCHE, 0.9, 0.15]], erreurs: creuse },
  gainageGenoux: { ...gainage, f: 'gainage', nom: 'Planche sur les genoux', aide: 'Coudes sous les épaules, genoux au sol, corps droit. Tiens sans bouger, en respirant.', film: gainage.film1 },
  creuxGroupe: { nom: 'Barque, genoux pliés', f: 'creux', fixe: true, aide: 'Sur le dos, genoux vers toi. Décolle les épaules, bras vers l’avant. Le bas du dos reste collé au sol.',
    film: [['33,83 58,90 58,78 57,79 80,73/62,70 80,74/62,71 24,78', 1.6, 0.2], ['33,82 58,90 58,77 57,78 80,72/62,70 80,73/62,71 24,77', 1.6, 0.2]], erreurs: creuse },
  creuxUne: { nom: 'Barque, une jambe tendue', f: 'creux', fixe: true, cotes: true, aide: 'Comme avant, mais tends une jambe au-dessus du sol. Le bas du dos reste collé.',
    film: [['33,83 58,90 58,78 57,79 94,80/76,84 80,73/62,70 24,78', 1.6, 0.2], ['33,82 58,90 58,77 57,78 94,79/76,84 80,72/62,70 24,77', 1.6, 0.2]], erreurs: creuse },
  creux: { nom: 'Barque complète', f: 'creux', fixe: true, aide: 'Bras derrière la tête, jambes tendues au-dessus du sol. Le bas du dos reste collé.',
    film: [['33,83 58,90 9,74 9,76 94,80/76,84 94,81/76,85 24,78', 1.6, 0.2], ['33,82 58,90 9,73 9,75 94,79/76,84 94,80/76,85 24,77', 1.6, 0.2]], erreurs: creuse },
  lateraleGenoux: { nom: 'Planche de côté, sur les genoux', f: 'laterale', fixe: true, cotes: true, aide: 'Sur le côté, coude sous l’épaule, genoux pliés. Décolle le bassin et tiens.',
    film: [['72,79 47,85 85,93/72,92 72,53 12,92/28,91 12,93/28,92 82,76', 2, 0], ['72,79 47,84 85,93/72,92 72,53 12,92/28,91 12,93/28,92 82,75.5', 2, 0]],
    erreurs: [['Le bassin tombe', 'pousse-le vers le plafond'], ['Rouler vers l’avant', 'poitrine bien de côté'], ['S’écraser sur l’épaule', 'repousse le sol']] },
  laterale: { nom: 'Planche de côté, sur les pieds', f: 'laterale', fixe: true, cotes: true, aide: 'Sur le côté, coude sous l’épaule, jambes tendues. Décolle le bassin et tiens.',
    film: [['72,79 46,84 85,93/72,92 72,53 7,91 7,92 82,76', 2, 0], ['72,79 46,83 85,93/72,92 72,53 7,91 7,92 82,75.5', 2, 0]],
    erreurs: [['Le bassin tombe', 'pousse-le vers le plafond'], ['Rouler vers l’avant', 'poitrine bien de côté'], ['S’écraser sur l’épaule', 'repousse le sol']] },

  // Souffle
  pasArriere: { nom: 'Pas en arrière', cardio: true, jambes: true, aide: 'Pose un pied derrière toi, doucement, reviens, puis l’autre. Les bras accompagnent.',
    film: [[PAS_ARRIERE, 0.45, 0.05], [DEBOUT, 0.4, 0], [inverse(PAS_ARRIERE), 0.45, 0.05], [DEBOUT, 0.4, 0]],
    erreurs: [['Taper le pied', 'pose la pointe sans bruit'], ['Se jeter en arrière', 'un pas que tu contrôles'], ['Dos rond', 'regarde devant toi']] },
  genouxHauts: { nom: 'Marche, genoux hauts', f: 'marche', cardio: true, jambes: true, aide: 'Marche sur place en montant les genoux à hauteur de hanche. Toujours un pied au sol.',
    film: [[GENOUX_HAUTS, 0.4, 0.05], [DEBOUT, 0.33, 0], [inverse(GENOUX_HAUTS), 0.4, 0.05], [DEBOUT, 0.33, 0]],
    erreurs: [['Taper le pied au sol', 'pose-le sans bruit'], ['Se pencher en arrière', 'dos droit, ventre serré'], ['Sauter', 'marche, ne cours pas']] },
  grimpeurLit: { nom: 'Grimpeur lent, mains sur le lit', f: 'grimpeur', cardio: true, decor: 'cadre', jambes: true, aide: 'Mains sur le cadre du lit, corps droit. Amène un genou vers la poitrine, repose, puis l’autre.',
    film: [[GRIMPE_LIT, 0.5, 0.1], [pompesLit.film[0][0], 0.5, 0.05], [inverse(GRIMPE_LIT), 0.5, 0.1], [pompesLit.film[0][0], 0.5, 0.05]],
    erreurs: [['Sauter d’un pied à l’autre', 'pose un pied, puis lève l’autre'], ['Fesses en l’air', 'corps en ligne droite'], ['Mains sur le matelas', 'mains sur le cadre dur']] },
  grimpeur: { nom: 'Grimpeur lent, au sol', f: 'grimpeur', cardio: true, jambes: true, aide: 'Mains au sol, corps droit. Amène un genou vers la poitrine, repose, puis l’autre.',
    film: [[GRIMPE_SOL, 0.45, 0.1], [POMPE[0], 0.45, 0.05], [inverse(GRIMPE_SOL), 0.45, 0.1], [POMPE[0], 0.45, 0.05]],
    erreurs: [['Sauter d’un pied à l’autre', 'pose un pied, puis lève l’autre'], ['Fesses en l’air', 'corps en ligne droite'], ['Épaules en arrière', 'épaules au-dessus des mains']] },
});
for (const id of ['mollets', 'cuisse', 'bras', 'chevilles', 'jambeArriere', 'jambeCote']) EXOS[id].cotes = true;

export const famille = id => EXOS[id].f ?? id;

// Une zone = son échelle [exercice, condition pour passer au niveau suivant, secondes d'épreuve],
// et « aussi » : exercices pour varier [exercice, à partir de quel niveau].
// Les conditions sont des repères d'entraîneur, à ajuster ici. L'utilisateur choisit librement son niveau.
export const ZONES = {
  jambes: { nom: 'Jambes', echelle: [
    ['assisMains', '8 fois', 45], ['assisLit', '10 fois', 45], ['squatLit', '10 fois', 45], ['squat', '12 fois', 45],
    ['squatLent', '8 fois', 60], ['fenteAppui', '8 fois', 90], ['fente', '8 fois', 90], ['assisUne', '8 fois', 90]],
  aussi: [['jambeCote', 1]] },
  bras: { nom: 'Bras', echelle: [
    ['pompesMeuble', '10 fois', 45], ['pompesLitGenoux', '10 fois', 45], ['pompesGenoux', '10 fois', 45], ['pompesLit', '10 fois', 45],
    ['pompesDescente', '5 fois', 45], ['pompes', '8 fois', 45], ['pompesPause', '8 fois', 60], ['pompesPieds', '8 fois', 45]],
  aussi: [['brasCotes', 1], ['brasAssis', 1]] },
  ventre: { nom: 'Ventre', echelle: [
    ['insecteTalons', '10 fois', 45], ['insecte', '10 fois', 45], ['gainageGenoux', '30 secondes', 30], ['gainage', '30 secondes', 30],
    ['creuxGroupe', '20 secondes', 20], ['creuxUne', '20 secondes', 40], ['creux', '30 secondes', 30]],
  aussi: [['genouCoude', 1], ['lateraleGenoux', 2], ['laterale', 5]] },
  fessiers: { nom: 'Fessiers', echelle: [
    ['pontPetit', '10 fois', 45], ['pont', '12 fois', 45], ['charniere', '10 fois', 45], ['pontTenu', '8 fois', 60],
    ['pontMarche', '16 fois (8 par pied)', 45], ['pontUne', '8 fois', 90], ['charniereAppui', '8 fois', 90], ['charniereUne', '8 fois', 90]],
  aussi: [['jambeArriere', 1]] },
  dos: { nom: 'Dos', echelle: [
    ['oiseauSeul', '16 fois (8 par côté)', 60], ['oiseauTenu', '12 fois (6 par côté)', 75], ['dosW', '10 fois', 45], ['dosAnge', '8 fois', 45],
    ['dosY', '8 fois', 60], ['superman', '8 fois', 45], ['ours', '20 secondes, sans poser les genoux', 20]],
  aussi: [['rameur', 1], ['oiseau', 2]] },
  souffle: { nom: 'Souffle', echelle: [
    ['boxeAssise', '40 secondes sans pause', 40], ['marche', '40 secondes sans pause', 40], ['boxe', '80 secondes sans pause', 80],
    ['pasArriere', '80 secondes sans pause', 80], ['genouxHauts', '80 secondes sans pause', 80],
    ['grimpeurLit', '80 secondes sans pause', 80], ['grimpeur', '2 minutes sans pause', 120]],
  aussi: [['torsionAssise', 1], ['esquive', 2], ['crochets', 2], ['uppercuts', 3], ['pasCote', 3], ['etoile', 3], ['combo', 4], ['talons', 4]] },
};
export const NOMS_ZONES = Object.keys(ZONES); // jambes et fessiers ne se suivent pas
export const PAR_BLOC = 5; // exercices d'un bloc, 1 minute chacun avec la pause

export function condition(zone, niveau) {
  const [id, but] = ZONES[zone].echelle[niveau - 1];
  return but + (EXOS[id].cotes ? ' de chaque côté' : '') + (zone === 'souffle' ? ', et tu peux encore dire une phrase' : ', sans tricher ni avoir mal');
}

// [effort, pause] : toujours 60 secondes en tout
export function tempsDe(id, niveau) {
  if (EXOS[id].fixe) return [30, 30];
  if (niveau <= 2) return [30, 30];
  return EXOS[id].cardio && niveau >= 5 ? [45, 15] : [40, 20];
}

const SECOURS = ['boxeAssise', 'brasAssis', 'torsionAssise', 'dosW', 'brasCotes'];
const permis = interdits => id => !interdits.includes(famille(id));

// passage : combien de fois la zone a déjà travaillé dans la séance. Pair = l'exercice du niveau, impair = une variante.
export function choisirExo(zone, niveau, interdits, passage, tour) {
  const ok = permis(interdits), { echelle, aussi } = ZONES[zone];
  const possibles = echelle.slice(0, niveau).map(e => e[0]).filter(ok);
  const principal = possibles.pop();
  const variantes = aussi.filter(([id, min]) => min <= niveau && ok(id)).map(e => e[0]);
  if (possibles.length) variantes.unshift(possibles.at(-1));
  if (principal && (passage % 2 === 0 || !variantes.length)) return principal;
  const choix = variantes.length ? variantes : SECOURS.filter(ok);
  return choix[(tour + (passage >> 1)) % choix.length] ?? 'souffle';
}

const simples = (ids, partie, interdits) => {
  const pris = [];
  return ids.map(id => {
    const r = remplacant(id, interdits, pris);
    pris.push(r);
    return { id: r, partie, duree: 30, repos: 0 };
  });
};
export function remplacant(id, interdits, pris = []) {
  const ok = permis(interdits);
  return ok(id) ? id : SECOURS.find(s => ok(s) && !pris.includes(s)) ?? SECOURS.find(ok) ?? 'souffle';
}
export const echauffement = (interdits = []) => simples(['marche', 'epaules', 'buste', 'chevilles'], 'Échauffement', interdits); // 2 min
export const calme = (interdits = []) => simples(['mollets', 'souffle'], 'Retour au calme', interdits); // 1 min

// zones : la première est la plus en retard. deja : passages de chaque zone dans la séance en cours.
export function construireBloc({ zones, niveaux, interdits = [], deja = {}, tour = 0, combien = PAR_BLOC }) {
  const ordre = NOMS_ZONES.filter(z => zones.includes(z)), debut = ordre.indexOf(zones[0]);
  const file = [...ordre.slice(debut), ...ordre.slice(0, debut)], vus = { ...deja };
  return Array.from({ length: combien }, (_, i) => {
    const zone = file[i % file.length], niveau = niveaux[zone];
    const id = choisirExo(zone, niveau, interdits, vus[zone] ?? 0, tour);
    vus[zone] = (vus[zone] ?? 0) + 1;
    const [duree, repos] = tempsDe(id, niveau);
    return { id, zone, niveau, partie: ZONES[zone].nom, duree, repos };
  });
}

// Zones de la moins récente à la plus récente ; à égalité, la moins travaillée des 7 dernières fois.
const DEPART = ['jambes', 'bras', 'souffle', 'fessiers', 'dos', 'ventre'];
export function parRetard(seances) {
  const note = z => {
    const faites = seances.filter(s => s.zones?.[z]);
    return [faites.at(-1)?.date ?? '', faites.slice(-7).reduce((n, s) => n + s.zones[z], 0), DEPART.indexOf(z)];
  };
  const notes = Object.fromEntries(DEPART.map(z => [z, note(z)]));
  return [...DEPART].sort((a, b) => {
    const i = notes[a].findIndex((v, k) => v !== notes[b][k]);
    return notes[a][i] < notes[b][i] ? -1 : 1;
  });
}
// 3 zones par bloc : assez de passages pour progresser. Jambes et fessiers pas ensemble.
export function zonesConseillees(seances) {
  const prises = [];
  for (const z of parRetard(seances)) {
    const voisine = { jambes: 'fessiers', fessiers: 'jambes' }[z];
    if (prises.length < 3 && !prises.includes(voisine)) prises.push(z);
  }
  return prises;
}

// Un conseil, jamais un changement automatique. depuis : nombre de séances faites quand le niveau a été choisi.
export function conseil(zone, seances, depuis = 0) {
  const s = seances.slice(depuis).filter(x => x.zones?.[zone] && x.ressenti).map(x => x.ressenti);
  if (s.at(-1) === 'dur') return 'descendre';
  return s.length > 1 && s.slice(-2).every(r => r === 'facile') ? 'monter' : null;
}
