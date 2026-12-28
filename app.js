import { EXOS, ZONES, NOMS_ZONES, famille, condition, tempsDe, choisirExo, echauffement, calme, construireBloc, remplacant, parRetard, zonesConseillees, conseil } from './plan.js';
import { animer } from './bonhomme.js';

const CLE = 'sport-v1';
// niv : niveau de chaque zone. depuis : nombre de séances faites quand ce niveau a été choisi. verifies : plus haute épreuve réussie.
const VIDE = { seances: [], pesees: [], but: null, interdits: [], niv: {}, depuis: {}, verifies: {}, son: true };
// Exercices de la version 1 : ceux qui étaient retirés le restent sous leur nouveau nom
const RENOMMES = { chaise: 'assisLit', pompesChaise: 'pompesLit', pompesMur: 'pompesLit', anges: 'dos' };
const ecran = document.getElementById('ecran');
let etat = lire();
let cours = null; // séance ou épreuve en cours

function adapter(d) {
  const e = { ...VIDE, ...d };
  e.interdits = [...new Set(e.interdits.map(id => RENOMMES[id] ?? id).filter(id => EXOS[id]).map(famille))];
  e.niv = Object.fromEntries(NOMS_ZONES.map(z => [z, Math.min(ZONES[z].echelle.length, Math.max(1, Math.trunc(e.niv[z]) || 1))]));
  return e;
}

function lire() {
  try { return adapter(JSON.parse(localStorage.getItem(CLE))); }
  catch { return adapter({}); }
}
function ecrire() { localStorage.setItem(CLE, JSON.stringify(etat)); }

// Date du téléphone (pas UTC) au format AAAA-MM-JJ
const jour = (d = new Date()) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const joli = iso => new Date(iso + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
const nombre = s => Number(String(s).replace(',', '.'));
const kg = n => String(n).replace('.', ',') + ' kg';

function afficher(html, actions = {}) {
  ecran.innerHTML = html;
  for (const [nom, f] of Object.entries(actions))
    ecran.querySelectorAll(`[data-a="${nom}"]`).forEach(b => (b.onclick = () => f(b)));
  window.scrollTo(0, 0);
}

// ---------- Première ouverture ----------
function bienvenue() {
  afficher(`
    <h1>Pour commencer</h1>
    <p>Ces chiffres restent sur ton téléphone.</p>
    <label>Ton poids aujourd’hui (kg)<input id="poids" inputmode="decimal"></label>
    <label>Le poids que tu vises (kg)<input id="but" inputmode="decimal"></label>
    <div class="alerte"><b>Arrête-toi</b> si tu as mal à la poitrine, la tête qui tourne ou un essoufflement anormal.
      En cas de douleur, vois un médecin.</div>
    <button class="gros" data-a="ok">C’est parti</button>
    <button data-a="importer">J’ai une sauvegarde</button>`,
  {
    ok() {
      const p = nombre(document.getElementById('poids').value);
      const b = nombre(document.getElementById('but').value);
      if (!(p > 30 && p < 300 && b > 30 && b < 300)) return alert('Écris les deux poids en kilos.');
      etat.but = b; etat.pesees = [{ date: jour(), kg: p }]; ecrire(); accueil();
    },
    importer,
  });
}

// ---------- Dessin du corps ----------
const FORMES = { // [devant, derrière], x décalé de 100 pour le dos
  souffle: ['<rect x="36" y="30" width="28" height="23" rx="7"/>', 50, 46],
  ventre: ['<rect x="38" y="56" width="24" height="25" rx="6"/>', 50, 73],
  bras: ['<rect x="22" y="31" width="11" height="52" rx="5.5"/><rect x="67" y="31" width="11" height="52" rx="5.5"/><rect x="122" y="31" width="11" height="52" rx="5.5"/><rect x="167" y="31" width="11" height="52" rx="5.5"/>', 27.5, 61],
  jambes: ['<rect x="37" y="84" width="12" height="68" rx="6"/><rect x="51" y="84" width="12" height="68" rx="6"/><rect x="137" y="87" width="12" height="65" rx="6"/><rect x="151" y="87" width="12" height="65" rx="6"/>', 43, 118],
  dos: ['<rect x="136" y="30" width="28" height="34" rx="7"/>', 150, 51],
  fessiers: ['<rect x="137" y="67" width="26" height="17" rx="7"/>', 150, 80],
};
function corpsDessin(action, choisies) {
  return `<svg class="corpsZones" viewBox="10 0 180 168" role="img" aria-label="Mon corps, devant et derrière">
    <circle cx="50" cy="17" r="10"/><circle cx="150" cy="17" r="10"/>
    ${NOMS_ZONES.map(z => {
      const [formes, x, y] = FORMES[z];
      return `<g data-a="${action}" data-z="${z}" class="${choisies ? (choisies.has(z) ? 'pris' : '') : 'plein'}"
        style="--force:${choisies ? 100 : Math.round(25 + 75 * (etat.niv[z] - 1) / (ZONES[z].echelle.length - 1))}%">${formes}<text x="${x}" y="${y}">${etat.niv[z]}</text></g>`;
    }).join('')}
    <text class="nom" x="50" y="165">devant</text><text class="nom" x="150" y="165">derrière</text></svg>`;
}

// ---------- Accueil ----------
function accueil() {
  cours = null;
  if (!etat.but) return bienvenue();
  const lundi = new Date(); lundi.setDate(lundi.getDate() - ((lundi.getDay() + 6) % 7));
  const semaine = new Set(etat.seances.filter(x => x.date >= jour(lundi)).map(x => x.date)).size;
  const faite = etat.seances.some(x => x.date === jour());
  afficher(`
    <h1>${new Date().getHours() < 18 ? 'Bonjour' : 'Bonsoir'}</h1>
    <button class="gros geant" data-a="cinq">5 min</button>
    <p class="doux centre">+ 2 min d’échauffement avant, pas comptées</p>
    <div class="carte">
      <p class="doux">${faite ? 'Séance du jour faite ✓' : 'Mes niveaux. Touche une zone.'}</p>
      ${corpsDessin('zone')}
      <div class="points">${[0, 1, 2, 3, 4].map(i => `<i class="${i < semaine ? 'plein' : ''}"></i>`).join('')}</div>
      <p class="doux">${semaine} matin${semaine > 1 ? 's' : ''} cette semaine, but : 5</p>
    </div>
    <button data-a="longue">Séance complète · 20 min</button>
    <nav><button data-a="corps">Niveaux</button><button data-a="suivi">Suivi</button><button data-a="reglages">Réglages</button></nav>`,
  { cinq: () => choixZones(), zone: b => zone(b.dataset.z), longue: () => demarrer(NOMS_ZONES, 20), corps, suivi, reglages });
}

// Première fois : zones conseillées déjà cochées. Pour + 5 min, rien de coché : tu rechoisis.
function choixZones() {
  const suite = !!cours, choisies = new Set(suite ? [] : zonesConseillees(etat.seances));
  const quand = z => {
    if (cours?.compte[z]) return 'déjà fait aujourd’hui';
    const s = etat.seances.filter(x => x.zones?.[z]).at(-1);
    if (!s) return 'pas encore fait';
    const n = Math.round((Date.parse(jour()) - Date.parse(s.date)) / 86400000);
    return n < 1 ? 'fait aujourd’hui' : n === 1 ? 'hier' : `il y a ${n} jours`;
  };
  const dessiner = () => {
    const haut = window.scrollY;
    afficher(`
      <h1>${suite ? '+ 5 min : quelles zones ?' : 'Quelles zones ?'}</h1>
      <p class="doux">${suite ? 'Touche les zones que tu veux travailler.' : 'Les zones les moins travaillées sont déjà cochées.'}</p>
      ${corpsDessin('zone', choisies)}
      <div class="grille">${NOMS_ZONES.map(z => `<button class="choix ${choisies.has(z) ? 'actif' : ''}" aria-pressed="${choisies.has(z)}" data-a="zone" data-z="${z}">
        <b>${choisies.has(z) ? '✓ ' : ''}${ZONES[z].nom}</b><br><span class="doux">${quand(z)}</span></button>`).join('')}</div>
      <button class="gros" data-a="go" ${choisies.size ? '' : 'disabled'}>Démarrer</button>
      <button data-a="retour">Retour</button>`,
    {
      zone(b) { const z = b.dataset.z; choisies.delete(z) || choisies.add(z); dessiner(); },
      go: () => demarrer([...choisies], 5),
      retour: suite ? finBloc : accueil,
    });
    window.scrollTo(0, haut);
  };
  dessiner();
}

// ---------- Séance ----------
// Ajoute un bloc à la séance en cours, ou en commence une avec l'échauffement.
function demarrer(zones, minutes) {
  if (!cours) cours = { etapes: echauffement(etat.interdits), i: 0, compte: {}, minutes: 0, tour: etat.seances.length, seance: null };
  else cours.i = cours.etapes.length;
  const ordre = parRetard(etat.seances.filter(s => s !== cours.seance)).filter(z => zones.includes(z));
  cours.etapes.push(...construireBloc({ zones: ordre, niveaux: etat.niv, interdits: etat.interdits, deja: cours.compte, tour: cours.tour++, combien: minutes }));
  cours.bloc = minutes;
  partir();
}

function partir() {
  cours.phase = 'pret'; cours.pause = false;
  garderAllume();
  lancer(10);
  dessinerEtape();
}

function lancer(secondes) {
  cours.reste = secondes;
  cours.fin = Date.now() + secondes * 1000;
}

function suivant() {
  const e = cours.etapes[cours.i], derniere = cours.i === cours.etapes.length - 1;
  if (cours.phase === 'pret') { cours.phase = 'effort'; lancer(e.duree); }
  else if (derniere) return cours.epreuve ? finEpreuve() : cours.calme ? bilan() : blocFini();
  else if (cours.phase === 'effort' && e.repos) { cours.phase = 'repos'; lancer(e.repos); }
  else {
    cours.i++;
    // Sans repos : 5 s pour se placer avant l'exercice suivant
    if (cours.phase === 'repos') { cours.phase = 'effort'; lancer(cours.etapes[cours.i].duree); }
    else { cours.phase = 'pret'; lancer(5); }
  }
  cours.pause = false;
  dessinerEtape();
}

const erreurs = id => `<ul class="erreurs">${EXOS[id].erreurs.map(([non, oui]) =>
  `<li><span class="non">✗ ${non}</span> <span class="oui">→ ✓ ${oui}</span></li>`).join('')}</ul>`;

const cote = e => (!EXOS[e.id].cotes ? '' : cours.phase !== 'effort' ? 'Un côté, puis l’autre à mi-temps'
  : cours.reste > e.duree / 2 ? 'Premier côté' : 'Change de côté');

function dessinerEtape() {
  // Au repos, on montre déjà l'exercice suivant
  const e = cours.etapes[cours.phase === 'repos' ? cours.i + 1 : cours.i];
  const x = EXOS[e.id];
  const titre = { pret: 'Prépare-toi', effort: 'Vas-y', repos: 'Repos. Ensuite :' }[cours.phase];
  afficher(`
    <p class="doux">${e.partie}${e.niveau ? ` · niveau ${e.niveau}` : ''} · ${cours.etapes.indexOf(e) + 1}/${cours.etapes.length}</p>
    <progress max="${cours.etapes.length}" value="${cours.i}"></progress>
    <div class="tete"><div><p class="phase ${cours.phase}">${titre}</p><h2>${x.nom}</h2></div>
      <div id="chrono">${Math.ceil(cours.reste)}</div></div>
    <p id="cote">${cote(e)}</p>
    ${e.consigne ? `<p class="niveau"><b>Ton but :</b> ${e.consigne}</p>` : ''}
    <div class="dessins"></div>
    <p>${x.aide}</p>
    <div class="rang"><button data-a="pause">${cours.pause ? 'Reprendre' : 'Pause'}</button><button data-a="suite">${e.consigne && cours.phase === 'effort' ? 'J’ai fini' : 'Suivant'}</button></div>
    ${erreurs(e.id)}
    <button class="douleur" data-a="mal">${cours.phase === 'repos' ? 'J’ai eu mal' : 'J’ai mal'}</button>
    <button class="discret" data-a="stop">${cours.epreuve ? 'Arrêter l’épreuve' : 'Arrêter la séance'}</button>`,
  {
    pause(b) {
      cours.pause = !cours.pause;
      if (!cours.pause) lancer(cours.reste);
      b.textContent = cours.pause ? 'Reprendre' : 'Pause';
    },
    suite: suivant,
    mal: douleur,
    stop() {
      if (cours.epreuve) return zone(cours.epreuve);
      if (cours.calme) return bilan();
      if (!confirm(cours.seance ? 'Arrêter ? Ce bloc ne sera pas compté, les autres oui.' : 'Arrêter ? La séance ne sera pas comptée.')) return;
      if (cours.seance) bilan(); else accueil();
    },
  });
  animer(ecran.querySelector('.dessins'), e.id, () => cours?.pause);
}

// Pendant l'effort : l'exercice en cours. Pendant le repos : celui qui vient de finir.
function douleur() {
  const { id } = cours.etapes[cours.i], f = famille(id);
  if (!etat.interdits.includes(f)) etat.interdits.push(f);
  ecrire();
  const message = `« ${EXOS[id].nom} » est retiré, avec ses variantes.\nSi la douleur reste, arrête-toi et vois un médecin.`;
  if (cours.epreuve) { zone(cours.epreuve); return alert(message); }
  if (cours.phase === 'repos') cours.i++;
  cours.etapes.forEach((e, i) => {
    if (i < cours.i || famille(e.id) !== f) return;
    const voisins = [cours.etapes[i - 1]?.id, cours.etapes[i + 1]?.id];
    if (e.zone) {
      const essais = [0, 1, 3, 5].map(p => choisirExo(e.zone, e.niveau, etat.interdits, p, i));
      e.id = essais.find(n => !voisins.includes(n)) ?? essais[0];
      [e.duree, e.repos] = tempsDe(e.id, e.niveau);
    } else e.id = remplacant(e.id, etat.interdits, voisins);
  });
  cours.phase = 'pret'; cours.pause = true; cours.reste = 10;
  dessinerEtape();
  alert(message);
}

setInterval(() => {
  if (!cours || cours.pause) return;
  const reste = (cours.fin - Date.now()) / 1000;
  const avant = cours.reste, e = cours.etapes[cours.i];
  cours.reste = Math.max(0, reste);
  const chrono = document.getElementById('chrono');
  if (chrono) chrono.textContent = Math.ceil(cours.reste);
  if (cours.phase === 'effort' && EXOS[e.id].cotes && avant > e.duree / 2 && cours.reste <= e.duree / 2) {
    document.getElementById('cote').textContent = cote(e);
    bip(660, 0.4);
  }
  if (Math.ceil(cours.reste) !== Math.ceil(avant) && cours.reste > 0 && cours.reste <= 3) bip(440, 0.1);
  if (reste <= 0) { bip(880, 0.3); suivant(); }
}, 200);

// Le bloc est enregistré tout de suite : rien n'est perdu si l'app se ferme.
function blocFini() {
  for (const e of cours.etapes.slice(-cours.bloc)) cours.compte[e.zone] = (cours.compte[e.zone] ?? 0) + 1;
  cours.minutes += cours.bloc;
  if (!cours.seance) etat.seances.push(cours.seance = { date: jour() });
  Object.assign(cours.seance, { minutes: cours.minutes, zones: { ...cours.compte } });
  ecrire();
  finBloc();
}

function finBloc() {
  cours.pause = true; // attend sans limite de temps
  afficher(`
    <h1>${cours.minutes} min faites ✓</h1>
    <p>C’est enregistré. Souffle un peu.</p>
    <button class="gros geant" data-a="plus">+ 5 min</button>
    <button data-a="fin">J’arrête</button>`,
  { plus: () => choixZones(), fin: proposerCalme });
}

function proposerCalme() {
  afficher(`
    <h1>1 min pour redescendre ?</h1>
    <p>Un étirement des mollets, puis respirer.</p>
    <button class="gros" data-a="oui">Oui, 1 min</button>
    <button data-a="non">Passer</button>`,
  {
    oui() { Object.assign(cours, { etapes: calme(etat.interdits), i: 0, calme: true }); partir(); },
    non: bilan,
  });
}

function bilan() {
  cours.pause = true;
  const { seance } = cours;
  const noter = b => {
    seance.ressenti = b.dataset.r;
    ecrire();
    const avis = Object.keys(seance.zones).map(z => [z, conseilDe(z)]).filter(([, c]) => c);
    if (!avis.length) return accueil();
    cours = null;
    afficher(`
      <h1>Mes conseils</h1>
      <p class="doux">C’est toi qui décides. Touche une zone pour la voir.</p>
      ${avis.map(([z, c]) => `<button class="choix" data-a="zone" data-z="${z}"><b>${ZONES[z].nom}</b><br>${c}</button>`).join('')}
      <button class="gros" data-a="ok">Terminé</button>`,
    { zone: x => zone(x.dataset.z), ok: accueil });
  };
  afficher(`
    <h1>Terminé ✓</h1>
    <p>${seance.minutes} minutes. C’était comment ?</p>
    ${['Facile', 'Bien', 'Dur'].map(r => `<button class="gros" data-a="noter" data-r="${r.toLowerCase()}">${r}</button>`).join('')}`,
  { noter });
}

// ---------- Niveaux ----------
function conseilDe(z) {
  const n = etat.niv[z], c = conseil(z, etat.seances, etat.depuis[z]);
  const retire = etat.interdits.includes(famille(ZONES[z].echelle[n - 1][0]));
  if (c === 'monter' && !retire && n < ZONES[z].echelle.length) return `2 fois « facile » : tente l’épreuve du niveau ${n}.`;
  if (c === 'descendre' && n > 1) return `C’était dur : tu peux descendre au niveau ${n - 1}.`;
  return '';
}

function corps() {
  afficher(`
    <h1>Mes niveaux</h1>
    ${corpsDessin('zone')}
    ${NOMS_ZONES.map(z => `<button class="choix" data-a="zone" data-z="${z}"><b>${ZONES[z].nom} · niveau ${etat.niv[z]} sur ${ZONES[z].echelle.length}</b><br>
      ${EXOS[ZONES[z].echelle[etat.niv[z] - 1][0]].nom}${conseilDe(z) ? `<br><span class="non">${conseilDe(z)}</span>` : ''}</button>`).join('')}
    <button data-a="retour">Retour</button>`,
  { zone: b => zone(b.dataset.z), retour: accueil });
}

function zone(z) {
  cours = null;
  const { nom, echelle, aussi } = ZONES[z], n = etat.niv[z], id = echelle[n - 1][0];
  const retire = etat.interdits.includes(famille(id)), max = echelle.length;
  afficher(`
    <h1>${nom} · niveau ${n} sur ${max}</h1>
    <h2>${EXOS[id].nom}</h2>
    <div class="dessins"></div>
    <p>${EXOS[id].aide}</p>
    <div class="carte"><p class="doux">${n < max ? `Pour passer au niveau ${n + 1}` : 'Dernier niveau. Pour le maîtriser'}</p>
      <p><b>${condition(z, n)}</b></p>
      ${etat.verifies[z] >= n ? '<p class="oui">Épreuve réussie ✓</p>' : ''}
      ${retire ? '<p class="non">Exercice retiré parce qu’il t’a fait mal. Tu peux le remettre dans Réglages.</p>' : '<button class="gros" data-a="verifier">Vérifier</button>'}</div>
    ${conseilDe(z) ? `<p class="non">${conseilDe(z)}</p>` : ''}
    ${erreurs(id)}
    <h2>Choisir mon niveau</h2>
    ${echelle.map(([x], i) => `<button class="choix ${i + 1 === n ? 'actif' : ''}" data-a="niveau" data-n="${i + 1}">
      <b>Niveau ${i + 1}</b>${etat.verifies[z] >= i + 1 ? ' <span class="oui">✓</span>' : ''} · ${EXOS[x].nom}<br><span class="doux">${condition(z, i + 1)}</span></button>`).join('')}
    <p class="doux">Pour varier, l’app ajoute aussi : ${aussi.filter(a => a[1] <= n).map(a => EXOS[a[0]].nom.toLowerCase()).join(', ')}.</p>
    <button data-a="retour">Retour</button>`,
  { verifier: () => introEpreuve(z), niveau: b => { changer(z, Number(b.dataset.n)); zone(z); }, retour: corps });
  animer(ecran.querySelector('.dessins'), id);
}

function changer(z, n) {
  if (n === etat.niv[z]) return;
  etat.niv[z] = n; etat.depuis[z] = etat.seances.length;
  ecrire();
}

function introEpreuve(z) {
  const n = etat.niv[z], [id, , duree] = ZONES[z].echelle[n - 1];
  const lancerEpreuve = avant => {
    cours = { etapes: [...avant, { id, partie: `Épreuve ${ZONES[z].nom.toLowerCase()}`, niveau: n, duree, repos: 0, consigne: condition(z, n) }], i: 0, epreuve: z };
    partir();
  };
  afficher(`
    <h1>Épreuve · ${ZONES[z].nom} niveau ${n}</h1>
    <h2>${EXOS[id].nom}</h2>
    <p>Ton but : <b>${condition(z, n)}</b>.</p>
    <p>Tu as ${duree} secondes. C’est toi qui comptes.</p>
    <div class="alerte"><b>Arrête-toi</b> si tu as mal, la tête qui tourne ou un essoufflement anormal.</div>
    <button class="gros" data-a="chauffer">M’échauffer d’abord · 2 min</button>
    <button data-a="direct">Échauffement déjà fait</button>
    <button data-a="retour">Retour</button>`,
  { chauffer: () => lancerEpreuve(echauffement(etat.interdits)), direct: () => lancerEpreuve([]), retour: () => zone(z) });
}

function finEpreuve() {
  const z = cours.epreuve, n = etat.niv[z];
  cours = null;
  afficher(`
    <h1>Alors ?</h1>
    <p>Le but : <b>${condition(z, n)}</b>.</p>
    <button class="gros" data-a="oui">Réussi</button>
    <button data-a="non">Pas encore</button>`,
  {
    non: () => zone(z),
    oui() {
      etat.verifies[z] = Math.max(n, etat.verifies[z] ?? 0);
      ecrire();
      if (n === ZONES[z].echelle.length) return zone(z);
      afficher(`
        <h1>Niveau ${n} réussi ✓</h1>
        <p>Niveau ${n + 1} : ${EXOS[ZONES[z].echelle[n][0]].nom}.</p>
        <button class="gros" data-a="monter">Passer au niveau ${n + 1}</button>
        <button data-a="rester">Rester au niveau ${n}</button>`,
      { monter() { changer(z, n + 1); zone(z); }, rester: () => zone(z) });
    },
  });
}

// ---------- Suivi ----------
function courbe() {
  const v = etat.pesees.map(p => p.kg);
  const min = Math.min(...v, etat.but) - 2, max = Math.max(...v, etat.but) + 2;
  const t = etat.pesees.map(p => Date.parse(p.date));
  const x = i => (t.length < 2 ? 160 : 36 + ((t[i] - t[0]) / (t.at(-1) - t[0])) * 274);
  const y = k => 10 + ((max - k) / (max - min)) * 140;
  return `<svg class="courbe" viewBox="0 0 320 160" role="img" aria-label="Courbe du poids">
    <path class="but" d="M36 ${y(etat.but)}H310"/><text x="2" y="${y(etat.but) + 4}">${etat.but}</text>
    <text x="2" y="${y(v[0]) + 4}">${v[0]}</text>
    <polyline points="${v.map((k, i) => `${x(i)},${y(k)}`).join(' ')}"/>
    ${v.map((k, i) => `<circle cx="${x(i)}" cy="${y(k)}" r="3.5"/>`).join('')}</svg>`;
}

function suivi() {
  const dernier = etat.pesees.at(-1);
  const perdu = Math.round((etat.pesees[0].kg - dernier.kg) * 10) / 10;
  const total = etat.seances.reduce((n, s) => n + s.minutes, 0);
  afficher(`
    <h1>Mon suivi</h1>
    <div class="carte">
      <h2>${etat.seances.length} séance${etat.seances.length > 1 ? 's' : ''} · ${total} min</h2>
      <p>${kg(dernier.kg)} le ${joli(dernier.date)} · but ${kg(etat.but)}${perdu > 0 ? ` · ${kg(perdu)} en moins` : ''}</p>
      ${courbe()}
    </div>
    <div class="carte"><h2>Mes niveaux</h2>
      ${NOMS_ZONES.map(z => `<p>${ZONES[z].nom} : ${etat.niv[z]} sur ${ZONES[z].echelle.length}</p>`).join('')}</div>
    <label>Me peser (une fois par semaine suffit)<input id="poids" inputmode="decimal" placeholder="kg"></label>
    <button class="gros" data-a="peser">Enregistrer</button>
    <button data-a="retour">Retour</button>`,
  {
    peser() {
      const p = nombre(document.getElementById('poids').value);
      if (!(p > 30 && p < 300)) return alert('Écris ton poids en kilos.');
      etat.pesees = etat.pesees.filter(x => x.date !== jour()).concat({ date: jour(), kg: p });
      ecrire(); suivi();
    },
    retour: accueil,
  });
}

// ---------- Réglages ----------
function reglages() {
  afficher(`
    <h1>Réglages</h1>
    <button data-a="son">Sons : ${etat.son ? 'oui' : 'non'}</button>
    ${etat.interdits.length ? `<h2>Exercices retirés</h2>${etat.interdits.map(id =>
      `<button data-a="remettre" data-id="${id}">Remettre « ${EXOS[id]?.nom ?? id} »</button>`).join('')}` : ''}
    <h2>Sauvegarde</h2>
    <button data-a="exporter">Sauvegarder dans un fichier</button>
    <button data-a="importer">Reprendre un fichier</button>
    <button data-a="retour">Retour</button>`,
  {
    son: () => { etat.son = !etat.son; ecrire(); reglages(); },
    remettre: b => { etat.interdits = etat.interdits.filter(i => i !== b.dataset.id); ecrire(); reglages(); },
    exporter, importer, retour: accueil,
  });
}

function exporter() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(etat, null, 2)], { type: 'application/json' }));
  a.download = `sport-${jour()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function importer() {
  const f = document.createElement('input');
  f.type = 'file'; f.accept = '.json,application/json';
  f.onchange = async () => {
    try {
      const d = JSON.parse(await f.files[0].text());
      if (!Array.isArray(d.seances) || !Array.isArray(d.pesees) || !d.pesees.length || !d.but) throw 0;
      etat = adapter(d); ecrire(); accueil();
    } catch { alert('Ce fichier n’est pas une sauvegarde de l’app.'); }
  };
  f.click();
}

// ---------- Son et écran ----------
let audio;
function bip(hz, duree) {
  if (!etat.son) return;
  audio ??= new AudioContext();
  const o = audio.createOscillator(), g = audio.createGain();
  o.frequency.value = hz; g.gain.value = 0.15;
  o.connect(g).connect(audio.destination);
  o.start(); o.stop(audio.currentTime + duree);
}
function garderAllume() { navigator.wakeLock?.request('screen').catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (cours && !document.hidden) garderAllume(); });

navigator.serviceWorker?.register('./sw.js').catch(() => {});
navigator.storage?.persist?.();
accueil();
