// সমান স্কোরে একই rank (1, 1, 3)
function rank(teams) {
  const sorted = [...teams].sort((a, b) => b.score - a.score || a.id - b.id);
  return sorted.map((t) => ({ ...t, rank: 1 + sorted.filter((o) => o.score > t.score).length }));
}
const add = (score, d) => Math.max(0, score + d);
if (typeof module !== 'undefined') module.exports = { rank, add };
