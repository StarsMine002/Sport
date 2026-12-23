// node test.js : durées, remplacements et paliers
import assert from 'node:assert/strict';
import { EXOS, NIVEAUX, TEMPS, SEANCES, PALIERS, construire, ajuster, dessin } from './plan.js';

for (const [id, e] of Object.entries(EXOS)) {
  for (const p of e.poses) assert.equal(p.split(' ').length, 11, `pose de ${id}`);
  assert.ok(dessin(id).includes('<svg'));
}
for (const id of SEANCES.flatMap(s => s.circuit.flat())) {
  assert.equal(NIVEAUX[id]?.length, 4, `niveaux de ${id}`);
  assert.equal(TEMPS[NIVEAUX[id][0]].length, 3);
}
assert.equal(construire({ numero: 0, palier: 0, niveaux: { chaise: 3 } }).etapes.find(e => e.id === 'chaise').duree, 45);
const debout = Object.keys(EXOS).filter(id => EXOS[id].jambes);
const durees = PALIERS.map((_, palier) => construire({ numero: 0, palier }).minutes);
assert.deepEqual(durees, [15, 15, 20, 20, 25, 30]);
for (let numero = 0; numero < SEANCES.length; numero++)
  for (let palier = 0; palier < PALIERS.length; palier++)
    for (const courte of [false, true]) {
      const s = construire({ numero, palier, courte, interdits: debout });
      for (const e of s.etapes) assert.ok(EXOS[e.id] && !debout.includes(e.id), e.id);
    }
assert.equal(construire({ numero: 0, palier: 0, courte: true }).minutes, 5);
assert.ok(!construire({ numero: 0, palier: 1 }).etapes.some(e => e.id === 'pont'), 'pas de sol avant le palier 3');

let e = { palier: 0, faciles: 0 };
e = ajuster(e, 'facile'); assert.equal(e.palier, 0);
e = ajuster(e, 'facile'); assert.equal(e.palier, 1);
assert.equal(ajuster(e, 'dur').palier, 0);
console.log('OK', durees.join(' / '), 'min');
