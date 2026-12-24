// Packs NOAA's World Magnetic Model for the app: node tools/mkwmm.mjs WMM.COF > data/wmm.json   (no dependencies)
// One row [g, h, change of g a year, change of h a year] in nT for every degree and order, from 1,0 to 12,12
import fs from 'fs';
const [head, ...rows] = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n').map((l) => l.trim().split(/\s+/));
const c = rows.filter((r) => r.length === 6).map((r) => r.slice(2).map(Number));
if (c.length !== 90 || c.flat().some(isNaN)) throw new Error('not the coefficient file of a World Magnetic Model');
console.log(JSON.stringify({ model: head[1], epoch: +head[0], c }));
