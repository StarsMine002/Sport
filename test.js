// node test.js : mouvements, niveaux, blocs, remplacements et conseils
import assert from 'node:assert/strict';
import { EXOS, ZONES, NOMS_ZONES, famille, condition, tempsDe, choisirExo, echauffement, calme, construireBloc, zonesConseillees, conseil } from './plan.js';
import { dessin, squelette } from './bonhomme.js';

for (const [id, e] of Object.entries(EXOS)) {
  assert.equal(e.erreurs.length, 3, `erreurs de ${id}`);
  for (const [pose] of e.film) assert.ok([6, 7].includes(pose.split(' ').length), `pose de ${id}`);
  for (let t = 0; t < 12; t += 0.05) {
    const s = squelette(id, t);
    for (const [x, y] of [s.tete, s.n, s.b, ...['m1', 'm2', 'p1', 'p2'].flatMap(k => [s[k].bout, s[k].pli])])
      assert.ok(x >= 0 && x <= 100 && y >= 0 && y <= 95, `${id} sort du cadre à ${t.toFixed(2)} s : ${x},${y}`);
    assert.ok(!dessin(id, t).includes('NaN'), id);
    const tronc = Math.hypot(s.n[0] - s.b[0], s.n[1] - s.b[1]);
    assert.ok(tronc > 22.5 && tronc < 31, `tronc de ${id} : ${tronc.toFixed(1)}`);
  }
}
assert.ok(!/\bmur\b|chaise/i.test(JSON.stringify(EXOS)), 'ni mur ni chaise');

const niv = n => Object.fromEntries(NOMS_ZONES.map(z => [z, Math.min(n, ZONES[z].echelle.length)]));
const somme = l => l.reduce((n, e) => n + e.duree + e.repos, 0);
assert.equal(somme(echauffement()), 120);
assert.equal(somme(calme()), 60);
for (const z of NOMS_ZONES) {
  assert.ok(ZONES[z].echelle.length >= 7);
  ZONES[z].echelle.forEach(([id, , s], i) => {
    assert.ok(EXOS[id] && s >= 20 && condition(z, i + 1), id);
    assert.equal(choisirExo(z, i + 1, [], 0, 3), id, 'le premier passage est toujours celui du niveau');
  });
  for (const [id] of ZONES[z].aussi) assert.ok(EXOS[id], id);
}
const jambes = Object.keys(EXOS).filter(id => EXOS[id].jambes).map(famille);
const tout = Object.keys(EXOS).map(famille);
for (let n = 1; n <= 8; n++)
  for (let masque = 1; masque < 64; masque++)
    for (const interdits of [[], jambes, tout]) {
      const zones = NOMS_ZONES.filter((_, i) => masque & (1 << i));
      const bloc = construireBloc({ zones, niveaux: niv(n), interdits, tour: n });
      assert.equal(somme(bloc), 300, 'un bloc dure 5 minutes');
      for (const e of bloc) assert.ok(EXOS[e.id] && zones.includes(e.zone) && (e.id === 'souffle' || !interdits.includes(famille(e.id))), e.id);
      if (!interdits.length) for (let i = 1; i < 5; i++) assert.notEqual(bloc[i].id, bloc[i - 1].id, `${zones} niveau ${n} : deux fois de suite`);
    }
const longue = construireBloc({ zones: NOMS_ZONES, niveaux: niv(1), combien: 20 });
assert.equal(somme(longue), 1200);
for (const z of NOMS_ZONES) assert.ok(longue.filter(e => e.zone === z).length >= 3);

// Un bloc par matin pendant 5 jours : chaque zone travaille au moins 2 jours
const seances = [];
for (let j = 1; j <= 5; j++) {
  const zones = zonesConseillees(seances);
  assert.equal(zones.length, 3);
  assert.ok(!(zones.includes('jambes') && zones.includes('fessiers')));
  const compte = {};
  construireBloc({ zones, niveaux: niv(1) }).forEach(e => (compte[e.zone] = (compte[e.zone] ?? 0) + 1));
  seances.push({ date: `2026-01-0${j}`, zones: compte, ressenti: 'facile' });
}
for (const z of NOMS_ZONES) assert.ok(seances.filter(s => s.zones[z]).length >= 2, `${z} oublié`);

const f = r => ({ zones: { dos: 1 }, ressenti: r });
assert.equal(conseil('dos', [f('facile')]), null);
assert.equal(conseil('dos', [f('facile'), f('facile')]), 'monter');
assert.equal(conseil('dos', [f('facile'), f('facile')], 2), null, 'on repart de zéro après un changement de niveau');
assert.equal(conseil('dos', [f('facile'), f('dur')]), 'descendre');
assert.equal(conseil('bras', [f('facile'), f('facile')]), null);
console.log('OK', Object.keys(EXOS).length, 'exercices');
