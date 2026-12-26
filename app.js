import { EXOS, NIVEAUX, SEANCES, niveauDe, tempsDe, construire, ajuster, remplacant } from './plan.js';
import { animer } from './bonhomme.js';

const CLE = 'sport-v1';
const VIDE = { seances: [], pesees: [], but: null, palier: 0, faciles: 0, interdits: [], niveaux: {}, son: true };
// Exercices de la version 1 : les niveaux fixés et les exercices retirés suivent leur nouveau nom
const RENOMMES = { chaise: 'assisLit', pompesChaise: 'pompesLit', pompesMur: 'pompesLit', anges: 'dos' };
const ecran = document.getElementById('ecran');
let etat = lire();
let cours = null; // séance en cours

function adapter(d) {
  const e = { ...VIDE, ...d }, nom = id => RENOMMES[id] ?? id;
  e.interdits = [...new Set(e.interdits.map(nom))].filter(id => EXOS[id]);
  e.niveaux = Object.fromEntries(Object.entries(e.niveaux).map(([id, n]) => [nom(id), n]).filter(([id]) => EXOS[id]));
  return e;
}
// Les versions 5 min ne font pas avancer dans l'ordre des séances
const numero = () => etat.seances.filter(s => !s.courte).length;

function lire() {
  try { return adapter(JSON.parse(localStorage.getItem(CLE))); }
  catch { return { ...VIDE }; }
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

// ---------- Accueil ----------
function accueil() {
  cours = null;
  if (!etat.but) return bienvenue();
  const s = construire({ ...etat, numero: numero() });
  const lundi = new Date(); lundi.setDate(lundi.getDate() - ((lundi.getDay() + 6) % 7));
  const semaine = etat.seances.filter(x => x.date >= jour(lundi)).length;
  const faite = etat.seances.some(x => x.date === jour());
  afficher(`
    <h1>${faite ? 'Séance du jour faite ✓' : 'Aujourd’hui'}</h1>
    <div class="carte">
      <h2>${s.nom}</h2>
      <p>${s.minutes} min</p>
      <div class="points">${[0, 1, 2, 3, 4].map(i => `<i class="${i < semaine ? 'plein' : ''}"></i>`).join('')}</div>
      <p class="doux">${semaine} séance${semaine > 1 ? 's' : ''} cette semaine sur 5</p>
    </div>
    <button class="gros" data-a="go">Commencer</button>
    <button data-a="court">Version 5 min</button>
    <button data-a="exercices">Les exercices</button>
    <nav><button data-a="suivi">Mon suivi</button><button data-a="reglages">Réglages</button></nav>`,
  { go: () => apercu(false), court: () => apercu(true), exercices, suivi, reglages });
}

function apercu(courte) {
  const s = construire({ ...etat, numero: numero(), courte });
  const uniques = [...new Set(s.etapes.map(e => e.id))];
  afficher(`
    <h1>${s.nom} · ${s.minutes} min</h1>
    <p>Il te faut : ton lit et un meuble solide.</p>
    <ol>${uniques.map(id => {
      const e = s.etapes.find(x => x.id === id && x.niveau);
      return `<li>${EXOS[id].nom}${e ? `<br><span class="doux">niveau ${e.niveau} · ${e.duree} s, pause ${e.repos} s</span>` : ''}</li>`;
    }).join('')}</ol>
    <button class="gros" data-a="go">Démarrer</button>
    <button data-a="retour">Retour</button>`,
  { go: () => demarrer(s, courte), retour: accueil });
}

// ---------- Séance ----------
function demarrer(s, courte) {
  cours = { ...s, courte, i: 0, phase: 'pret', reste: 10, fin: 0, pause: false };
  garderAllume();
  lancer(10);
  dessinerEtape();
}

function lancer(secondes) {
  cours.reste = secondes;
  cours.fin = Date.now() + secondes * 1000;
}

function suivant() {
  const e = cours.etapes[cours.i];
  if (cours.phase === 'pret') { cours.phase = 'effort'; lancer(e.duree); }
  else if (cours.phase === 'effort' && e.repos && cours.i < cours.etapes.length - 1) {
    cours.phase = 'repos'; lancer(e.repos);
  } else {
    if (cours.i === cours.etapes.length - 1) return bilan();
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

function dessinerEtape() {
  // Au repos, on montre déjà l'exercice suivant
  const e = cours.etapes[cours.phase === 'repos' ? cours.i + 1 : cours.i];
  const x = EXOS[e.id];
  const titre = { pret: 'Prépare-toi', effort: 'Vas-y', repos: 'Repos. Ensuite :' }[cours.phase];
  afficher(`
    <p class="doux">${e.partie} · ${cours.i + 1}/${cours.etapes.length}</p>
    <progress max="${cours.etapes.length}" value="${cours.i}"></progress>
    <div class="tete"><div><p class="phase ${cours.phase}">${titre}</p><h2>${x.nom}</h2></div>
      <div id="chrono">${Math.ceil(cours.reste)}</div></div>
    <div class="dessins"></div>
    ${erreurs(e.id)}
    <div class="rang"><button data-a="pause">${cours.pause ? 'Reprendre' : 'Pause'}</button><button data-a="suite">Suivant</button></div>
    <p>${x.aide}</p>
    ${e.niveau ? `<p class="niveau"><b>Niveau ${e.niveau}</b> · ${e.duree} s, pause ${e.repos} s<br>${NIVEAUX[e.id][e.niveau]}</p>` : ''}
    <button class="douleur" data-a="mal">J’ai mal</button>
    <button class="discret" data-a="stop">Arrêter la séance</button>`,
  {
    pause(b) {
      cours.pause = !cours.pause;
      if (!cours.pause) lancer(cours.reste);
      b.textContent = cours.pause ? 'Reprendre' : 'Pause';
    },
    suite: suivant,
    mal: () => douleur(e.id),
    stop: () => { if (confirm('Arrêter ? La séance ne sera pas comptée.')) accueil(); },
  });
  animer(ecran.querySelector('.dessins'), e.id, e.niveau, () => cours?.pause);
}

function douleur(id) {
  if (!etat.interdits.includes(id)) etat.interdits.push(id);
  ecrire();
  const pris = cours.etapes.map(e => e.id);
  const neuf = remplacant(id, etat.interdits, pris);
  cours.etapes.forEach((e, i) => {
    if (i < cours.i || e.id !== id) return;
    e.id = neuf;
    if (e.niveau) {
      e.niveau = niveauDe(neuf, etat.palier, etat.niveaux);
      [e.duree, e.repos] = tempsDe(neuf, e.niveau, cours.courte);
    }
  });
  cours.phase = 'pret'; cours.pause = true; cours.reste = 10;
  dessinerEtape();
  alert(`« ${EXOS[id].nom} » est retiré. À la place : « ${EXOS[neuf].nom} ».\nSi la douleur reste, arrête la séance et vois un médecin.`);
}

setInterval(() => {
  if (!cours || cours.pause) return;
  const reste = (cours.fin - Date.now()) / 1000;
  const avant = Math.ceil(cours.reste);
  cours.reste = Math.max(0, reste);
  const chrono = document.getElementById('chrono');
  if (chrono) chrono.textContent = Math.ceil(cours.reste);
  if (Math.ceil(cours.reste) !== avant && cours.reste > 0 && cours.reste <= 3) bip(440, 0.1);
  if (reste <= 0) { bip(880, 0.3); suivant(); }
}, 200);

function bilan() {
  const { nom, minutes, courte } = cours;
  cours = null;
  const noter = ressenti => {
    // La version courte ne fait pas monter de palier, mais « dur » le fait descendre
    if (!courte || ressenti === 'dur') Object.assign(etat, ajuster(etat, ressenti));
    etat.seances.push({ date: jour(), nom, minutes, ressenti, courte });
    ecrire(); accueil();
  };
  afficher(`
    <h1>Terminé ✓</h1>
    <p>${minutes} minutes. C’était comment ?</p>
    <button class="gros" data-a="facile">Facile</button>
    <button class="gros" data-a="bien">Bien</button>
    <button class="gros" data-a="dur">Dur</button>`,
  { facile: () => noter('facile'), bien: () => noter('bien'), dur: () => noter('dur') });
}

// ---------- Exercices et niveaux ----------
function exercices() {
  const ids = [...new Set(SEANCES.flatMap(s => s.circuit))];
  afficher(`
    <h1>Les exercices</h1>
    <p>Touche un exercice pour voir le mouvement et choisir son niveau.</p>
    ${ids.map(id => `<button class="choix" data-a="voir" data-id="${id}"><b>${EXOS[id].nom}</b><br>
      <span class="doux">niveau ${niveauDe(id, etat.palier, etat.niveaux)}${etat.niveaux[id] ? ', fixé' : ''}</span></button>`).join('')}
    <button data-a="retour">Retour</button>`,
  { voir: b => fiche(b.dataset.id), retour: accueil });
}

function fiche(id) {
  const actif = niveauDe(id, etat.palier, etat.niveaux);
  afficher(`
    <h1>${EXOS[id].nom}</h1>
    <div class="dessins"></div>
    ${erreurs(id)}
    <p>${EXOS[id].aide}</p>
    <p class="doux">${etat.niveaux[id] ? 'Niveau fixé par toi.' : 'Auto : le niveau suit ton palier.'} Touche un niveau pour le fixer.</p>
    ${[1, 2, 3].map(n => {
      const [effort, repos] = tempsDe(id, n);
      return `<button class="choix ${n === actif ? 'actif' : ''}" data-a="niveau" data-n="${n}">
        <b>Niveau ${n}</b> · ${effort} s, pause ${repos} s<br>${NIVEAUX[id][n]}</button>`;
    }).join('')}
    ${etat.niveaux[id] ? '<button class="discret" data-a="auto">Revenir à Auto</button>' : ''}
    <button data-a="retour">Retour</button>`,
  {
    niveau: b => changer(id, Number(b.dataset.n)),
    auto: () => changer(id),
    retour: exercices,
  });
  animer(ecran.querySelector('.dessins'), id, actif);
}

function changer(id, n) {
  if (n) etat.niveaux = { ...etat.niveaux, [id]: n };
  else delete etat.niveaux[id];
  ecrire(); fiche(id);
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
    <p>Palier ${etat.palier + 1} sur 6</p>
    <div class="rang"><button data-a="moins">Plus facile</button><button data-a="plus">Plus dur</button></div>
    <button data-a="son">Sons : ${etat.son ? 'oui' : 'non'}</button>
    ${etat.interdits.length ? `<h2>Exercices retirés</h2>${etat.interdits.map(id =>
      `<button data-a="remettre" data-id="${id}">Remettre « ${EXOS[id]?.nom ?? id} »</button>`).join('')}` : ''}
    <h2>Sauvegarde</h2>
    <button data-a="exporter">Sauvegarder dans un fichier</button>
    <button data-a="importer">Reprendre un fichier</button>
    <button data-a="retour">Retour</button>`,
  {
    moins: () => { Object.assign(etat, { palier: Math.max(0, etat.palier - 1), faciles: 0 }); ecrire(); reglages(); },
    plus: () => { Object.assign(etat, { palier: Math.min(5, etat.palier + 1), faciles: 0 }); ecrire(); reglages(); },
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
