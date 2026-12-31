const assert = require('node:assert');
const { rank, add } = require('./rank.js');
assert.deepStrictEqual(rank([{ id: 0, score: 5 }, { id: 1, score: 9 }, { id: 2, score: 9 }]).map((t) => [t.id, t.rank]), [[1, 1], [2, 1], [0, 3]]);
assert.strictEqual(add(3, -5), 0);
console.log('podium ok');
