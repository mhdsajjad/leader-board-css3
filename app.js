const NAMES = ['Tigers', 'Rivers', 'Kites', 'Monsoon', 'Boats', 'Mangoes', 'Fireflies', 'Lotus'];
const COLORS = ['#f59e0b', '#0ea5e9', '#ef4444', '#6366f1', '#14b8a6', '#84cc16', '#eab308', '#ec4899'];
const fresh = () => NAMES.map((name, id) => ({ id, name, score: 80 - id * 10 }));
const badge = (id) => `<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><polygon points="20,2 37,11 37,29 20,38 3,29 3,11" fill="${COLORS[id]}"/><text x="20" y="26" text-anchor="middle" font-size="18" font-weight="800" fill="#111">${NAMES[id][0]}</text></svg>`;
const board = document.getElementById('board');

let teams = fresh();
try {
  const s = JSON.parse(localStorage.getItem('podium'));
  if (s?.length === 8 && s.every((t) => NAMES[t.id] === t.name && t.score >= 0)) teams = s;
} catch {}

const rows = new Map(teams.map((t) => {
  const li = document.createElement('li');
  li.innerHTML = `<b></b>${badge(t.id)}<span>${t.name}</span><output></output><button data-d="-5" aria-label="Minus 5 ${t.name}">−</button><button data-d="5" aria-label="Plus 5 ${t.name}">+</button>`;
  li.onclick = (e) => {
    const d = +e.target.dataset.d;
    if (!d) return;
    const team = teams.find((x) => x.id === t.id);
    team.score = add(team.score, d);
    draw();
    e.target.focus(); // সারি সরলেও focus একই বাটনে
  };
  return [t.id, li];
}));

function draw() {
  try { localStorage.setItem('podium', JSON.stringify(teams)); } catch {}
  const sorted = rank(teams);
  const before = new Map([...rows].map(([id, li]) => [id, li.getBoundingClientRect().top]));
  sorted.forEach((t) => {
    const li = rows.get(t.id);
    li.querySelector('b').textContent = t.rank;
    li.querySelector('output').textContent = t.score;
    board.append(li);
  });
  // আগের জায়গা থেকে পিছলে নতুন জায়গায় (FLIP)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) sorted.forEach((t) => {
    const li = rows.get(t.id), dy = before.get(t.id) - li.getBoundingClientRect().top;
    if (dy && before.get(t.id)) li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], 400);
  });
  document.getElementById('top').innerHTML = [1, 0, 2].map((i) => {
    const t = sorted[i];
    return `<div class="p${i}">${t.rank === 1 ? '👑' : ''}${badge(t.id)}<small>${t.name}</small><em>${t.rank}</em></div>`;
  }).join('');
}
document.getElementById('reset').onclick = () => { teams = fresh(); draw(); };
draw();
