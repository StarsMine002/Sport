// node test.js : mouvements, durées, remplacements et paliers
import assert from 'node:assert/strict';
import { EXOS, NIVEAUX, TEMPS, SEANCES, COURTE, PALIERS, construire, ajuster } from './plan.js';
import { dessin, squelette } from './bonhomme.js';

for (const [id, e] of Object.entries(EXOS)) {
  assert.equal(e.erreurs.length, 3, `erreurs de ${id}`);
  for (const [pose] of [...e.film, ...(e.film1 ?? [])]) assert.ok([6, 7].includes(pose.split(' ').length), `pose de ${id}`);
  for (const niveau of [undefined, 1, 2, 3])
    for (let t = 0; t < 12; t += 0.05) {
      const s = squelette(id, t, niveau);
      for (const [x, y] of [s.tete, s.n, s.b, ...['m1', 'm2', 'p1', 'p2'].flatMap(k => [s[k].bout, s[k].pli])])
        assert.ok(x >= 0 && x <= 100 && y >= 0 && y <= 95, `${id} sort du cadre à ${t.toFixed(2)} s : ${x},${y}`);
      assert.ok(!dessin(id, niveau, t).includes('NaN'), id);
      const tronc = Math.hypot(s.n[0] - s.b[0], s.n[1] - s.b[1]);
      assert.ok(tronc > 23 && tronc < 31, `tronc de ${id} : ${tronc.toFixed(1)}`);
    }
}
for (const id of [...SEANCES, COURTE].flatMap(s => s.circuit)) {
  assert.equal(NIVEAUX[id]?.length, 4, `niveaux de ${id}`);
  assert.equal(TEMPS[NIVEAUX[id][0]].length, 3);
}
const textes = JSON.stringify([EXOS, NIVEAUX]);
assert.ok(!/\bmur\b|chaise/i.test(textes), 'ni mur ni chaise');
assert.equal(construire({ numero: 0, palier: 0, niveaux: { assisLit: 3 } }).etapes.find(e => e.id === 'assisLit').duree, 45);
const jambes = Object.keys(EXOS).filter(id => EXOS[id].jambes);
const durees = PALIERS.map((_, palier) => construire({ numero: 0, palier }).minutes);
assert.deepEqual(durees, [20, 20, 25, 25, 30, 30]);
for (let numero = 0; numero < SEANCES.length; numero++)
  for (let palier = 0; palier < PALIERS.length; palier++)
    for (const courte of [false, true]) {
      const s = construire({ numero, palier, courte, interdits: jambes });
      for (const e of s.etapes) assert.ok(EXOS[e.id] && !jambes.includes(e.id), e.id);
      if (courte) assert.equal(s.minutes, 5);
    }

let e = { palier: 0, faciles: 0 };
e = ajuster(e, 'facile'); assert.equal(e.palier, 0);
e = ajuster(e, 'facile'); assert.equal(e.palier, 1);
assert.equal(ajuster(e, 'dur').palier, 0);
console.log('OK', durees.join(' / '), 'min');
