/* Pawn to King · the app: villages, lessons, puzzles, games, review, openings, endgames, progress. */
(function () {
'use strict';
const C = window.Chess, { Board, pieceURL, beep } = window.PTKBoard;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GOAL_RAPID = 2000, GOAL_PZ = 2300;
const VILL = window.VILLAGES;
const THEMES = window.PZ_THEMES, CUTS = window.PZ_CUTS;
const TNAME = { mateIn1: 'Mate in 1', mateIn2: 'Mate in 2', mateIn3: 'Mate in 3', mateIn4: 'Mate in 4', mateIn5: 'Mate in 5+', backRankMate: 'Back-rank mate', smotheredMate: 'Smothered mate', anastasiaMate: 'Anastasia\'s mate', arabianMate: 'Arabian mate', bodenMate: 'Boden\'s mate', doubleBishopMate: 'Two-bishop mate', dovetailMate: 'Dovetail mate', hookMate: 'Hook mate', fork: 'Fork', pin: 'Pin', skewer: 'Skewer', discoveredAttack: 'Discovered attack', doubleCheck: 'Double check', hangingPiece: 'Hanging piece', trappedPiece: 'Trapped piece', deflection: 'Deflection', attraction: 'Attraction', clearance: 'Clearance', interference: 'Interference', intermezzo: 'In-between move', capturingDefender: 'Remove the defender', quietMove: 'Quiet move', xRayAttack: 'X-ray', zugzwang: 'Zugzwang', sacrifice: 'Sacrifice', exposedKing: 'Exposed king', kingsideAttack: 'Kingside attack', queensideAttack: 'Queenside attack', promotion: 'Promotion', underPromotion: 'Underpromotion', advancedPawn: 'Advanced pawn', enPassant: 'En passant', castling: 'Castling', defensiveMove: 'Defensive move', endgame: 'Endgame', pawnEndgame: 'Pawn endgame', rookEndgame: 'Rook endgame', bishopEndgame: 'Bishop endgame', knightEndgame: 'Knight endgame', queenEndgame: 'Queen endgame', queenRookEndgame: 'Queen & rook endgame', opening: 'Opening', middlegame: 'Middlegame', short: 'Short (2 moves)', long: 'Long (3 moves)', veryLong: 'Very long (4+ moves)', oneMove: 'One move', mate: 'Checkmate', crushing: 'Crushing', advantage: 'Advantage', equality: 'Equality' };
const PNAME = { 1: 'pawn', 2: 'knight', 3: 'bishop', 4: 'rook', 5: 'queen', 6: 'king' };
const BOTS = [
 { elo: 250, name: 'Pip', look: { skin: '#f1c9a5', hair: '#e8b04a', shirt: '#e86a3a', pants: '#4a5a8a' } },
 { elo: 400, name: 'Little Ben', look: { skin: '#e0ac7e', hair: '#5a3a1c', shirt: '#3a8ad8', pants: '#3a3a3a' } },
 { elo: 600, name: 'Squire Hal', look: { skin: '#f0c8a0', hair: '#c97a3a', shirt: '#9aa3b5', pants: '#4a4f63' } },
 { elo: 800, name: 'Abbot Crane', look: { skin: '#c68d62', hair: '#d8d8d8', shirt: '#5e4f39', pants: '#3a2f22' } },
 { elo: 1000, name: 'Bosun Pike', look: { skin: '#a8714a', hair: '#1d1b22', shirt: '#e8e8e8', pants: '#24324a', hat: '#24324a' } },
 { elo: 1200, name: 'Lady Wren', look: { skin: '#f0c8a0', hair: '#b04a2a', shirt: '#6a3d8f', pants: '#3a2a50', long: true } },
 { elo: 1400, name: 'Fen the Gambler', look: { skin: '#e8b88f', hair: '#2a2a2a', shirt: '#2a7a5a', pants: '#2a2a2a', hat: '#8a2a2a' } },
 { elo: 1600, name: 'Hermit Rook', look: { skin: '#e8c4a8', hair: '#9a9a9a', shirt: '#5a4a3a', pants: '#3a2a20', coat: '#4a3a2a' } },
 { elo: 1800, name: 'Ragnar', look: { skin: '#e4b48c', hair: '#d8a040', shirt: '#8a2a2a', pants: '#3a3a3a', coat: '#5a4630' } },
 { elo: 1900, name: 'Grandmaster Ilse', look: { skin: '#f2d0b4', hair: '#7a7a8a', shirt: '#2a3a5a', pants: '#1d1b22', long: true } },
 { elo: 2000, name: 'The King\'s Champion', look: { skin: '#c89070', hair: '#1d1b22', shirt: '#c9a227', pants: '#2a2a40', coat: '#6a1f2a' } },
 { elo: 2100, name: 'The Shadow', look: { skin: '#b0a0c0', hair: '#1d1b22', shirt: '#2a2440', pants: '#1d1b22', coat: '#1d1b22' } },
 { elo: 2250, name: 'The Old Engine', look: { skin: '#9ab0b8', hair: '#5a6a70', shirt: '#4a5a60', pants: '#2a3a40', hat: '#2a3a40' } },
];

/* ================= state ================= */
const LS = 'ptk.v1';
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
let S = null;
function fresh() {
  return { v: 1, cur: 0, open: 0, done: {}, exam: {}, pr: 400, pn: 0, gr: 400, gn: 0, games: [], seen: {}, deck: [], op: {}, eg: {}, ts: {}, days: {}, best: {}, hist: { p: [], g: [] }, set: { sound: 1, coords: 1, autoq: 0, plan: 60 }, welcome: 0 };
}
function load() { try { S = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) { S = null; } S = Object.assign(fresh(), S || {}); S.set = Object.assign(fresh().set, S.set); }
let saveT = 0;
function save(now) { clearTimeout(saveT); const f = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }; if (now) f(); else saveT = setTimeout(f, 300); }
load();
window.PTK_MUTE = !S.set.sound;
const day = () => { const d = today(); return S.days[d] || (S.days[d] = { m: 0, p: 0, po: 0, l: 0, g: 0 }); };
function streak() { let n = 0, d = today(); if (!(S.days[d] && S.days[d].m >= 3)) d--; while (S.days[d] && S.days[d].m >= 3) { n++; d--; } return n; }
// active study time: counts while the page is visible and used in the last 2 minutes
let lastAct = Date.now();
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => lastAct = Date.now(), { passive: true }));
setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - lastAct < 120000) { day().m += 0.25; save(); hudToday(); } }, 15000);

/* ================= paywall (website only) ================= */
const PAY = () => window.WW_PAY && !window.WW_PAY.ok() ? window.WW_PAY : null;
const freeV = () => { const p = PAY(); return p ? p.free : VILL.length; };
const capV = v => Math.min(v, freeV() - 1);
const pzCap = () => { const p = PAY(); return p ? VILL[p.free - 1].exam + 150 : 9999; };
const botCap = () => { const p = PAY(); return p ? VILL[p.free - 1].champ.elo + 200 : 9999; };

/* ================= engine ================= */
const ENG = {
  w: null, id: 0, cb: {}, ok: false,
  init() {
    try {
      this.w = new Worker('chess.js');
      this.w.onmessage = e => { const c = this.cb[e.data.id]; delete this.cb[e.data.id]; this.ok = true; c && c(e.data); };
      this.w.onerror = () => { const pend = this.cb; this.cb = {}; this.w = null; for (const k in pend) pend[k]({ fallback: 1 }); };
    } catch (e) { this.w = null; }
  },
  reset() { if (this.w) { this.w.terminate(); this.w = null; const pend = this.cb; this.cb = {}; for (const k in pend) pend[k]({ cancelled: 1 }); } this.init(); },
  call(fn, ...args) {
    const local = () => new Promise(r => setTimeout(() => { let res; try { res = C[fn](...args); if (fn === 'scoreAll') res = res.map(({ uci, san, score }) => ({ uci, san, score })); } catch (e) {} r(res); }, 30));
    if (!this.w) return local();
    return new Promise(res => { const id = ++this.id; this.cb[id] = d => d.fallback ? local().then(res) : res(d.cancelled ? null : d.res); this.w.postMessage({ id, fn, args }); });
  },
};
ENG.init();

/* ================= ratings ================= */
const expect = (a, b) => 1 / (1 + Math.pow(10, (b - a) / 400));
function pzRate(pr, won) { const k = S.pn < 10 ? 80 : S.pn < 30 ? 48 : S.pn < 100 ? 32 : 20; const d = Math.round(k * ((won ? 1 : 0) - expect(S.pr, pr))); S.pr = Math.max(100, S.pr + d); S.pn++; logHist('p', S.pr); return d; }
function gmRate(elo, score) { const k = S.gn < 5 ? 64 : S.gn < 15 ? 40 : 24; const d = Math.round(k * (score - expect(S.gr, elo))); S.gr = Math.max(100, S.gr + d); S.gn++; logHist('g', S.gr); return d; }
function logHist(k, v) { const H = S.hist[k], d = today(); if (H.length && H[H.length - 1][0] === d) H[H.length - 1][1] = v; else H.push([d, v]); if (H.length > 400) H.shift(); }

/* ================= puzzle bank ================= */
const PZ = window.PZ = window.PZ || {}, PARSED = {}, LOADING = {};
const chunkOf = r => Math.max(0, CUTS.findIndex((c, k) => r >= c && r < CUTS[k + 1]));
function loadChunk(i) {
  if (PARSED[i]) return Promise.resolve(PARSED[i]);
  if (!LOADING[i]) LOADING[i] = new Promise((res, rej) => {
    const done = () => { PARSED[i] = PZ[i].split('\n').map(l => { const [id, fen, mv, r, th] = l.split('|'); return { id, fen: fen + ' 0 1', moves: mv.split(' '), r: +r, th: th ? th.split('.').map(Number) : [] }; }); res(PARSED[i]); };
    if (PZ[i]) return done();
    const s = document.createElement('script'); s.src = `puzzles/p${i}.js`; s.onload = done; s.onerror = () => { LOADING[i] = null; rej(new Error('Could not load puzzles')); }; document.head.appendChild(s);
  });
  return LOADING[i];
}
const TI = t => THEMES.indexOf(t);
async function pickPuzzles(o) {
  // o: {r, span, theme, n, short, exclude:Set, seed}
  const lo = Math.max(300, o.r - (o.span || 80)), hi = o.r + (o.span || 80);
  const idx = new Set([chunkOf(lo), chunkOf(hi)]);
  const all = (await Promise.all([...idx].map(loadChunk))).flat();
  const ti = o.theme ? TI(o.theme) : -1;
  let pool = all.filter(p => p.r >= lo && p.r <= hi && (ti < 0 || p.th.includes(ti)) && !(o.exclude && o.exclude.has(p.id)));
  if (o.short) { const sh = pool.filter(p => p.moves.length <= 4); if (sh.length >= (o.n || 1)) pool = sh; }
  const unseen = pool.filter(p => !S.seen[p.id]);
  if (unseen.length >= (o.n || 1)) pool = unseen;
  if (pool.length < (o.n || 1) && (o.span || 80) < 900) return pickPuzzles({ ...o, span: (o.span || 80) * 2 + 40 });
  let rnd = Math.random;
  if (o.seed != null) { let s = o.seed >>> 0 || 1; rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; pool = pool.slice().sort((a, b) => a.id < b.id ? -1 : 1); }
  const out = [], P = pool.slice();
  while (out.length < (o.n || 1) && P.length) out.push(P.splice(Math.floor(rnd() * P.length), 1)[0]);
  if (o.sort) out.sort((a, b) => a.r - b.r);
  return out;
}
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

/* ================= small UI helpers ================= */
function toast(msg, bad) { const t = $('#toast'); t.innerHTML = msg; t.classList.toggle('bad', !!bad); t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2200); }
function panel(html, onClose) { $('#sheet').innerHTML = '<button class="x" aria-label="Close">✕</button>' + html; $('#panel').classList.add('on'); $('#sheet').scrollTop = 0; panel.onClose = onClose; const f = $('#sheet').querySelector('.btn,.li,input'); f && f.focus({ preventScroll: true }); }
function closePanel() { $('#panel').classList.remove('on'); const f = panel.onClose; panel.onClose = null; f && f(); }
$('#panel').addEventListener('click', e => { if (e.target.id === 'panel' || e.target.closest('.x')) closePanel(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#panel').classList.contains('on')) closePanel(); });
function act(root, map) { root.querySelectorAll('[data-a]').forEach(b => { const f = map[b.dataset.a]; if (f) b.onclick = e => f(b.dataset.v, b, e); }); }
const fmtR = (r, n) => Math.round(r) + (n < 5 ? '?' : '');
let p2d = null;
function person(p, x, y, lk, t, dir, walking) {
  x = Math.round(x); y = Math.round(y); const st = walking ? (Math.floor(t * 8) % 2 ? 1 : -1) : 0;
  p.fillStyle = 'rgba(0,0,0,.25)'; p.fillRect(x - 5, y - 1, 10, 2);
  p.fillStyle = lk.pants; p.fillRect(x - 3, y - 5 - (st > 0 ? 1 : 0), 2, 5); p.fillRect(x + 1, y - 5 - (st < 0 ? 1 : 0), 2, 5);
  p.fillStyle = '#1d1b22'; p.fillRect(x - 3, y - 1, 2, 1); p.fillRect(x + 1, y - 1, 2, 1);
  p.fillStyle = lk.shirt; p.fillRect(x - 4, y - 11, 8, 7); if (lk.coat) { p.fillStyle = lk.coat; p.fillRect(x - 4, y - 11, 2, 7); p.fillRect(x + 2, y - 11, 2, 7); }
  p.fillStyle = 'rgba(0,0,0,.18)'; p.fillRect(x - 4, y - 5, 8, 1); p.fillRect(x + 3, y - 11, 1, 6);
  p.fillStyle = lk.skin; p.fillRect(x - 5, y - 10 + (st > 0 ? 1 : 0), 1, 4); p.fillRect(x + 4, y - 10 + (st < 0 ? 1 : 0), 1, 4); p.fillRect(x - 3, y - 17, 6, 6);
  p.fillStyle = lk.hair; p.fillRect(x - 3, y - 18, 6, 2); p.fillRect(x - 4, y - 17, 1, lk.long ? 6 : 3); p.fillRect(x + 3, y - 17, 1, lk.long ? 6 : 3);
  if (lk.hat) { p.fillStyle = lk.hat; p.fillRect(x - 4, y - 20, 8, 2); p.fillRect(x - 3, y - 22, 6, 2); }
  p.fillStyle = '#1d1b22'; const ex = dir < 0 ? -1 : dir > 0 ? 1 : 0; p.fillRect(x - 2 + ex, y - 14, 1, 1); p.fillRect(x + 1 + ex, y - 14, 1, 1);
}
const portC = {};
function portrait(key, look) { if (portC[key]) return portC[key]; const c = document.createElement('canvas'); c.width = c.height = 24; const p = c.getContext('2d'); p.fillStyle = '#efe7cf'; p.fillRect(0, 0, 24, 24); person(p, 12, 24, look, 0, 0, false); return portC[key] = c.toDataURL(); }
const PLAYER = { skin: '#f1c9a5', hair: '#5a3a1c', shirt: '#ffcc2e', pants: '#2a3150', bag: '#8a5a2b' };

/* ================= HUD ================= */
function hud() {
  const v = VILL[S.cur];
  $('#where').innerHTML = `<b>${esc(v.name)}</b><br>Village ${S.cur + 1} of 10 · ${v.band[0]}–${v.band[1]}`;
  const gp = Math.min(100, S.gr / GOAL_RAPID * 100), pp = Math.min(100, S.pr / GOAL_PZ * 100);
  $('#goals').innerHTML = `<div class="gb"><span>Rapid</span><div class="bar"><div class="fill" style="width:${gp}%"></div></div><span class="v">${fmtR(S.gr, S.gn)} / ${GOAL_RAPID}</span></div>
    <div class="gb pz"><span>Puzzles</span><div class="bar"><div class="fill" style="width:${pp}%"></div></div><span class="v">${fmtR(S.pr, S.pn)} / ${GOAL_PZ}</span></div>`;
  $('#goals').title = 'Rapid: your estimated rapid rating from rated games against the bots. Puzzles: your puzzle rating. Goal: 2000 rapid and 2300 puzzles.';
  hudToday();
  document.documentElement.style.setProperty('--toph', $('#top').offsetHeight + 'px');
}
function hudToday() { const d = day(); $('#today').innerHTML = `Today ${Math.round(d.m)} min · ${d.p} puzzles<br>Streak ${streak()} day${streak() === 1 ? '' : 's'}`; }
addEventListener('resize', () => { document.documentElement.style.setProperty('--toph', $('#top').offsetHeight + 'px'); fitWorld(); });

/* ================= village scene ================= */
const SEASON = {
  spring: { grass: '#7fc25a', grass2: '#6db04c', tree: '#3f8f3a', tree2: '#2f6f2c', path: '#d9b27a', flower: '#ff8ab0' },
  summer: { grass: '#6cb446', grass2: '#5ea23c', tree: '#2f7a32', tree2: '#235e26', path: '#d4a96a', flower: '#ffe066' },
  autumn: { grass: '#a5b84a', grass2: '#94a640', tree: '#d8782a', tree2: '#a8531c', path: '#c9a06a', flower: '#e84a3a' },
  winter: { grass: '#e8eef6', grass2: '#d6e0ec', tree: '#2f5f4a', tree2: '#e8eef6', path: '#b8b0a6', flower: '#9fd0ff' },
};
const SPOTS = [
  { id: 'school', name: 'School', sub: 'lessons', x: 52, y: 70, door: [52, 74] },
  { id: 'tower', name: 'Puzzle Tower', sub: 'puzzles', x: 118, y: 70, door: [118, 74] },
  { id: 'library', name: 'Library', sub: 'openings', x: 190, y: 70, door: [190, 74] },
  { id: 'arena', name: 'Arena', sub: 'play games', x: 262, y: 70, door: [262, 74] },
  { id: 'garden', name: 'Endgame Garden', sub: 'endgames', x: 92, y: 164, door: [92, 120] },
  { id: 'hall', name: 'Elder\'s Hall', sub: 'exam & road', x: 222, y: 160, door: [222, 157], via: 188 },
];
const ROADY = 100;
let cv, cx, avatar = { x: 20, y: ROADY + 4, tx: 20, ty: ROADY + 4, path: [], cb: null, dir: 1 }, lastT = 0;
function fitWorld() {
  const st = $('#stage'), w = st.clientWidth, h = st.clientHeight; if (!w || !h) return;
  let s = Math.min(w / 320, h / 180); if (s >= 2) s = Math.floor(s * 2) / 2;
  const W = $('#world'); W.style.width = 320 * s + 'px'; W.style.height = 180 * s + 'px';
}
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; }
function drawVillage(t) {
  const v = VILL[S.cur], P = SEASON[v.season], p = cx, R = rng(hash(v.id));
  p.fillStyle = P.grass; p.fillRect(0, 0, 320, 180);
  for (let i = 0; i < 260; i++) { p.fillStyle = P.grass2; p.fillRect(Math.floor(R() * 320), Math.floor(R() * 180), 2, 1); }
  // backdrop
  if (v.id === 'fell' || v.id === 'kingspire' || v.id === 'grandmoor') {
    p.fillStyle = v.id === 'grandmoor' ? '#8a8aa0' : '#7a8aa8';
    for (let x = 0; x < 320; x += 40) { p.beginPath(); p.moveTo(x - 10, 26); p.lineTo(x + 20, 2 + (x % 80 ? 8 : 0)); p.lineTo(x + 50, 26); p.fill(); }
    p.fillStyle = '#f4f6fa'; for (let x = 0; x < 320; x += 40) { p.beginPath(); p.moveTo(x + 13, 9 + (x % 80 ? 5 : 0)); p.lineTo(x + 20, 2 + (x % 80 ? 8 : 0)); p.lineTo(x + 27, 9 + (x % 80 ? 5 : 0)); p.fill(); }
    p.fillStyle = P.grass; p.fillRect(0, 26, 320, 4);
  }
  if (v.id === 'rookhaven') { p.fillStyle = '#3a7ac8'; p.fillRect(0, 168, 320, 12); p.fillStyle = '#8ac0f0'; for (let x = (t * 6 | 0) % 12; x < 320; x += 12) p.fillRect(x, 171, 5, 1); p.fillStyle = '#8a5a2b'; p.fillRect(150, 160, 24, 10); }
  if (v.id === 'queensmere') { p.fillStyle = '#3a7ac8'; p.fillRect(140, 128, 40, 22); p.fillRect(136, 132, 48, 14); p.fillStyle = '#8ac0f0'; p.fillRect(146, 134, 8, 1); p.fillRect(162, 140, 10, 1); }
  // road
  p.fillStyle = P.path; p.fillRect(0, ROADY, 320, 10); p.fillStyle = 'rgba(0,0,0,.12)'; p.fillRect(0, ROADY + 9, 320, 1);
  for (const s of SPOTS) {
    p.fillStyle = P.path;
    if (s.via) { p.fillRect(s.via - 3, ROADY + 10, 6, s.door[1] - ROADY - 5); p.fillRect(s.via - 3, s.door[1], s.door[0] - s.via + 3, 6); }
    else if (s.y > ROADY) p.fillRect(s.door[0] - 3, ROADY + 10, 6, s.door[1] - ROADY - 6);
    else p.fillRect(s.door[0] - 3, s.door[1], 6, ROADY - s.door[1]);
  }
  // trees and flowers (away from buildings)
  const R2 = rng(hash(v.id + 't'));
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(R2() * 310) + 5, y = Math.floor(R2() * 150) + 28;
    if (Math.abs(y - ROADY - 5) < 12) continue;
    if (SPOTS.some(s => Math.abs(s.x - x) < (s.via ? 40 : 28) && y > (s.y > ROADY ? s.y - 50 : s.y - 50) && y < (s.y > ROADY ? s.y + 12 : s.y + 14))) continue;
    if (y > 166) continue;
    if (v.id === 'queensmere' && x > 128 && x < 192 && y > 120 && y < 156) continue;
    if (R2() < .5) { p.fillStyle = '#6a4424'; p.fillRect(x, y - 4, 2, 4); p.fillStyle = P.tree2; p.fillRect(x - 4, y - 12, 10, 8); p.fillStyle = P.tree; p.fillRect(x - 3, y - 14, 8, 8); p.fillRect(x - 5, y - 10, 12, 4); if (v.season === 'winter') { p.fillStyle = '#fff'; p.fillRect(x - 3, y - 14, 8, 2); } }
    else { p.fillStyle = P.flower; p.fillRect(x, y, 1, 1); p.fillRect(x + 3, y + 1, 1, 1); p.fillStyle = '#fff'; p.fillRect(x + 1, y + 2, 1, 1); }
  }
  // buildings
  for (const s of SPOTS) building(p, s, v, P, t);
  // gates
  gate(p, 312, true, S.open > S.cur || canOpenRoad(S.cur) === 'ok');
  if (S.cur > 0) gate(p, 4, false, true);
  // people
  person(p, 40, 80, v.teacher.look, t, 1, false);
  const ch = BOTS.find(b => b.elo === v.champ.elo) || BOTS[0];
  person(p, 292, 84, ch.look, t, -1, false);
  // avatar
  stepAvatar(t);
  person(p, avatar.x, avatar.y, PLAYER, t, avatar.dir, avatar.path.length > 0);
}
function building(p, s, v, P, t) {
  const roofs = { pawnbrook: '#c8553d', knightsford: '#7a1f2b', hollow: '#6b4e8a', rookhaven: '#2b5d8a', queensmere: '#8a3d8f', gambit: '#3f7a4a', elderwood: '#8a5a2b', fell: '#5a5a6a', grandmoor: '#4a5a7a', kingspire: '#c9a227' };
  const roof = roofs[v.id] || '#c8553d', wall = v.season === 'winter' ? '#e0dccf' : '#f4ecd2', dk = '#1d1b22';
  const x = s.x, y = s.door[1]; // ground line at the door
  const box = (X, Y, W, H, c) => { p.fillStyle = dk; p.fillRect(X - 1, Y - 1, W + 2, H + 2); p.fillStyle = c; p.fillRect(X, Y, W, H); };
  if (s.id === 'tower') {
    box(x - 9, y - 44, 18, 44, '#b8b0a0'); p.fillStyle = '#9a9284'; for (let i = 0; i < 6; i++) p.fillRect(x - 9 + (i % 2) * 6, y - 40 + i * 7, 8, 1);
    for (let i = 0; i < 4; i++) box(x - 9 + i * 5, y - 49, 3, 4, '#b8b0a0');
    p.fillStyle = dk; p.fillRect(x, y - 62, 1, 14); p.fillStyle = roof; p.fillRect(x + 1, y - 62, 8, 5);
    box(x - 3, y - 9, 6, 9, '#6a4424'); p.fillStyle = '#ffe27a'; p.fillRect(x - 2, y - 30, 4, 5);
    return;
  }
  if (s.id === 'garden') {
    const gy = s.door[1] + 6; p.fillStyle = '#6a4424';
    for (let i = 0; i <= 8; i++) { p.fillRect(x - 24 + i * 6, gy - 2, 2, 6); p.fillRect(x - 24 + i * 6, gy + 30, 2, 6); }
    p.fillRect(x - 24, gy, 50, 1); p.fillRect(x - 24, gy + 33, 50, 1);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { p.fillStyle = (r + c) % 2 ? '#b07f52' : '#ecdcb4'; p.fillRect(x - 18 + c * 6, gy + 5 + r * 6, 6, 6); }
    p.fillStyle = dk; p.fillRect(x - 8, gy + 9, 3, 4); p.fillRect(x + 4, gy + 21, 3, 4); p.fillStyle = '#fff'; p.fillRect(x - 7, gy + 10, 1, 2);
    return;
  }
  if (s.id === 'arena') {
    box(x - 22, y - 22, 44, 22, '#f4ecd2'); p.fillStyle = roof; for (let i = 0; i < 44; i += 8) p.fillRect(x - 22 + i, y - 22, 4, 22);
    p.fillStyle = dk; p.fillRect(x - 24, y - 26, 48, 4); p.fillStyle = roof; p.fillRect(x - 23, y - 25, 46, 2);
    for (const fx of [x - 20, x + 18]) { p.fillStyle = dk; p.fillRect(fx, y - 38, 1, 12); p.fillStyle = (Math.floor(t * 2) % 2) ? '#ffcc2e' : '#ffe27a'; p.fillRect(fx + 1, y - 38, 6, 4); }
    box(x - 5, y - 12, 10, 12, '#3a2a20');
    return;
  }
  const W = s.id === 'hall' ? 48 : 36, H = s.id === 'hall' ? 24 : 20;
  box(x - W / 2, y - H, W, H, wall);
  // roof
  p.fillStyle = dk; for (let i = 0; i < 9; i++) p.fillRect(x - W / 2 - 3 + i, y - H - 1 - i, W + 6 - i * 2, 1);
  p.fillStyle = roof; for (let i = 0; i < 8; i++) p.fillRect(x - W / 2 - 2 + i, y - H - 1 - i, W + 4 - i * 2, 1);
  if (v.season === 'winter') { p.fillStyle = '#fff'; for (let i = 5; i < 8; i++) p.fillRect(x - W / 2 - 2 + i, y - H - 1 - i, W + 4 - i * 2, 1); }
  box(x - 4, y - 10, 8, 10, '#6a4424'); p.fillStyle = '#ffcc2e'; p.fillRect(x + 2, y - 5, 1, 1);
  p.fillStyle = '#8fd3ff'; p.fillRect(x - W / 2 + 4, y - H + 5, 5, 5); p.fillRect(x + W / 2 - 9, y - H + 5, 5, 5);
  if (s.id === 'school') { box(x - 3, y - H - 16, 6, 7, wall); p.fillStyle = '#c9a227'; p.fillRect(x - 1, y - H - 14, 2, 3); }
  if (s.id === 'library') { p.fillStyle = '#8a3d2a'; p.fillRect(x - 13, y - 9, 3, 5); p.fillStyle = '#2b5d8a'; p.fillRect(x - 10, y - 9, 2, 5); p.fillStyle = '#3f7a4a'; p.fillRect(x + 9, y - 9, 3, 5); }
  if (s.id === 'hall') { p.fillStyle = '#c9a227'; p.fillRect(x - 2, y - H - 12, 4, 6); p.fillStyle = dk; p.fillRect(x - 6, y - 10, 12, 10); p.fillStyle = '#6a4424'; p.fillRect(x - 5, y - 9, 4, 9); p.fillRect(x + 1, y - 9, 4, 9); }
}
function gate(p, x, east, open) {
  p.fillStyle = '#1d1b22'; p.fillRect(x - 3, ROADY - 14, 3, 26); p.fillStyle = '#8a5a2b'; p.fillRect(x - 2, ROADY - 13, 1, 24);
  if (!open) { p.fillStyle = '#1d1b22'; p.fillRect(x - 12, ROADY + 1, 12, 3); p.fillStyle = '#d92b45'; p.fillRect(x - 11, ROADY + 2, 4, 1); p.fillStyle = '#fff'; p.fillRect(x - 7, ROADY + 2, 4, 1); }
}
function stepAvatar(t) {
  const dt = Math.min(0.05, t - lastT); lastT = t;
  const a = avatar;
  if (!a.path.length) return;
  const [tx, ty] = a.path[0], dx = tx - a.x, dy = ty - a.y, d = Math.hypot(dx, dy), sp = 110 * dt;
  if (d <= sp) { a.x = tx; a.y = ty; a.path.shift(); if (!a.path.length && a.cb) { const f = a.cb; a.cb = null; f(); } }
  else { a.x += dx / d * sp; a.y += dy / d * sp; if (Math.abs(dx) > 1) a.dir = Math.sign(dx); }
}
function walkTo(x, y, cb, via) {
  const a = avatar; a.path = [];
  if (Math.abs(a.y - (ROADY + 5)) > 2) { if (a.via) a.path.push([a.via, a.y]); a.path.push([a.via || a.x, ROADY + 5]); }
  a.via = via || 0;
  if (via) { a.path.push([via, ROADY + 5]); a.path.push([via, y]); a.path.push([x, y]); }
  else { a.path.push([x, ROADY + 5]); if (Math.abs(y - (ROADY + 5)) > 2) a.path.push([x, y]); }
  a.cb = cb;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { const l = a.path[a.path.length - 1]; a.x = l[0]; a.y = l[1]; a.path = []; a.cb = null; cb && cb(); }
}
function spots() {
  const nx = nextThing();
  $('#spots').innerHTML = SPOTS.map(s => `<button class="spot${nx && nx.spot === s.id ? ' hot' : ''}" data-s="${s.id}" style="left:${s.x / 3.2}%;top:${(s.y > ROADY ? s.y + 2 : s.y + 6) / 1.8}%">${s.name}<small>${s.sub}</small></button>`).join('')
    + `<button class="spot${canOpenRoad(S.cur) === 'ok' && S.open <= S.cur ? ' hot' : ''}" data-s="east" style="left:89%;top:${(ROADY + 16) / 1.8}%">${S.cur < 9 ? 'Road east ▶' : 'Summit'}<small>${S.cur < 9 ? esc(VILL[S.cur + 1].name) : 'the goal'}</small></button>`
    + (S.cur > 0 ? `<button class="spot" data-s="west" style="left:8%;top:${(ROADY + 16) / 1.8}%">◀ ${esc(VILL[S.cur - 1].name)}<small>road west</small></button>` : '')
    + `<button class="spot" data-s="teacher" style="left:${40 / 3.2}%;top:${26 / 1.8}%">${esc(VILL[S.cur].teacher.name)}</button>`;
  $('#spots').querySelectorAll('.spot').forEach(b => b.onclick = () => goSpot(b.dataset.s));
  const tags = [];
  if (nx) tags.push(`<div id="nextbox"><span>Next: <b>${esc(nx.label)}</b></span><button class="btn sm" id="nxGo">Go ▶</button></div>`);
  $('#tags').innerHTML = tags.join('');
  const g = $('#nxGo'); if (g) g.onclick = () => runNext();
}
function goSpot(id) {
  const s = SPOTS.find(x => x.id === id);
  const open = { school: openSchool, tower: openTower, library: openLibrary, arena: openArena, garden: openGarden, hall: openHall, teacher: openTeacher, east: () => travelAsk(S.cur + 1), west: () => travel(S.cur - 1) }[id];
  if (s) walkTo(s.door[0], s.door[1] + (s.via ? 3 : s.y > ROADY ? -2 : 4), open, s.via);
  else if (id === 'east') walkTo(300, ROADY + 5, open);
  else if (id === 'west') walkTo(14, ROADY + 5, open);
  else walkTo(48, 84, open);
}
function loop(ts) { if (!$('#play').classList.contains('on')) drawVillage(ts / 1000); requestAnimationFrame(loop); }

/* ================= progress logic ================= */
const lessonsOf = vi => VILL[vi].lessons;
const lessonsDone = vi => lessonsOf(vi).filter(l => S.done[l.id]).length;
const ex = vi => S.exam[VILL[vi].id] || (S.exam[VILL[vi].id] = {});
function canOpenRoad(vi) {
  if (vi >= 9) return 'last';
  const e = ex(vi);
  if (lessonsDone(vi) < lessonsOf(vi).length) return 'lessons';
  if (!e.pz) return 'puzzles';
  if (!e.ch) return 'champ';
  return 'ok';
}
function nextLesson(vi) { return lessonsOf(vi).find(l => !S.done[l.id]); }
function dueDeck() { const d = today(); return S.deck.filter(x => x.due <= d); }
function dueLines() { const d = today(), out = []; for (const op of window.OPENINGS) { if (op.v - 1 > S.open || op.v > freeV()) continue; op.lines.forEach((l, i) => { const k = op.id + ':' + i, st = S.op[k]; if (st && st.due <= d) out.push({ op, i, st }); }); } return out; }
function nextThing() {
  const vi = S.cur, dd = dueDeck().length;
  if (dd >= 8) return { label: `Review ${dd} past mistakes`, spot: 'tower', go: () => runDeck() };
  const nl = nextLesson(vi);
  if (nl) return { label: `Lesson: ${nl.title}`, spot: 'school', go: () => runLesson(vi, lessonsOf(vi).indexOf(nl)) };
  const r = canOpenRoad(vi);
  if (r === 'puzzles') return { label: `${VILL[vi].name} puzzle exam`, spot: 'hall', go: () => runExam(vi) };
  if (r === 'champ') return { label: `Challenge ${VILL[vi].champ.name}`, spot: 'hall', go: () => champGame(vi) };
  if (r === 'ok' && S.open <= vi) return { label: `Open the road to ${VILL[vi + 1].name}`, spot: 'hall', go: () => openHall() };
  if (vi < S.open) return { label: `Travel on to ${VILL[S.open].name}`, spot: 'east', go: () => travel(S.open) };
  const dl = dueLines().length;
  if (dl) return { label: `Openings review (${dl})`, spot: 'library', go: () => drillLines() };
  if (dd) return { label: `Review ${dd} past mistake${dd > 1 ? 's' : ''}`, spot: 'tower', go: () => runDeck() };
  return { label: 'Rated puzzles', spot: 'tower', go: () => runRated() };
}
function runNext() { const n = nextThing(); if (n) n.go(); }
$('#bNext').onclick = runNext;

function travelAsk(vi) {
  if (vi > 9) return panel(`<h2>The summit</h2><p>Kingspire is the last village. Your goal: <b>2000 rapid</b> and <b>2300 puzzles</b>. Keep training here as long as you like: every building has endless practice.</p>`);
  if (vi > S.open) {
    const r = canOpenRoad(S.cur);
    if (r === 'ok') return openHall();
    return panel(`<h2>The road is closed</h2><p>${roadText(S.cur)}</p><div class="row"><button class="btn" data-a="hall">Go to the Elder's Hall</button></div>`), act($('#sheet'), { hall: () => { closePanel(); openHall(); } });
  }
  travel(vi);
}
function travel(vi) {
  if (vi < 0 || vi > 9) return;
  if (vi >= freeV()) return paywall(vi);
  closePanel(); avatar.x = vi > S.cur ? 20 : 300; avatar.y = ROADY + 5; avatar.path = []; avatar.cb = null; S.cur = vi; save();
  hud(); spots();
  toast(`Welcome to ${VILL[vi].name}!`);
  if (!S.seenV) S.seenV = {};
  if (!S.seenV[VILL[vi].id]) { S.seenV[VILL[vi].id] = 1; save(); setTimeout(openTeacher, 600); }
}
function roadText(vi) {
  const r = canOpenRoad(vi), v = VILL[vi];
  return { lessons: `Finish the lessons in the School first (${lessonsDone(vi)} of ${lessonsOf(vi).length} done).`, puzzles: `Pass the puzzle exam in the Elder's Hall (7 of 10 puzzles at about ${v.exam}).`, champ: `Beat the village champion, ${esc(v.champ.name)} (about ${v.champ.elo}), in the Elder's Hall or the Arena.`, ok: 'The road is open!', last: 'This is the last village.' }[r];
}

/* ================= panels: buildings ================= */
function openTeacher() {
  const v = VILL[S.cur];
  panel(`<div class="who"><img class="port" src="${portrait('t' + v.id, v.teacher.look)}" alt=""><div><h2>${esc(v.teacher.name)}</h2><p class="muted" style="margin:0">${esc(v.teacher.role)}</p></div></div>
  <div class="say">${v.intro}</div>
  <p><b>To open the road east:</b> finish the ${lessonsOf(S.cur).length} lessons, pass the puzzle exam (about ${v.exam}) and beat ${esc(v.champ.name)} (about ${v.champ.elo}).</p>
  <p class="muted">Everything here is unlimited: practise as long as you like, every day.</p>
  <div class="row"><button class="btn" data-a="next">${esc((nextThing() || {}).label || 'Start')} ▶</button><button class="btn alt" data-a="plan">Today's plan</button></div>`);
  act($('#sheet'), { next: () => { closePanel(); runNext(); }, plan: openPlan });
}
function lessonLi(vi, l, i) {
  const d = S.done[l.id], now = !d && nextLesson(vi) === l;
  return `<button class="li${d ? ' done' : ''}${now ? ' now' : ''}" data-a="les" data-v="${vi}:${i}"><span class="ic">${d ? '✓' : i + 1}</span><span>${esc(l.title)}<small>${l.steps.length} steps${l.drill ? ' · then ' + esc(TNAME[l.drill] || l.drill) + ' practice' : ''}</small></span><span class="pill${d ? ' g' : now ? ' y' : ''}">${d ? 'Done' : now ? 'Next' : 'Open'}</span></button>`;
}
function openSchool() {
  const vi = S.cur, v = VILL[vi];
  let h = `<h2>School of ${esc(v.name)}</h2><p class="muted">${lessonsDone(vi)} of ${lessonsOf(vi).length} lessons done. Repeat any lesson whenever you like.</p><div class="list">${lessonsOf(vi).map((l, i) => lessonLi(vi, l, i)).join('')}</div>
  <h3>Board vision (endless)</h3><div class="list">
  <button class="li" data-a="coords"><span class="ic">a1</span><span>Find the square<small>30 seconds: click the named squares. Best: ${S.best.coords || 0}</small></span><span class="pill">Play</span></button>
  <button class="li" data-a="coordsb"><span class="ic">h8</span><span>Find the square (as Black)<small>The board seen from Black's side. Best: ${S.best.coordsb || 0}</small></span><span class="pill">Play</span></button>
  <button class="li" data-a="knight"><span class="ic"><img src="${pieceURL('wN')}" alt=""></span><span>Knight routes<small>Take the knight to the target in the fewest moves. Best streak: ${S.best.knight || 0}</small></span><span class="pill">Play</span></button></div>`;
  if (vi > 0) h += `<h3>Earlier villages</h3><div class="list">${VILL.slice(0, vi).map((w, j) => `<button class="li" data-a="older" data-v="${j}"><span class="ic">${j + 1}</span><span>${esc(w.name)}<small>${lessonsDone(j)} of ${lessonsOf(j).length} lessons done</small></span><span class="pill">Open</span></button>`).join('')}</div>`;
  panel(h);
  act($('#sheet'), { les: v2 => { const [a, b] = v2.split(':').map(Number); closePanel(); runLesson(a, b); }, coords: () => { closePanel(); runCoords(false); }, coordsb: () => { closePanel(); runCoords(true); }, knight: () => { closePanel(); runKnight(); }, older: j => olderSchool(+j) });
}
function olderSchool(j) {
  panel(`<h2>${esc(VILL[j].name)} lessons</h2><div class="list">${lessonsOf(j).map((l, i) => lessonLi(j, l, i)).join('')}</div><button class="btn alt" data-a="back">◀ Back</button>`);
  act($('#sheet'), { les: v2 => { const [a, b] = v2.split(':').map(Number); closePanel(); runLesson(a, b); }, back: openSchool });
}
function unlockedThemes() {
  const set = new Set();
  VILL.slice(0, Math.max(S.cur, S.open) + 1).forEach(v => v.lessons.forEach(l => { if (l.drill) set.add(l.drill); l.steps.forEach(s => s.ex && set.add(s.ex)); }));
  return [...set].filter(t => TI(t) >= 0);
}
function themeStats(t) { const s = S.ts[TI(t)]; return s ? s : [0, 0]; }
function openTower() {
  const dd = dueDeck().length, th = unlockedThemes();
  const weak = th.map(t => { const [n, k] = themeStats(t); return { t, n, rate: n ? k / n : 1 }; }).filter(x => x.n >= 5).sort((a, b) => a.rate - b.rate).slice(0, 3);
  panel(`<h2>Puzzle Tower</h2><p>Your puzzle rating: <b>${fmtR(S.pr, S.pn)}</b> · goal ${GOAL_PZ}. Puzzles come from real games (Lichess, 40,000 hand-picked) and adapt to your level.</p>
  <div class="list">
   <button class="li" data-a="rated"><span class="ic">★</span><span>Rated puzzles<small>Endless. Each one moves your rating up or down.</small></span><span class="pill y">Play</span></button>
   <button class="li" data-a="deck"><span class="ic">↺</span><span>Mistakes review<small>Puzzles you missed and mistakes from your games, brought back just before you forget. ${dd} due now, ${S.deck.length} in the deck.</small></span><span class="pill${dd ? ' r' : ''}">${dd ? dd + ' due' : 'Open'}</span></button>
   <button class="li" data-a="sprint"><span class="ic">⏱</span><span>Puzzle sprint<small>5 minutes, 3 lives, puzzles get harder. Best: ${S.best.sprint || 0}</small></span><span class="pill">Play</span></button>
  </div>
  ${weak.length ? `<h3>Your weakest themes</h3><div class="list">${weak.map(w => `<button class="li" data-a="theme" data-v="${w.t}"><span class="ic">!</span><span>${esc(TNAME[w.t] || w.t)}<small>${Math.round(w.rate * 100)}% solved of ${w.n}</small></span><span class="pill r">Train</span></button>`).join('')}</div>` : ''}
  <h3>Themes</h3><p class="muted" style="margin-top:0">More themes unlock as you travel.</p><div class="row">${th.map(t => { const [n, k] = themeStats(t); return `<button class="btn alt sm" data-a="theme" data-v="${t}">${esc(TNAME[t] || t)}${n ? ` · ${Math.round(k / n * 100)}%` : ''}</button>`; }).join('')}</div>`);
  act($('#sheet'), { rated: () => { closePanel(); runRated(); }, deck: () => { closePanel(); runDeck(); }, sprint: () => { closePanel(); runSprint(); }, theme: t => { closePanel(); runTheme(t); } });
}
function openLibrary() {
  const ops = window.OPENINGS, dl = dueLines().length;
  let h = `<h2>Library: openings</h2><p>Your repertoire: <b>1.e4</b> with White; <b>1...e5</b> and the <b>Queen's Gambit Declined</b> with Black. Learn a line once, then the trainer brings it back when it's due.</p>
  <div class="row" style="margin:8px 0"><button class="btn" data-a="drill"${dl ? '' : ' disabled'}>Review due lines (${dl})</button><button class="btn alt" data-a="drillall">Drill everything learned</button></div><div class="list">`;
  for (const op of ops) {
    const lock = op.v - 1 > S.open, pay = op.v > freeV();
    const learned = op.lines.filter((l, i) => S.op[op.id + ':' + i]).length;
    h += `<div class="li${lock || pay ? ' lock' : ''}" style="grid-template-columns:auto 1fr"><span class="ic"><img src="${pieceURL(op.side === 'w' ? 'wP' : 'bP')}" alt=""></span><span><b>${esc(op.name)}</b> <span class="pill">${op.side === 'w' ? 'White' : 'Black'}</span> <span class="muted" style="font-size:14px">${learned}/${op.lines.length} learned</span><small>${esc(op.about)}</small>
      ${lock ? `<small>Opens in ${esc(VILL[op.v - 1].name)}.</small>` : pay ? '<small>Full version</small>' : `<span class="row" style="margin-top:4px">${op.lines.map((l, i) => `<button class="btn ${S.op[op.id + ':' + i] ? 'alt' : ''} sm" data-a="learn" data-v="${op.id}:${i}">${esc(l.name)}${S.op[op.id + ':' + i] ? ' ✓' : ''}</button>`).join('')}</span>`}</span></div>`;
  }
  h += '</div>';
  panel(h);
  act($('#sheet'), { learn: v => { const [id, i] = v.split(':'); closePanel(); learnLine(ops.find(o => o.id === id), +i); }, drill: () => { closePanel(); drillLines(); }, drillall: () => { closePanel(); drillLines(true); } });
}
function openGarden() {
  panel(`<h2>Endgame Garden</h2><p>Play these out against the full-strength computer. Each one is a technique you must know by heart. Repeat until you can do it without thinking.</p><div class="list">${window.ENDGAMES.map(e => {
    const lock = e.v - 1 > S.open, pay = e.v > freeV(), d = S.eg[e.id];
    return `<button class="li${lock || pay ? ' lock' : ''}${d ? ' done' : ''}" data-a="${lock || pay ? 'lock' : 'eg'}" data-v="${e.id}"><span class="ic">${d ? '✓' : '♙'}</span><span>${esc(e.title)}<small>${lock ? 'Opens in ' + esc(VILL[e.v - 1].name) : pay ? 'Full version' : esc(e.tip)}</small></span><span class="pill">${{ mate: 'Mate in ' + e.n, promote: 'Promote', hold: 'Hold ' + e.n }[e.goal]}</span></button>`;
  }).join('')}</div>`);
  act($('#sheet'), { eg: id => { closePanel(); runEndgame(window.ENDGAMES.find(e => e.id === id)); }, lock: () => toast('Not open yet', true) });
}
function openArena() {
  const cap = botCap();
  const lvl = BOTS.filter(b => b.elo <= S.gr + 150).pop() || BOTS[0];
  panel(`<h2>Arena</h2><p>Your rapid rating: <b>${fmtR(S.gr, S.gn)}</b>. Rated games use a rapid clock, no hints and no takebacks. Casual games allow both.</p>
  <h3>Opponent</h3><div class="list">${BOTS.map(b => `<button class="li${b.elo > cap ? ' lock' : ''}${b === lvl ? ' now' : ''}" data-a="${b.elo > cap ? 'lock' : 'bot'}" data-v="${b.elo}"><span class="ic"><img src="${portrait('b' + b.elo, b.look)}" alt=""></span><span>${esc(b.name)}<small>about ${b.elo}${b === lvl ? ' · a good match for you' : ''}${b.elo > cap ? ' · full version' : ''}</small></span><span class="pill">${b.elo}</span></button>`).join('')}</div>
  <h3>Other</h3><div class="list"><button class="li" data-a="analysis"><span class="ic">?</span><span>Analysis board<small>Set up or paste any position and let the engine look at it.</small></span><span class="pill">Open</span></button>
  ${S.games.length ? `<button class="li" data-a="games"><span class="ic">≡</span><span>Your games<small>${S.games.length} saved. Review them and replay your mistakes.</small></span><span class="pill">Open</span></button>` : ''}</div>`);
  act($('#sheet'), { bot: e => setupGame(+e), lock: () => toast('Full version', true), analysis: () => { closePanel(); runAnalysis(); }, games: openGames });
}
function setupGame(elo, champ) {
  const b = BOTS.find(x => x.elo === elo) || BOTS[0];
  let rated = 1, clock = S.set.clock || '10+5', col = 'r';
  const draw = () => {
    panel(`<div class="who"><img class="port" src="${portrait('b' + b.elo, b.look)}" alt=""><div><h2>${esc(b.name)}</h2><p class="muted" style="margin:0">about ${b.elo}${champ != null ? ' · champion of ' + esc(VILL[champ].name) : ''}</p></div></div>
    <h3>Game</h3><div class="seg" id="gR"><button data-r="1" class="${rated ? 'on' : ''}">Rated</button><button data-r="0" class="${rated ? '' : 'on'}">Casual</button></div>
    <h3>Clock</h3><div class="seg" id="gC">${['10+0', '10+5', '15+10', '30+0', ...(rated ? [] : ['none'])].map(c => `<button data-c="${c}" class="${clock === c ? 'on' : ''}">${c === 'none' ? 'No clock' : c}</button>`).join('')}</div>
    <h3>Your colour</h3><div class="seg" id="gK">${[['w', 'White'], ['r', 'Random'], ['b', 'Black']].map(([k, n]) => `<button data-k="${k}" class="${col === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <p class="muted">${rated ? 'Rated: your rapid rating changes. Rapid means 10 minutes or more each.' : 'Casual: takebacks and hints allowed; your rating does not change.'}${champ != null ? ' Win this game to pass the champion test (any clock counts, rated or casual without takebacks or hints).' : ''}</p>
    <div class="row"><button class="btn" data-a="go">Play ▶</button></div>`);
    $('#gR').onclick = e => { const x = e.target.closest('button'); if (!x) return; rated = +x.dataset.r; if (rated && clock === 'none') clock = '10+5'; draw(); };
    $('#gC').onclick = e => { const x = e.target.closest('button'); if (!x) return; clock = x.dataset.c; draw(); };
    $('#gK').onclick = e => { const x = e.target.closest('button'); if (!x) return; col = x.dataset.k; draw(); };
    act($('#sheet'), { go: () => { S.set.clock = clock; save(); closePanel(); startGame({ bot: b, rated: !!rated, clock: clock === 'none' ? null : clock.split('+').map(Number), color: col === 'r' ? (Math.random() < .5 ? 'w' : 'b') : col, champ }); } });
  };
  draw();
}
function champGame(vi) { setupGame(VILL[vi].champ.elo, vi); }
function openHall() {
  const vi = S.cur, v = VILL[vi], e = ex(vi), ld = lessonsDone(vi), ln = lessonsOf(vi).length, r = canOpenRoad(vi);
  const chk = (ok, t, btn) => `<div class="li${ok ? ' done' : ''}" style="grid-template-columns:auto 1fr auto"><span class="ic">${ok ? '✓' : '·'}</span><span>${t}</span>${btn || ''}</div>`;
  panel(`<h2>Elder's Hall</h2><p>To earn your stamp for ${esc(v.name)}${vi < 9 ? ' and open the road east' : ', the final village'}, pass all three tests. Try as often as you like.</p>
  <div class="list">
   ${chk(ld >= ln, `Finish all lessons <small>${ld} of ${ln}</small>`, ld >= ln ? '' : '<button class="btn sm" data-a="school">School</button>')}
   ${chk(e.pz, `Puzzle exam: 7 of 10 puzzles at about ${v.exam}<small>${e.best != null ? 'Best so far: ' + e.best + '/10' : 'Unrated; new puzzles every try.'}</small>`, e.pz ? '' : '<button class="btn sm" data-a="exam">Take exam</button>')}
   ${chk(e.ch, `Beat ${esc(v.champ.name)} (about ${v.champ.elo})<small>A full game. No takebacks or hints.</small>`, e.ch ? '' : '<button class="btn sm" data-a="champ">Challenge</button>')}
  </div>
  ${vi < 9 ? (r === 'ok' ? `<div class="say ok">You passed! The road to <b>${esc(VILL[vi + 1].name)}</b> is open.</div><button class="btn" data-a="go">Travel to ${esc(VILL[vi + 1].name)} ▶</button>` : '') : (e.pz && e.ch ? '<div class="say ok"><b>You have conquered Kingspire.</b> You beat the 2000 champion and passed the 2300 puzzle exam. Keep your rating there with daily practice, and test yourself in real rapid games online.</div>' : '')}
  <h3>Already strong?</h3><p class="muted" style="margin-top:0">Take the placement test to skip ahead to the village that fits your level.</p><button class="btn alt sm" data-a="place">Placement test</button>`);
  act($('#sheet'), { school: () => { closePanel(); openSchool(); }, exam: () => { closePanel(); runExam(vi); }, champ: () => champGame(vi), go: () => { S.open = Math.max(S.open, vi + 1); save(); travel(vi + 1); }, place: () => { closePanel(); runPlacement(); } });
  if (r === 'ok' && S.open <= vi && vi < 9) { S.open = vi + 1; save(); spots(); }
}
function openMap() {
  panel(`<h2>The road to King</h2><p class="muted">Ten villages from your first move to 2000.</p><div class="list">${VILL.map((v, i) => {
    const here = i === S.cur, open = i <= S.open, pay = i >= freeV(), e = S.exam[v.id] || {};
    const stamp = e.pz && e.ch && lessonsDone(i) === lessonsOf(i).length;
    return `<button class="li${here ? ' now' : ''}${stamp ? ' done' : ''}${open ? '' : ' lock'}" data-a="${open ? 'go' : 'no'}" data-v="${i}"><span class="ic">${stamp ? '✓' : i + 1}</span><span>${esc(v.name)} <span class="pill">${v.band[0]}–${v.band[1]}</span><small>${esc(v.intro)}</small></span><span class="pill${here ? ' y' : ''}">${here ? 'Here' : open ? (pay ? 'Full version' : 'Travel') : 'Locked'}</span></button>`;
  }).join('')}</div>`);
  act($('#sheet'), { go: i => travel(+i), no: () => toast('Pass the Elder\'s Hall tests to open the road', true) });
}
$('#bMap').onclick = openMap;
function openPlan() {
  const d = day(), mins = S.set.plan, dd = dueDeck().length, dl = dueLines().length, nl = nextLesson(S.cur);
  const items = [];
  if (dd) items.push(['Warm up: review past mistakes', `${dd} due`, () => runDeck()]);
  if (dl) items.push(['Openings: review due lines', `${dl} due`, () => drillLines()]);
  if (nl) items.push([`Lesson: ${nl.title}`, 'School', () => runLesson(S.cur, lessonsOf(S.cur).indexOf(nl))]);
  items.push([`Rated puzzles: ${Math.max(10, Math.round(mins / 3))} puzzles`, `${d.p} solved today`, () => runRated()]);
  if (mins >= 30) items.push(['A rated rapid game, then review it', 'Arena', () => openArena()]);
  if (mins >= 60) items.push(['An endgame drill', 'Garden', () => openGarden()]);
  if (mins >= 90) items.push(['Train your weakest theme', 'Tower', () => openTower()]);
  panel(`<h2>Today's plan</h2><p>How long do you want to study each day? There is no limit: when the plan is done, keep going as long as you like.</p>
  <div class="seg" id="plM">${[15, 30, 60, 120, 240].map(m => `<button data-m="${m}" class="${mins === m ? 'on' : ''}">${m < 60 ? m + ' min' : m / 60 + ' h'}</button>`).join('')}</div>
  <p>Today: <b>${Math.round(d.m)} min</b> studied, ${d.p} puzzles (${d.po} solved), ${d.l} lessons, ${d.g} games. Streak: <b>${streak()}</b> days.</p>
  <div class="list">${items.map((x, i) => `<button class="li" data-a="it" data-v="${i}"><span class="ic">${i + 1}</span><span>${esc(x[0])}<small>${esc(x[1])}</small></span><span class="pill">Go</span></button>`).join('')}</div>
  <p class="muted">How fast can you reach 2000? Most adults who start from zero need 2 to 4 years of steady daily study; an hour a day with real games and reviews is a strong pace.</p>`);
  $('#plM').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.set.plan = +b.dataset.m; save(); openPlan(); };
  act($('#sheet'), { it: i => { closePanel(); items[+i][2](); } });
}
function openPass() {
  const solved = Object.keys(S.seen).length, sol = S.games.length;
  const ld = VILL.reduce((a, v, i) => a + lessonsDone(i), 0), lt = VILL.reduce((a, v) => a + v.lessons.length, 0);
  const pay = window.WW_PAY;
  panel(`<h2>Passport</h2>
  <div class="grid2"><div class="stat">Rapid rating<b>${fmtR(S.gr, S.gn)}</b><span class="muted">${S.gn} rated games</span></div><div class="stat">Puzzle rating<b>${fmtR(S.pr, S.pn)}</b><span class="muted">${S.pn} rated puzzles</span></div>
  <div class="stat">Lessons<b>${ld}/${lt}</b></div><div class="stat">Puzzles seen<b>${solved}</b></div><div class="stat">Streak<b>${streak()} days</b></div><div class="stat">Study time<b>${Math.round(Object.values(S.days).reduce((a, d) => a + d.m, 0) / 60 * 10) / 10} h</b></div></div>
  <h3>Rating history</h3><canvas class="graph" id="rg" width="600" height="160"></canvas><p class="muted" style="margin:2px 0">Gold: rapid · Blue: puzzles</p>
  <h3>Stamps</h3><div class="row">${VILL.map((v, i) => { const e = S.exam[v.id] || {}; const ok = e.pz && e.ch && lessonsDone(i) === lessonsOf(i).length; return `<span class="pill${ok ? ' g' : ''}">${ok ? '✓ ' : ''}${esc(v.name)}</span>`; }).join('')}</div>
  <h3>Settings</h3><div class="row"><button class="btn alt sm" data-a="snd">Sound: ${S.set.sound ? 'on' : 'off'}</button><button class="btn alt sm" data-a="crd">Coordinates: ${S.set.coords ? 'on' : 'off'}</button><button class="btn alt sm" data-a="aq">Always promote to queen: ${S.set.autoq ? 'on' : 'off'}</button><button class="btn alt sm" data-a="plan">Daily plan</button></div>
  <h3>Save and move your progress</h3><p class="muted" style="margin-top:0">Progress is saved in this browser. Save a backup file to keep it safe or move it to another device.</p>
  <div class="row"><button class="btn alt sm" data-a="bk">Save backup</button><label class="btn alt sm">Load backup<input type="file" id="ld" accept=".json,application/json" hidden></label><button class="btn alt sm" data-a="reset">Start over</button></div>
  ${pay ? `<h3>Version</h3><p style="margin:0">${pay.ok() ? 'Full version. Thank you!' : 'Trial · <button class="btn sm" data-a="buy">Unlock the full game</button>'}</p>` : ''}
  <h3>Credits</h3><p class="muted" style="margin-top:0;font-size:14px">Puzzles from the Lichess puzzle database (public domain, CC0). Font: Pixelify Sans (SIL Open Font License). Pieces, art and engine made for this game.</p>`);
  drawGraph($('#rg'));
  act($('#sheet'), {
    snd: () => { S.set.sound = S.set.sound ? 0 : 1; window.PTK_MUTE = !S.set.sound; save(); openPass(); },
    crd: () => { S.set.coords = S.set.coords ? 0 : 1; save(); BRD.coords(!!S.set.coords); openPass(); },
    aq: () => { S.set.autoq = S.set.autoq ? 0 : 1; BRD.autoQueen = !!S.set.autoq; save(); openPass(); },
    plan: openPlan, buy: () => paywall(null),
    bk: async () => {
      const name = 'pawn-to-king-backup-' + new Date().toISOString().slice(0, 10) + '.json', data = JSON.stringify(S);
      try { const dl = window.claude?.use ? await window.claude.use('downloads') : null; if (dl && dl.save) { await dl.save({ name, data, type: 'application/json' }); toast('Backup saved'); return; } } catch (e) {}
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Backup saved');
    },
    reset: () => { panel(`<h2>Start over?</h2><p>This deletes all progress in this browser. Save a backup first if you might want it back.</p><div class="row"><button class="btn red" data-a="yes">Delete everything</button><button class="btn alt" data-a="no">Cancel</button></div>`); act($('#sheet'), { yes: () => { S = fresh(); save(true); closePanel(); hud(); spots(); welcome(); }, no: openPass }); },
  });
  $('#ld').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const j = JSON.parse(await f.text()); if (!j || j.v !== 1 || typeof j.pr !== 'number') throw 0; S = Object.assign(fresh(), j); save(true); closePanel(); hud(); spots(); toast('Progress loaded'); } catch (x) { toast('That file is not a Pawn to King backup', true); } };
}
$('#bPass').onclick = openPass;
function drawGraph(c) {
  const x = c.getContext('2d'), W = c.width, H = c.height; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
  const P = S.hist.p, G = S.hist.g; if (!P.length && !G.length) { x.fillStyle = '#6b6658'; x.font = '20px "Pixelify Sans"'; x.fillText('Play rated puzzles and games to see your progress.', 20, 85); return; }
  const all = [...P, ...G], d0 = Math.min(...all.map(a => a[0])), d1 = Math.max(d0 + 1, ...all.map(a => a[0]));
  const lo = Math.min(300, ...all.map(a => a[1])) - 50, hi = Math.max(GOAL_PZ, ...all.map(a => a[1])) + 50;
  const X = d => 10 + (d - d0) / (d1 - d0) * (W - 20), Y = v => H - 8 - (v - lo) / (hi - lo) * (H - 16);
  x.strokeStyle = '#e0d8c0'; x.lineWidth = 1; for (const g of [GOAL_RAPID, GOAL_PZ]) { x.beginPath(); x.moveTo(0, Y(g)); x.lineTo(W, Y(g)); x.stroke(); }
  for (const [L, col] of [[G, '#e0a400'], [P, '#2563eb']]) { if (!L.length) continue; x.strokeStyle = col; x.lineWidth = 3; x.beginPath(); L.forEach((a, i) => i ? x.lineTo(X(a[0]), Y(a[1])) : x.moveTo(X(a[0]), Y(a[1]))); if (L.length === 1) x.lineTo(X(L[0][0]) + 4, Y(L[0][1])); x.stroke(); }
}
function openGames() {
  panel(`<h2>Your games</h2><div class="list">${S.games.slice().reverse().map((g, i) => `<button class="li" data-a="rv" data-v="${S.games.length - 1 - i}"><span class="ic">${g.res === 1 ? 'W' : g.res === 0 ? 'L' : '½'}</span><span>vs ${esc(g.name)} (${g.elo}) · you had ${g.color === 'w' ? 'White' : 'Black'}<small>${new Date(g.t).toLocaleDateString()} · ${g.moves.length} moves${g.acc != null ? ' · accuracy ' + g.acc + '%' : ''}${g.rated ? ' · rated' : ''}</small></span><span class="pill">Review</span></button>`).join('')}</div>`);
  act($('#sheet'), { rv: i => { closePanel(); reviewGame(S.games[+i]); } });
}

/* ================= paywall ================= */
function paywall(v) {
  const p = window.WW_PAY; if (!p) return;
  panel(`<h2>${v != null ? 'On to ' + esc(VILL[v].name) + '?' : 'The full game'}</h2>
  <p>The trial covers the first ${p.free} villages. The full game opens all ten villages, every lesson, all 40,000 puzzles, every bot up to 2250, the whole opening library and every endgame drill.</p>
  <p><b>${esc(p.price)}</b>, paid once. No subscription.</p>
  <div class="row"><a class="btn" href="${esc(p.checkout)}" target="_blank" rel="noopener">Buy the full game</a></div>
  <h3>Already bought it?</h3><p class="muted" style="margin:0;font-size:14px">Your licence key is in the email from the shop.</p>
  <form class="row" id="lkf" style="margin-top:6px"><input type="text" id="lki" placeholder="Licence key" autocomplete="off" spellcheck="false" style="flex:1 1 220px"><button class="btn">Unlock</button></form><p class="muted" id="lkm"></p>`);
  $('#lkf').addEventListener('submit', async e => {
    e.preventDefault(); const m = $('#lkm'), k = $('#lki').value.trim(); if (!k) return; m.textContent = 'One moment…';
    let r; try { r = await p.activate(k); } catch (x) { r = { ok: false, msg: 'No connection. Please try again.' }; }
    if (!r.ok) { m.textContent = r.msg || 'That key doesn\'t work.'; return; }
    closePanel(); toast('Full version unlocked!'); hud(); spots(); if (v != null) travel(v);
  });
}

/* ================= board view ================= */
const BRD = new Board($('#board'));
BRD.coords(!!S.set.coords); BRD.autoQueen = !!S.set.autoq;
let MODE = null;
function sizeBoard() {
  const z = $('#bzone'), phone = innerWidth <= 820;
  const w = phone ? innerWidth - 16 : z.clientWidth - 40, h = phone ? innerHeight * .56 : z.clientHeight - 30;
  const s = Math.max(240, Math.floor(Math.min(w, h) / 8) * 8);
  $('#board').style.width = $('#board').style.height = s + 'px';
  $('#evalbar').style.height = s + 'px';
}
addEventListener('resize', () => { if ($('#play').classList.contains('on')) sizeBoard(); });
function openBoard(title, mode) {
  if (MODE && MODE.stop) MODE.stop();
  MODE = mode || {};
  closePanel();
  $('#play').classList.add('on'); $('#stitle').textContent = title;
  $('#sbody').innerHTML = ''; $('#sctl').innerHTML = '';
  $('#evalbar').classList.remove('on');
  BRD.interactive = false; BRD.canMove = null; BRD.onMove = null; BRD.onClick = null; BRD.marks = ''; BRD.arrows = ''; BRD.stars = ''; BRD.last = null; BRD.check = null; BRD.flash = null; BRD.sel = null; BRD.dests = [];
  document.documentElement.style.setProperty('--toph', $('#top').offsetHeight + 'px');
  sizeBoard(); BRD.draw();
}
function closeBoard() {
  if (MODE && MODE.stop) MODE.stop();
  if (MODE && MODE.confirmLeave && !MODE.confirmLeave()) return;
  MODE = null; ENG.reset();
  $('#play').classList.remove('on'); hud(); spots();
}
$('#back').onclick = () => { if (MODE && MODE.onBack) MODE.onBack(); else closeBoard(); };
const side = (body, ctl) => { if (body != null) $('#sbody').innerHTML = body; if (ctl != null) $('#sctl').innerHTML = ctl; };
// show a position: pos is a Chess.Pos
function show(pos, lastUci, anim = true) {
  BRD.set(pos.fen(), anim);
  BRD.last = lastUci ? [lastUci.slice(0, 2), lastUci.slice(2, 4)] : null;
  BRD.check = pos.inCheck() ? C.sqName(pos.k[pos.turn >> 3]) : null;
  BRD.draw();
}
function allowMoves(pos, colorOk, cb) {
  BRD.interactive = true;
  BRD.canMove = sq => {
    const s = C.sqOf(sq), p = pos.b[s]; if (!p || (p & 8) !== pos.turn || (colorOk != null && pos.turn !== colorOk)) return [];
    return pos.legal().filter(m => C.mFrom(m) === s).map(m => C.sqName(C.mTo(m)));
  };
  BRD.onMove = (f, t, pr) => {
    const m = pos.legal().find(x => C.sqName(C.mFrom(x)) === f && C.sqName(C.mTo(x)) === t && (!C.mPromo(x) || C.SYM[C.mPromo(x)] === (pr || 'q')));
    if (m == null) return;
    cb(m);
  };
}
function playSound(pos, m, before) { // before = was there a piece on the target square
  if (pos.inCheck()) beep('check'); else beep(before ? 'capture' : 'move');
}
function doMove(pos, m) { const cap = pos.b[C.mTo(m)] || (C.mFlag(m) & C.F_EP); const san = pos.san(m); const uci = pos.uci(m); pos.make(m); show(pos, uci); playSound(pos, m, cap); return { san, uci }; }
function shake() { const b = $('#board'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); beep('bad'); }
const sideToName = t => t ? 'Black' : 'White';

/* ================= lessons ================= */
async function runLesson(vi, li) {
  const v = VILL[vi], L = v.lessons[li];
  if (vi >= freeV()) return paywall(vi);
  // expand example steps into real puzzles
  const steps = [];
  openBoard(L.title, { onBack: () => closeBoard() });
  side('<p>Loading…</p>', '');
  for (const st of L.steps) {
    if (!st.ex) { steps.push(st); continue; }
    const r = Math.max(450, (v.band[0] + v.band[1]) / 2 + 100);
    try {
      const pz = await pickPuzzles({ r, span: 200, theme: st.ex, n: st.n || 2, short: true, seed: hash(L.id + st.ex), sort: true });
      pz.forEach((p, i) => steps.push({ pz: p, theme: st.ex, k: i + 1, of: pz.length }));
    } catch (e) {}
  }
  let i = 0, ok = false;
  const tlook = v.teacher.look;
  if (!MODE) return;
  const head = () => `<div class="who" style="gap:8px"><img class="port" style="width:48px;height:48px" src="${portrait('t' + v.id, tlook)}" alt=""><div><b>${esc(v.teacher.name)}</b><div class="dots">${steps.map((s, j) => `<i class="${j < i ? 'd' : j === i ? 'c' : ''}"></i>`).join('')}</div></div></div>`;
  const ctl = (canNext) => `<button class="btn alt" data-a="prev"${i ? '' : ' disabled'}>◀</button><button class="btn" data-a="next"${canNext ? '' : ' disabled'}>${i === steps.length - 1 ? 'Finish ✓' : 'Next ▶'}</button><span style="flex:1"></span>`;
  const bind = (extra = {}) => act($('#play'), { prev: () => { if (i) { i--; render(); } }, next: () => { if (i < steps.length - 1) { i++; render(); } else finish(); }, ...extra });
  const done = (msg, cls = 'ok') => { ok = true; const n = $('#sbody .fb'); if (n) { n.className = 'say fb ' + cls; n.innerHTML = msg; } const nb = $('#sctl [data-a=next]'); if (nb) nb.disabled = false; if (cls === 'ok') beep('good'); };
  function finish() {
    if (!S.done[L.id]) { S.done[L.id] = 1; day().l++; }
    save(); hud();
    const nl = nextLesson(vi);
    side(head() + `<div class="say ok"><b>Lesson complete!</b> ${L.drill ? 'Now lock it in with some practice puzzles at your level.' : ''}</div>`,
      (L.drill ? `<button class="btn" data-a="drill">Practise: ${esc(TNAME[L.drill] || L.drill)} ▶</button>` : '') + (nl ? `<button class="btn ${L.drill ? 'alt' : ''}" data-a="nl">Next lesson: ${esc(nl.title)}</button>` : '') + '<button class="btn alt" data-a="vil">Village</button>');
    beep('end');
    act($('#play'), { drill: () => runTheme(L.drill, 8), nl: () => runLesson(vi, lessonsOf(vi).indexOf(nl)), vil: closeBoard });
  }
  function render() {
    const st = steps[i]; ok = false;
    BRD.interactive = false; BRD.onClick = null; BRD.marks = ''; BRD.arrows = ''; BRD.stars = ''; BRD.last = null; BRD.check = null; BRD.flash = null; BRD.sel = null; BRD.dests = [];
    if (st.say != null && st.stars == null) {
      const fen = st.fen === 'start' ? C.START : st.fen;
      if (fen) { BRD.setFlip(false); BRD.set(fen, false); }
      else if (!BRD.fen) BRD.set('8/8/8/8/8/8/8/8 w - - 0 1', false);
      BRD.marks = st.marks || ''; BRD.arrows = st.arrows || ''; BRD.draw();
      side(head() + `<div class="say">${st.say}</div>`, ctl(true)); bind(); return;
    }
    if (st.stars) return starsStep(st);
    if (st.click) return clickStep(st);
    if (st.quiz) return quizStep(st);
    if (st.task) return taskStep(st);
    if (st.play) return playStep(st);
    if (st.pz) return pzStep(st);
  }
  function starsStep(st) {
    const t = st.stars[0], from = st.stars.slice(1);
    let at = from, left = new Set(st.at.split(' ')), moves = 0;
    const best = starBest(t, from, [...left]);
    const put = () => { const b = {}; b[at] = 'w' + t; BRD.set(fenOf(b), true); BRD.stars = [...left].join(' '); BRD.draw(); };
    BRD.setFlip(false); BRD.set('8/8/8/8/8/8/8/8 w - - 0 1', false); put();
    side(head() + `<div class="say">${st.say || 'Collect the stars.'}</div><p class="muted">Moves: <b id="mvn">0</b> · best possible: ${best}</p><div class="say fb info">Click the piece, then a square.</div>`, ctl(false) + '<button class="btn alt" data-a="again">Restart</button>');
    bind({ again: () => starsStep(st) });
    BRD.interactive = true;
    BRD.canMove = sq => sq === at ? reach(t, at) : [];
    BRD.onMove = (f, to) => {
      at = to; moves++; $('#mvn').textContent = moves;
      if (left.delete(to)) beep('star'); else beep('move');
      put();
      if (!left.size) { BRD.interactive = false; done(moves <= best ? `All stars in ${moves} moves. Perfect!` : `Done in ${moves} moves. (Best is ${best}: try again for a perfect score?)`); }
    };
  }
  function clickStep(st) {
    const fen = st.fen === 'start' ? C.START : (st.fen || '8/8/8/8/8/8/8/8 w - - 0 1');
    BRD.setFlip(false); BRD.set(fen, false);
    const ans = new Set(st.ans.split(' ')), got = new Set();
    BRD.coords(st.coords ? true : !!S.set.coords);
    side(head() + `<div class="say">${st.click}</div><div class="say fb info">${ans.size > 1 ? `Found 0 of ${ans.size}.` : 'Click a square.'}</div>`, ctl(false)); bind();
    BRD.interactive = true; BRD.canMove = null;
    BRD.onClick = sq => {
      if (ok) return;
      if (ans.has(sq) && !got.has(sq)) { got.add(sq); beep('star'); BRD.flash = [...got].map(s => [s, 'good']); BRD.draw(); if (got.size === ans.size) { done('Correct!'); BRD.coords(!!S.set.coords); } else $('#sbody .fb').innerHTML = `Found ${got.size} of ${ans.size}.`; }
      else if (!got.has(sq)) { BRD.flash = [...[...got].map(s => [s, 'good']), [sq, 'badsq']]; BRD.draw(); beep('bad'); $('#sbody .fb').innerHTML = `That was ${sq}. Try again.`; }
    };
  }
  function quizStep(st) {
    const fen = st.fen === 'start' ? C.START : st.fen;
    if (fen) { BRD.setFlip(false); BRD.set(fen, false); }
    BRD.draw();
    side(head() + `<div class="say">${st.quiz}</div><div class="opts">${st.opts.map((o, j) => `<button class="opt" data-a="op" data-v="${j}">${esc(o)}</button>`).join('')}</div><div class="say fb info">Choose an answer.</div>`, ctl(false));
    bind({ op: (j, b) => { if (ok) return; if (+j === st.a) { b.classList.add('right'); done('Right! ' + (st.why || '')); } else { b.classList.add('wrong'); beep('bad'); $('#sbody .fb').className = 'say fb bad'; $('#sbody .fb').innerHTML = 'Not quite. Try again.'; } } });
  }
  function taskStep(st) {
    const pos = new C.Pos(st.fen), sol = st.sol.split(' '), alts = (st.ok || '').split(' ').filter(Boolean);
    const me = pos.turn; let k = 0, wrong = 0;
    BRD.setFlip(me === C.BLACK); show(pos, null, false);
    side(head() + `<div class="say">${st.task}</div><div class="say fb info">${sideToName(me)} to move.</div>`, ctl(false) + '<button class="btn alt" data-a="hint">Hint</button><button class="btn alt" data-a="show">Show</button>');
    const expect = () => pos.parse(sol[k]);
    bind({ hint: () => { const m = expect(); if (m != null) { BRD.marks = C.sqName(C.mFrom(m)); BRD.draw(); } }, show: () => { const m = expect(); if (m != null) { BRD.arrows = pos.uci(m).slice(0, 4); BRD.draw(); } } });
    const go = () => allowMoves(pos, me, m => {
      const want = expect(), u = pos.uci(m);
      let good = m === want || (k === 0 && alts.some(a => pos.parse(a) === m)) || (k > 0 && want != null && C.mTo(m) === C.mTo(want) && pos.b[C.mFrom(m)] === pos.b[C.mFrom(want)]);
      if (!good && st.mate) { pos.make(m); good = pos.status() === 'checkmate'; pos.unmake(); }
      if (!good && want == null) good = true;
      if (!good) { wrong++; shake(); $('#sbody .fb').className = 'say fb bad'; $('#sbody .fb').innerHTML = wrong > 1 ? 'Not that. Use Hint if you are stuck.' : 'Not quite. Try again.'; BRD.sel = null; BRD.dests = []; show(pos, null); return; }
      BRD.arrows = ''; BRD.marks = '';
      doMove(pos, m); k++;
      if (st.mate && pos.status() === 'checkmate') { BRD.interactive = false; return done('Checkmate! ✓'); }
      if (k >= sol.length) { BRD.interactive = false; return done('Correct! ✓'); }
      // opponent reply
      BRD.interactive = false;
      setTimeout(async () => {
        let r = pos.parse(sol[k]);
        if (r == null) { const t = await ENG.call('think', pos.fen(), { time: 300 }); r = t && t.move ? pos.parse(t.move) : null; }
        if (r != null) doMove(pos, r);
        k++;
        if (k >= sol.length) return done('Correct! ✓');
        $('#sbody .fb').className = 'say fb info'; $('#sbody .fb').innerHTML = 'Good. Keep going.';
        go();
      }, 450);
    });
    go();
  }
  function playStep(st) { lessonPlay(st, head, ctl, bind, done); }
  function pzStep(st) {
    side(head() + `<div class="say">Example ${st.k} of ${st.of}: <b>${esc(TNAME[st.theme] || st.theme)}</b>. Find the best move.</div><div class="say fb info">Watch the opponent's move first…</div>`, ctl(false) + '<button class="btn alt" data-a="hint">Hint</button><button class="btn alt" data-a="sol">Solution</button>');
    const run = solvePuzzle(st.pz, {
      onResult: (won) => { done(won ? 'Solved! ✓' : 'You can look at it again, or go on.', won ? 'ok' : 'info'); },
      fb: (msg, cls) => { const n = $('#sbody .fb'); if (n) { n.className = 'say fb ' + (cls || 'info'); n.innerHTML = msg; } },
    });
    bind({ hint: () => run.hint(), sol: () => run.solution() });
  }
  render();
}
function fenOf(b) { let s = ''; for (let r = 8; r >= 1; r--) { let e = 0; for (const f of 'abcdefgh') { const p = b[f + r]; if (!p) { e++; continue; } if (e) { s += e; e = 0; } s += p[0] === 'w' ? p[1] : p[1].toLowerCase(); } if (e) s += e; if (r > 1) s += '/'; } return s + ' w - - 0 1'; }
function reach(t, sq) {
  const f = 'abcdefgh'.indexOf(sq[0]), r = +sq[1] - 1, out = [];
  const add = (x, y) => { if (x >= 0 && x < 8 && y >= 0 && y < 8) out.push('abcdefgh'[x] + (y + 1)); };
  const ray = (dx, dy) => { for (let k = 1; k < 8; k++) add(f + dx * k, r + dy * k); };
  if (t === 'R' || t === 'Q') { ray(1, 0); ray(-1, 0); ray(0, 1); ray(0, -1); }
  if (t === 'B' || t === 'Q') { ray(1, 1); ray(-1, 1); ray(1, -1); ray(-1, -1); }
  if (t === 'K') for (const [a, b] of [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]) add(f + a, r + b);
  if (t === 'N') for (const [a, b] of [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]]) add(f + a, r + b);
  if (t === 'P') { add(f, r + 1); if (r === 1) add(f, r + 2); }
  return out;
}
function starBest(t, from, stars) {
  // breadth-first search over (square, stars left)
  const idx = Object.fromEntries(stars.map((s, i) => [s, i])), full = (1 << stars.length) - 1;
  const seen = new Set([from + ':0']); let q = [[from, 0]], d = 0;
  while (q.length && d < 40) {
    const nq = [];
    for (const [s, m] of q) {
      if (m === full) return d;
      for (const n of reach(t, s)) { const nm = idx[n] != null ? m | (1 << idx[n]) : m; const k = n + ':' + nm; if (!seen.has(k)) { seen.add(k); nq.push([n, nm]); } }
    }
    q = nq; d++;
  }
  return d;
}
// play a position out against the engine (lessons and the garden)
function lessonPlay(st, head, ctl, bind, done, onFinish) {
  const pos = new C.Pos(st.fen === 'start' ? C.START : st.fen);
  const me = st.side === 'b' ? C.BLACK : st.side === 'w' ? C.WHITE : (st.goal === 'game' ? C.WHITE : pos.turn);
  let myMoves = 0, over = false;
  BRD.setFlip(me === C.BLACK); show(pos, null, false);
  const goalTxt = { mate: `Checkmate within ${st.n} moves.`, promote: `Promote your pawn (and keep the new queen) within ${st.n} moves.`, hold: `Don't lose for ${st.n} moves.`, game: 'Play the game to the end.' }[st.goal];
  side(head() + `<div class="say">${st.play}</div><p class="muted">${goalTxt}</p><p>Your moves: <b id="myn">0</b>${st.n ? ' / ' + st.n : ''}</p><div class="say fb info">${pos.turn === me ? 'Your move.' : 'The computer moves first.'}</div>`, ctl(false) + '<button class="btn alt" data-a="again">Restart</button>');
  bind({ again: () => lessonPlay(st, head, ctl, bind, done, onFinish) });
  const fb = (m, c) => { const n = $('#sbody .fb'); if (n) { n.className = 'say fb ' + (c || 'info'); n.innerHTML = m; } };
  const fail = (m) => { over = true; BRD.interactive = false; fb(m + ' Press Restart to try again.', 'bad'); beep('bad'); onFinish && onFinish(false); };
  const win = (m) => { over = true; BRD.interactive = false; done(m); onFinish && onFinish(true); };
  const myMat = () => pos.material()[me >> 3];
  const myPawns = () => { let n = 0; for (let s = 0; s < 128; s++) if (!(s & 0x88) && pos.b[s] === (C.P | me)) n++; return n; };
  const startMat = myMat();
  async function botTurn() {
    if (over) return;
    await new Promise(r => setTimeout(r, 350));
    const r = st.goal === 'game' ? await ENG.call('botMove', pos.fen(), st.bot || 250) : await ENG.call('think', pos.fen(), { time: 500 });
    if (!r || !r.move || over || !MODE) return;
    const m = pos.parse(r.move); if (m == null) return;
    const promoted = C.mPromo(m);
    doMove(pos, m);
    const s = pos.status();
    if (s === 'checkmate') return st.goal === 'game' ? win('Checkmated this time, but you finished your first game! Review the moves in your head: where could you have done better?') : fail('Checkmate. You lost.');
    if (st.goal === 'game' && s) return win('Draw. You finished your first game!');
    if (s) return st.goal === 'hold' ? win('Draw! You held it. ✓') : fail('That\'s a draw (' + ({ stalemate: 'stalemate', fifty: '50-move rule', repetition: 'repetition', material: 'not enough material' }[s]) + ').');
    if (st.goal === 'hold' && (promoted || myMat() < startMat - 250)) return fail('The position is lost.');
    if (st.goal === 'promote' && !myPawns()) return fail('Your pawn was lost.');
    fb('Your move.');
    myTurn();
  }
  function myTurn() {
    allowMoves(pos, me, m => {
      const promo = C.mPromo(m), to = C.mTo(m);
      doMove(pos, m); myMoves++; $('#myn').textContent = myMoves; BRD.interactive = false;
      const s = pos.status();
      if (s === 'checkmate') return win(st.goal === 'game' ? 'Checkmate! You won your first game!' : 'Checkmate! ✓');
      if (s) { if (st.goal === 'hold' || st.goal === 'game') return win('Draw. ✓'); return fail('Oh no, ' + ({ stalemate: 'stalemate', fifty: '50-move rule', repetition: 'repetition', material: 'not enough material' }[s]) + '. That\'s only a draw.'); }
      if (st.goal === 'promote' && promo && (!pos.attacked(to, pos.turn) || pos.attacked(to, me))) return win('Promoted! ✓');
      if (st.goal === 'hold' && myMoves >= st.n) return win(`You held for ${st.n} moves. ✓`);
      if (st.n && st.goal !== 'hold' && st.goal !== 'game' && myMoves >= st.n) return fail(`Out of moves (${st.n}).`);
      fb('Thinking…');
      botTurn();
    });
  }
  if (pos.turn === me) myTurn(); else botTurn();
  MODE.stop = () => { over = true; };
}

/* ================= puzzles ================= */
// Lichess format: moves[0] is the opponent's move, then the solution alternates.
function solvePuzzle(pz, o) {
  const pos = new C.Pos(pz.fen), mv = pz.moves;
  let k = 0, failed = false, finished = false, hinted = false;
  const me = pos.turn ^ 8;
  BRD.setFlip(me === C.BLACK); show(pos, null, false); BRD.interactive = false;
  const fb = o.fb || (() => {});
  const opp = () => { const m = pos.parse(mv[k]); if (m == null) return; doMove(pos, m); k++; };
  const T = setTimeout(() => { opp(); fb(`${sideToName(me)} to move. Find the best move.`, 'info'); wait(); }, 650);
  function wait() {
    allowMoves(pos, me, m => {
      if (finished) return;
      const want = pos.parse(mv[k]);
      let good = m === want;
      if (!good) { pos.make(m); good = pos.status() === 'checkmate'; pos.unmake(); }
      if (!good) {
        if (!failed) { failed = true; fb('Not the best move. Try again, or see the solution.', 'bad'); o.onFail && o.onFail(); }
        shake(); show(pos, mv[k - 1]); return;
      }
      doMove(pos, m); k++;
      if (k >= mv.length || pos.status() === 'checkmate') return end(true);
      fb('Good! Keep going…', 'ok'); BRD.interactive = false;
      setTimeout(() => { opp(); wait(); }, 450);
    });
  }
  function end(solved) {
    finished = true; BRD.interactive = false;
    const won = solved && !failed && !hinted;
    beep(won ? 'good' : 'move');
    o.onResult && o.onResult(won, { failed, hinted });
  }
  return {
    hint: () => { if (finished || k >= mv.length) return; hinted = true; const m = pos.parse(mv[k]); if (m != null) { BRD.marks = C.sqName(C.mFrom(m)); BRD.draw(); } },
    solution: () => {
      if (finished) return; failed = true; BRD.interactive = false;
      const step = () => { if (k >= mv.length) return end(false); const m = pos.parse(mv[k]); if (m == null) return end(false); BRD.arrows = pos.uci(m).slice(0, 4); doMove(pos, m); k++; setTimeout(step, 700); };
      step();
    },
    stop: () => clearTimeout(T),
    pos,
  };
}
function recordPuzzle(pz, won, rated) {
  S.seen[pz.id] = 1;
  const d = day(); d.p++; if (won) d.po++;
  for (const t of pz.th) { const s = S.ts[t] || (S.ts[t] = [0, 0]); s[0]++; if (won) s[1]++; }
  let delta = null;
  if (rated) delta = pzRate(pz.r, won);
  if (!won && !S.deck.some(x => x.id === pz.id)) S.deck.push({ k: 'p', id: pz.id, fen: pz.fen, moves: pz.moves, r: pz.r, th: pz.th, due: today() + 1, iv: 1 });
  if (Object.keys(S.seen).length > 30000) S.seen = {};
  save(); hud();
  return delta;
}
const thNames = pz => pz.th.map(t => THEMES[t]).filter(t => !['short', 'long', 'veryLong', 'crushing', 'advantage', 'equality', 'middlegame', 'oneMove', 'master', 'mate'].includes(t)).map(t => TNAME[t] || t).join(', ');
function puzzleSession(o) {
  // o: {title, next: async()=>puzzle|null, rated, header()}
  let cur = null, run = null, n = 0;
  openBoard(o.title, { stop: () => run && run.stop() });
  const fb = (msg, cls) => { const x = $('#pfb'); if (x) { x.className = 'say ' + (cls || 'info'); x.innerHTML = msg; } };
  async function next() {
    side(`<p>Loading puzzle…</p>`, '');
    let p; try { p = await o.next(n); } catch (e) { side('<div class="say bad">Couldn\'t load the puzzles. Check your connection and try again.</div>', '<button class="btn" data-a="retry">Retry</button>'); act($('#play'), { retry: next }); return; }
    if (!p) return o.end ? o.end() : closeBoard();
    cur = p; n++;
    side(`${o.header ? o.header() : ''}<div class="say" id="pfb">Watch the opponent's move…</div><p class="muted" id="pinfo">${o.rated ? 'Rated puzzle' : ''}</p>`,
      `<button class="btn alt" data-a="hint">Hint</button><button class="btn alt" data-a="sol">Solution</button><span style="flex:1"></span><button class="btn" data-a="next" disabled>Next ▶</button>`);
    BRD.marks = ''; BRD.arrows = '';
    run = solvePuzzle(p, {
      fb,
      onFail: () => o.onFail && o.onFail(p),
      onResult: (won, info) => {
        const delta = o.onResult ? o.onResult(p, won, info) : null;
        fb((won ? 'Solved! ✓' : 'Not solved this time. It goes to your mistakes deck.') + (delta != null ? ` <b>${delta >= 0 ? '+' : ''}${delta}</b> → ${fmtR(S.pr, S.pn)}` : ''), won ? 'ok' : 'bad');
        $('#pinfo').innerHTML = `Puzzle rating ${p.r} · ${esc(thNames(p))} · <a href="https://lichess.org/training/${p.id}" target="_blank" rel="noopener">source</a>`;
        const nb = $('#sctl [data-a=next]'); if (nb) { nb.disabled = false; nb.focus(); }
        if (o.auto && won) setTimeout(() => { if (cur === p) next(); }, 700);
      },
    });
    act($('#play'), { hint: () => run.hint(), sol: () => run.solution(), next: () => next(), ...(o.extra || {}) });
  }
  MODE.next = next;
  next();
}
async function runRated() {
  const tries = new Set();
  puzzleSession({
    title: 'Rated puzzles', rated: true,
    header: () => `<p>Your rating: <b>${fmtR(S.pr, S.pn)}</b> · today ${day().po}/${day().p} solved</p>`,
    next: async () => { const r = Math.min(pzCap(), Math.max(350, S.pr + Math.round((Math.random() - .35) * 160))); const [p] = await pickPuzzles({ r, span: 70, exclude: tries }); tries.add(p.id); return p; },
    onResult: (p, won) => recordPuzzle(p, won, true),
  });
}
function runTheme(t, count) {
  const tries = new Set(); let done = 0;
  puzzleSession({
    title: TNAME[t] || t, rated: true,
    header: () => `<p><b>${esc(TNAME[t] || t)}</b>${count ? ` · ${Math.min(done + 1, count)} of ${count}` : ''} · your rating ${fmtR(S.pr, S.pn)}</p>`,
    next: async (n) => { if (count && n >= count) return null; const r = Math.min(pzCap(), Math.max(400, S.pr + Math.round((Math.random() - .5) * 140))); const [p] = await pickPuzzles({ r, span: 100, theme: t, exclude: tries }); if (!p) return null; tries.add(p.id); return p; },
    onResult: (p, won) => { done++; return recordPuzzle(p, won, true); },
    end: () => { side(`<div class="say ok">Practice set done! ${esc(TNAME[t] || t)}: ${themeStats(t)[1]} of ${themeStats(t)[0]} solved overall.</div>`, '<button class="btn" data-a="more">8 more</button><button class="btn alt" data-a="vil">Village</button>'); act($('#play'), { more: () => runTheme(t, 8), vil: closeBoard }); },
  });
}
function runDeck() {
  const q = dueDeck(); let i = 0;
  if (!q.length) { toast('Nothing due. Great!'); return; }
  const games = q.filter(x => x.k === 'g');
  puzzleSession({
    title: 'Mistakes review',
    header: () => `<p>Review ${Math.min(i + 1, q.length)} of ${q.length}</p>`,
    next: async () => { while (i < q.length && q[i].k === 'g') i++; if (i >= q.length) return null; const x = q[i]; return { id: x.id, fen: x.fen, moves: x.moves, r: x.r, th: x.th || [], _x: x }; },
    onResult: (p, won) => { const x = p._x; i++; if (won) { x.n = (x.n || 0) + 1; x.iv = Math.round((x.iv || 1) * 2.5); x.due = today() + x.iv; if (x.n >= 4) S.deck.splice(S.deck.indexOf(x), 1); } else { x.iv = 1; x.due = today() + 1; } const d = day(); d.p++; if (won) d.po++; save(); hud(); return null; },
    end: () => { if (games.length) return reviewGameMistakes(games); side('<div class="say ok">Review done! Everything you missed is scheduled to come back.</div>', '<button class="btn" data-a="vil">Village</button>'); act($('#play'), { vil: closeBoard }); },
  });
}
// mistakes from your own games: find a move at least as good as the engine's
function reviewGameMistakes(list) {
  let i = 0;
  openBoard('Your game mistakes');
  function one() {
    if (i >= list.length) { side('<div class="say ok">All done!</div>', '<button class="btn" data-a="vil">Village</button>'); act($('#play'), { vil: closeBoard }); return; }
    const x = list[i], pos = new C.Pos(x.fen), me = pos.turn;
    BRD.setFlip(me === C.BLACK); show(pos, x.last || null, false); BRD.arrows = ''; BRD.draw();
    side(`<p>Game mistake ${i + 1} of ${list.length}</p><div class="say">In your game you played <b>${esc(x.played)}</b> here. ${esc(x.why || '')} Find a better move.</div><div class="say info" id="gfb">${sideToName(me)} to move.</div>`, '<button class="btn alt" data-a="show">Show</button><span style="flex:1"></span><button class="btn" data-a="next" disabled>Next ▶</button>');
    let tries = 0;
    const settle = (good) => { if (good) { x.n = (x.n || 0) + 1; x.iv = Math.round((x.iv || 1) * 2.5); x.due = today() + x.iv; if (x.n >= 3) S.deck.splice(S.deck.indexOf(x), 1); } else { x.iv = 1; x.due = today() + 1; } save(); $('#sctl [data-a=next]').disabled = false; };
    act($('#play'), { show: () => { BRD.arrows = x.best.slice(0, 4); BRD.draw(); if (!x._s) { x._s = 1; settle(false); } }, next: () => { i++; one(); } });
    const handler = async m => {
      const u = pos.uci(m);
      if (u === x.best) { doMove(pos, m); BRD.interactive = false; $('#gfb').className = 'say ok'; $('#gfb').innerHTML = 'That\'s the engine\'s move! ✓'; beep('good'); return settle(true); }
      $('#gfb').innerHTML = 'Checking…'; BRD.interactive = false;
      pos.make(m); const r = await ENG.call('think', pos.fen(), { time: 400 }); pos.unmake();
      const sc = r ? -cpOf(r) : -9999;
      if (sc >= x.bestScore - 40) { doMove(pos, m); $('#gfb').className = 'say ok'; $('#gfb').innerHTML = `Good move too! ✓ (The engine's choice was ${esc(x.bestSan)}.)`; beep('good'); return settle(true); }
      tries++; shake(); $('#gfb').className = 'say bad'; $('#gfb').innerHTML = tries > 1 ? 'Still not it. Press Show to see the best move.' : 'Not good enough. Try again.';
      allowMoves(pos, me, handler);
    };
    allowMoves(pos, me, handler);
  }
  one();
}
function runSprint() {
  let lives = 3, score = 0, t0 = Date.now(), timer = 0, r = 400, over = false;
  const tries = new Set();
  const left = () => Math.max(0, 300 - (Date.now() - t0) / 1000);
  const fin = () => {
    if (over) return; over = true; clearInterval(timer); BRD.interactive = false;
    const best = S.best.sprint || 0; if (score > best) S.best.sprint = score; save();
    side(`<div class="say ok"><b>Sprint over!</b> Score: <b>${score}</b>${score > best ? ' (new best!)' : ` (best ${best})`}</div>`, '<button class="btn" data-a="again">Again</button><button class="btn alt" data-a="vil">Village</button>');
    act($('#play'), { again: runSprint, vil: closeBoard });
  };
  puzzleSession({
    title: 'Puzzle sprint', auto: true,
    header: () => `<div class="clock run"><span id="spT">5:00</span><small>score <b id="spS">${score}</b> · lives ${'♥'.repeat(lives)}${'·'.repeat(3 - lives)}</small></div>`,
    next: async () => { if (over || lives <= 0 || left() <= 0) { fin(); return undefined; } const [p] = await pickPuzzles({ r: Math.min(r, pzCap()), span: 60, exclude: tries }); tries.add(p.id); return p; },
    onFail: (p) => { lives--; S.seen[p.id] = 1; day().p++; save(); BRD.interactive = false; setTimeout(() => { if (over) return; if (lives <= 0) fin(); else MODE && MODE.next && MODE.next(); }, 900); },
    onResult: (p, won) => { if (won) { score++; r += 50; S.seen[p.id] = 1; const d = day(); d.p++; d.po++; save(); } return null; },
    end: () => {},
  });
  timer = setInterval(() => { const s = left(), e = $('#spT'); if (e) e.textContent = Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); if (s <= 0) fin(); }, 250);
  const st = MODE.stop; MODE.stop = () => { clearInterval(timer); over = true; st && st(); };
}
function runExam(vi) {
  if (vi >= freeV()) return paywall(vi);
  const v = VILL[vi]; let list = null, i = 0, right = 0;
  puzzleSession({
    title: `${v.name} exam`,
    header: () => `<p>Exam: puzzle ${Math.min(i + 1, 10)} of 10 · correct ${right} · need 7</p><div class="dots">${Array.from({ length: 10 }, (_, j) => `<i class="${j < i ? (list[j]._ok ? 'd' : 'x') : j === i ? 'c' : ''}"></i>`).join('')}</div>`,
    next: async () => { if (!list) { list = await pickPuzzles({ r: v.exam, span: 90, n: 10, sort: true }); list.forEach(p => delete p._ok); } if (i >= 10 || i >= list.length) return null; return list[i]; },
    onResult: (p, won) => { p._ok = won; if (won) right++; i++; S.seen[p.id] = 1; const d = day(); d.p++; if (won) d.po++; save(); return null; },
    end: () => {
      const e = ex(vi); e.best = Math.max(e.best || 0, right); const pass = right >= 7; if (pass) e.pz = 1; save(); hud(); spots();
      side(`<div class="say ${pass ? 'ok' : 'bad'}"><b>${right} of 10.</b> ${pass ? 'You passed the puzzle exam! ✓' : 'Not yet. You need 7. Practise in the Puzzle Tower and try again: there are always new puzzles.'}</div>`, (pass ? '' : '<button class="btn" data-a="again">Try again</button>') + '<button class="btn alt" data-a="hall">Elder\'s Hall</button>');
      if (pass) beep('end');
      act($('#play'), { again: () => runExam(vi), hall: () => { closeBoard(); openHall(); } });
    },
  });
}
function runPlacement() {
  let r = 900, step = 300, i = 0; const N = 12, tries = new Set();
  puzzleSession({
    title: 'Placement test',
    header: () => `<p>Placement: puzzle ${Math.min(i + 1, N)} of ${N}. Do your best; there is no time limit.</p>`,
    next: async () => { if (i >= N) return null; const [p] = await pickPuzzles({ r, span: 60, exclude: tries }); tries.add(p.id); return p; },
    onResult: (p, won) => { i++; r = Math.max(400, Math.min(2700, r + (won ? step : -step))); step = Math.max(60, Math.round(step * .75)); S.seen[p.id] = 1; return null; },
    end: () => {
      let vi = VILL.findIndex(v => v.exam > r); if (vi < 0) vi = 9;
      vi = Math.max(0, vi);
      side(`<div class="say ok">Estimated puzzle rating: <b>${Math.round(r)}</b>.</div><p>A good starting village for you: <b>${esc(VILL[vi].name)}</b> (${VILL[vi].band[0]}–${VILL[vi].band[1]}). All earlier villages stay open, so you can go back to any lesson.</p>
        <p>Do you know your rapid rating (chess.com or similar)? <input type="text" id="rr" inputmode="numeric" placeholder="e.g. 1100 (optional)" style="width:12em"></p>`,
        `<button class="btn" data-a="go">Start in ${esc(VILL[capV(vi)].name)}</button><button class="btn alt" data-a="stay">Stay here</button>`);
      act($('#play'), {
        go: () => { const rr = parseInt($('#rr').value, 10); if (S.pn < 10) { S.pr = Math.round(r); S.pn = 10; logHist('p', S.pr); } if (rr > 100 && rr < 3000 && S.gn < 5) { S.gr = rr; S.gn = 5; logHist('g', S.gr); } else if (S.gn === 0) S.gr = Math.max(400, Math.round(r - 200)); const t = capV(vi); for (let j = 0; j < t; j++) { const e = ex(j); e.pz = e.ch = 1; lessonsOf(j).forEach(l => S.done[l.id] = S.done[l.id] || 2); } S.open = Math.max(S.open, t); save(); closeBoard(); travel(t); if (vi > t) paywall(vi); },
        stay: closeBoard,
      });
    },
  });
}

/* ================= games against bots ================= */
function startGame(o) {
  const pos = new C.Pos(o.fen || C.START), me = o.color === 'b' ? C.BLACK : C.WHITE, bot = o.bot;
  const sans = [], ucis = [], fens = [pos.fen()];
  let clock = o.clock ? [o.clock[0] * 60000, o.clock[0] * 60000] : null, inc = o.clock ? o.clock[1] * 1000 : 0;
  let turnStart = Date.now(), over = false, tick = 0, hints = 0, takebacks = 0, view = -1;
  openBoard(`vs ${bot.name}`, {
    stop: () => { clearInterval(tick); over = true; },
    onBack: () => { if (!over && sans.length > 1) { panel(`<h2>Leave the game?</h2><p>${o.rated ? 'Leaving a rated game counts as a loss.' : 'The game will be lost.'}</p><div class="row"><button class="btn red" data-a="y">Resign and leave</button><button class="btn alt" data-a="n">Keep playing</button></div>`); act($('#sheet'), { y: () => { closePanel(); end(me === C.WHITE ? 0 : 1, 'resignation'); closeBoard(); }, n: closePanel }); } else closeBoard(); },
  });
  BRD.setFlip(me === C.BLACK); show(pos, null, false);
  const fmt = ms => { ms = Math.max(0, ms); const s = Math.ceil(ms / 1000); return s >= 60 ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : (ms < 10000 ? (ms / 1000).toFixed(1) : '0:' + String(s).padStart(2, '0')); };
  function render() {
    const now = Date.now(), live = i => clock ? clock[i] - (!over && (pos.turn >> 3) === i ? now - turnStart : 0) : 0;
    const top = me === C.WHITE ? 1 : 0, bot_ = 1 - top;
    const ck = (i, name) => clock ? `<div class="clock${!over && (pos.turn >> 3) === i ? ' run' : ''}${live(i) < 30000 ? ' low' : ''}"><small>${esc(name)}</small><span>${fmt(live(i))}</span></div>` : `<div class="clock${!over && (pos.turn >> 3) === i ? ' run' : ''}"><small>${esc(name)}</small><span>${i ? 'Black' : 'White'}</span></div>`;
    let mv = ''; for (let i = 0; i < sans.length; i += 2) mv += `<span class="n">${i / 2 + 1}.</span><span data-i="${i}" class="${view === i ? 'cur' : ''}">${sans[i]}</span><span data-i="${i + 1}" class="${view === i + 1 ? 'cur' : ''}">${sans[i + 1] || ''}</span>`;
    side(`${ck(top, bot.name + ' · ' + bot.elo)}<div class="moves" id="mvl">${mv || '<span class="n"></span><span class="muted">No moves yet</span><span></span>'}</div>${ck(bot_, 'You' + (o.rated ? ' · ' + fmtR(S.gr, S.gn) : ''))}<div class="say info" id="gfb">${over ? '' : pos.turn === me ? 'Your move.' : bot.name + ' is thinking…'}</div><p class="muted" style="font-size:14px">${o.rated ? 'Rated game' : 'Casual game'}${o.champ != null ? ' · champion challenge' : ''}</p>`,
      over ? null : `<button class="btn alt sm" data-a="resign">Resign</button><button class="btn alt sm" data-a="draw">Offer draw</button>${o.rated ? '' : '<button class="btn alt sm" data-a="undo">Takeback</button><button class="btn alt sm" data-a="hint">Hint</button>'}<button class="btn alt sm" data-a="flip">Flip</button>`);
    const l = $('#mvl'); if (l) l.scrollTop = l.scrollHeight;
    bindCtl();
  }
  function bindCtl() {
    act($('#play'), {
      resign: () => end(me === C.WHITE ? 0 : 1, 'resignation'),
      draw: async () => { const r = await ENG.call('think', pos.fen(), { time: 300 }); const sc = r ? (pos.turn === me ? -r.score : r.score) : 0; if (sans.length >= 40 && sc <= 30) end(0.5, 'agreement'); else toast(`${bot.name} declines the draw.`, true); },
      undo: () => { if (over || pos.turn !== me || sans.length < 2) return; pos.unmake(); pos.unmake(); sans.splice(-2); ucis.splice(-2); fens.splice(-2); takebacks++; show(pos, ucis[ucis.length - 1]); render(); myTurn(); },
      hint: async () => { if (pos.turn !== me) return; hints++; const r = await ENG.call('think', pos.fen(), { time: 800 }); if (r && r.move) { BRD.arrows = r.move.slice(0, 4); BRD.draw(); } },
      flip: () => { BRD.setFlip(!BRD.flip); show(pos, ucis[ucis.length - 1], false); },
    });
  }
  tick = setInterval(() => {
    if (over || !clock) return;
    const i = pos.turn >> 3, left = clock[i] - (Date.now() - turnStart);
    document.querySelectorAll('#sbody .clock span').forEach((el, j) => { const idx = (me === C.WHITE ? [1, 0] : [0, 1])[j]; const ms = clock[idx] - (idx === i ? Date.now() - turnStart : 0); el.textContent = fmt(ms); el.parentNode.classList.toggle('low', ms < 30000); });
    if (left <= 0) { clock[i] = 0; const loser = pos.turn; const other = new C.Pos(pos.fen()); const [w, b] = other.material(); const oppMat = loser === C.WHITE ? b : w; const onlyKingMinor = oppMat <= 330 && !hasPawns(other, loser ^ 8); end(onlyKingMinor ? 0.5 : (loser === C.WHITE ? 0 : 1), 'time'); }
  }, 200);
  function hasPawns(p, col) { for (let s = 0; s < 128; s++) { if (s & 0x88) continue; if (p.b[s] === (C.P | col)) return true; } return false; }
  function moved(m) {
    const i = pos.turn >> 3;
    if (clock) { clock[i] -= Date.now() - turnStart; clock[i] += inc; }
    turnStart = Date.now();
    const r = doMove(pos, m); sans.push(r.san); ucis.push(r.uci); fens.push(pos.fen());
    BRD.arrows = '';
    const s = pos.status();
    if (s === 'checkmate') { render(); return end(pos.turn === C.WHITE ? 0 : 1, 'checkmate'), true; }
    if (s) { render(); return end(0.5, { stalemate: 'stalemate', fifty: 'fifty-move rule', repetition: 'threefold repetition', material: 'insufficient material' }[s]), true; }
    render(); return false;
  }
  function myTurn() {
    allowMoves(pos, me, m => { BRD.interactive = false; if (moved(m)) return; botTurn(); });
  }
  async function botTurn() {
    const t0 = Date.now(), fen = pos.fen();
    const r = await ENG.call('botMove', fen, bot.elo);
    if (over || !MODE || pos.fen() !== fen) return;
    // human-ish pace: a short pause, longer in complicated middlegames
    const wait = Math.min(clock ? clock[pos.turn >> 3] / 40 : 1500, 400 + Math.random() * (bot.elo < 1000 ? 900 : 1600));
    const el = Date.now() - t0; if (el < wait) await new Promise(res => setTimeout(res, wait - el));
    if (over || !MODE) return;
    if (!r || !r.move) return;
    const m = pos.parse(r.move); if (m == null) return;
    if (moved(m)) return;
    myTurn();
  }
  function end(res, why) { // res: 1 white wins, 0 black wins, .5 draw
    if (over) return; over = true; clearInterval(tick); BRD.interactive = false;
    const my = me === C.WHITE ? res : 1 - res;
    let delta = null;
    if (o.rated) delta = gmRate(bot.elo, my);
    const champPass = o.champ != null && my === 1 && !hints && !takebacks;
    if (champPass) { ex(o.champ).ch = 1; }
    day().g++;
    const g = { t: Date.now(), name: bot.name, elo: bot.elo, color: me === C.WHITE ? 'w' : 'b', res: my, moves: sans.slice(), rated: !!o.rated, why, fen0: fens[0] };
    S.games.push(g); if (S.games.length > 60) S.games.shift();
    save(); hud();
    beep(my === 1 ? 'end' : 'bad');
    const word = my === 1 ? 'You won' : my === 0 ? 'You lost' : 'Draw';
    render();
    side(null, '');
    $('#gfb').className = 'say ' + (my === 1 ? 'ok' : my === 0 ? 'bad' : 'info');
    $('#gfb').innerHTML = `<b>${word}</b> by ${esc(why)}.${delta != null ? ` Rapid rating <b>${delta >= 0 ? '+' : ''}${delta}</b> → ${fmtR(S.gr, S.gn)}.` : ''}${champPass ? `<br><b>You beat the champion of ${esc(VILL[o.champ].name)}!</b>` : ''}${o.champ != null && my === 1 && !champPass ? '<br>Wins with hints or takebacks don\'t count for the champion test.' : ''}`;
    $('#sctl').innerHTML = `<button class="btn" data-a="review">Review the game</button><button class="btn alt" data-a="again">Rematch</button><button class="btn alt" data-a="pgn">Copy PGN</button><button class="btn alt" data-a="vil">Village</button>`;
    act($('#play'), { review: () => reviewGame(g), again: () => startGame({ ...o, color: o.color === 'w' ? 'b' : 'w' }), pgn: () => copyPGN(g), vil: closeBoard });
  }
  render();
  if (pos.turn === me) myTurn(); else botTurn();
}
function pgnOf(g) {
  const res = g.res === .5 ? '1/2-1/2' : (g.res === 1) === (g.color === 'w') ? '1-0' : '0-1';
  const W = g.color === 'w' ? 'You' : g.name, B = g.color === 'w' ? g.name : 'You';
  let s = `[Event "Pawn to King"]\n[Date "${new Date(g.t).toISOString().slice(0, 10).replace(/-/g, '.')}"]\n[White "${W}"]\n[Black "${B}"]\n[Result "${res}"]\n\n`;
  g.moves.forEach((m, i) => { if (i % 2 === 0) s += (i / 2 + 1) + '. '; s += m + ' '; });
  return s + res;
}
function copyPGN(g) { const t = pgnOf(g); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('PGN copied'), () => panel(`<h2>PGN</h2><textarea rows="10">${esc(t)}</textarea>`)); }

/* ================= game review ================= */
const winp = cp => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
function cpOf(r) { return r.mate ? (r.mate > 0 ? 3000 - r.mate * 10 : -3000 - r.mate * 10) : Math.max(-2500, Math.min(2500, r.score)); }
async function reviewGame(g) {
  const pos = new C.Pos(g.fen0 || C.START), me = g.color === 'w' ? C.WHITE : C.BLACK;
  const fens = [pos.fen()], ucis = [], legalSans = [];
  for (const s of g.moves) { const m = pos.parse(s); if (m == null) break; ucis.push(pos.uci(m)); pos.make(m); fens.push(pos.fen()); }
  openBoard('Game review');
  BRD.setFlip(me === C.BLACK);
  let ev = g.ev || null, at = fens.length - 1;
  if (!ev) {
    ev = [];
    for (let i = 0; i < fens.length; i++) {
      if (!MODE) return;
      side(`<p>The engine is checking your game… ${Math.round(i / fens.length * 100)}%</p><div class="dots">${fens.map((_, j) => `<i class="${j < i ? 'd' : ''}"></i>`).join('')}</div>`, '');
      const p = new C.Pos(fens[i]), st = p.status();
      if (st) { ev.push({ cp: st === 'checkmate' ? (p.turn === C.WHITE ? -3000 : 3000) : 0, best: null, pv: [] }); continue; }
      const r = await ENG.call('think', fens[i], { time: 220, depth: 14 });
      if (!r) return;
      const cp = cpOf(r) * (p.turn === C.WHITE ? 1 : -1);
      ev.push({ cp, best: r.move, bestSan: r.san, pv: r.pv.slice(0, 7) });
    }
    g.ev = ev;
  }
  // classify my moves
  const cls = [], notes = [];
  let accSum = 0, accN = 0;
  for (let i = 0; i < ucis.length; i++) {
    const mover = i % 2 === 0 ? (fens[0].split(' ')[1] === 'w' ? C.WHITE : C.BLACK) : (fens[0].split(' ')[1] === 'w' ? C.BLACK : C.WHITE);
    const sg = mover === C.WHITE ? 1 : -1, before = winp(ev[i].cp * sg), after = winp(ev[i + 1].cp * sg), drop = before - after;
    let c = drop >= 30 ? 'b' : drop >= 20 ? 'm' : drop >= 10 ? 'i' : '';
    if (ucis[i] === ev[i].best) c = 'g';
    cls.push(c);
    if (mover === me) { accSum += Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * Math.max(0, drop)) - 3.1669)); accN++; }
    if (mover === me && (c === 'b' || c === 'm')) notes[i] = explain(fens[i], ucis[i], ev[i], ev[i + 1], g.moves[i], sg);
  }
  const acc = accN ? Math.round(accSum / accN) : 100;
  g.acc = acc;
  // add mistakes to the deck
  let added = 0;
  if (!g.decked) {
    for (let i = 0; i < ucis.length; i++) if (notes[i] && ev[i].best) {
      const p = new C.Pos(fens[i]);
      S.deck.push({ k: 'g', fen: fens[i], last: ucis[i - 1] || null, played: g.moves[i], best: ev[i].best, bestSan: ev[i].bestSan, bestScore: Math.round(ev[i].cp * (p.turn === C.WHITE ? 1 : -1)), why: notes[i].short, due: today() + 1, iv: 1 });
      added++;
    }
    g.decked = 1;
  }
  save();
  const myIdx = ucis.map((_, i) => i).filter(i => (i % 2 === 0) === ((fens[0].split(' ')[1] === 'w') === (me === C.WHITE)));
  const cnt = k => myIdx.filter(i => cls[i] === k).length;
  function goto(k) {
    at = Math.max(0, Math.min(fens.length - 1, k));
    const p = new C.Pos(fens[at]);
    show(p, at ? ucis[at - 1] : null);
    const i = at - 1, note = i >= 0 ? notes[i] : null;
    BRD.arrows = note && ev[i].best ? ev[i].best.slice(0, 4) + 'g ' : '';
    if (at < ucis.length && !note) BRD.arrows = '';
    BRD.draw();
    const eb = $('#evalbar'); eb.classList.add('on'); const w = winp(ev[at].cp); eb.querySelector('i').style.height = (me === C.BLACK ? 100 - w : w) + '%';
    if (me === C.BLACK) { eb.style.background = '#f6f0dc'; eb.querySelector('i').style.background = '#3d3858'; } else { eb.style.background = '#3d3858'; eb.querySelector('i').style.background = '#f6f0dc'; }
    let mv = ''; for (let j = 0; j < g.moves.length; j += 2) mv += `<span class="n">${j / 2 + 1}.</span>${[j, j + 1].map(x => g.moves[x] ? `<span data-i="${x}" class="${at === x + 1 ? 'cur ' : ''}${cls[x] ? 'mv-' + cls[x] : ''}">${g.moves[x]}${{ b: '??', m: '?', i: '?!' }[cls[x]] || ''}</span>` : '<span></span>').join('')}`;
    const e = ev[at], evTxt = Math.abs(e.cp) >= 2900 ? (e.cp > 0 ? 'White mates' : 'Black mates') : (e.cp >= 0 ? '+' : '') + (e.cp / 100).toFixed(1);
    side(`<div class="grid2" style="grid-template-columns:repeat(4,1fr);gap:4px"><div class="stat sm">Accuracy<b>${acc}%</b></div><div class="stat sm"><span class="mv-i">Inaccurate</span><b>${cnt('i')}</b></div><div class="stat sm"><span class="mv-m">Mistakes</span><b>${cnt('m')}</b></div><div class="stat sm"><span class="mv-b">Blunders</span><b>${cnt('b')}</b></div></div>
      <canvas class="graph" id="evg" width="600" height="120"></canvas>
      <div class="moves" id="mvl">${mv}</div>
      <div class="say ${note ? 'bad' : 'info'}">${at === 0 ? 'Start position. Use ◀ ▶ or click a move. Red moves are your mistakes.' : `<b>${Math.ceil(at / 2)}${at % 2 ? '.' : '...'} ${g.moves[i]}</b>${cls[i] ? ' · ' + { b: 'Blunder', m: 'Mistake', i: 'Inaccuracy', g: 'Best move' }[cls[i]] : ''} · eval ${evTxt}${note ? '<br>' + note.long : ''}`}</div>
      ${added ? `<p class="muted">${added} mistake${added > 1 ? 's' : ''} added to your review deck.</p>` : ''}`,
      `<button class="btn alt" data-a="first">⏮</button><button class="btn alt" data-a="prev">◀</button><button class="btn alt" data-a="nxt">▶</button><button class="btn alt" data-a="last">⏭</button><button class="btn" data-a="mis">Next mistake</button>${note ? '<button class="btn alt" data-a="try">Try it yourself</button>' : ''}<button class="btn alt" data-a="ana">Analyse</button>`);
    graph($('#evg'));
    const cur = $('#mvl .cur'); if (cur) cur.scrollIntoView({ block: 'nearest' });
    $('#mvl').onclick = e => { const s = e.target.closest('[data-i]'); if (s) goto(+s.dataset.i + 1); };
    act($('#play'), { first: () => goto(0), prev: () => goto(at - 1), nxt: () => goto(at + 1), last: () => goto(fens.length - 1), mis: () => { const n = myIdx.find(j => j + 1 > at && (cls[j] === 'b' || cls[j] === 'm')); if (n != null) goto(n + 1); else toast('No more mistakes'); }, try: () => tryIt(i), ana: () => runAnalysis(fens[at]) });
  }
  function graph(c) {
    const x = c.getContext('2d'), W = c.width, H = c.height;
    x.fillStyle = '#3d3858'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#f6f0dc'; x.beginPath(); x.moveTo(0, H);
    ev.forEach((e, k) => x.lineTo(k / Math.max(1, ev.length - 1) * W, H - winp(e.cp) / 100 * H)); x.lineTo(W, H); x.fill();
    x.strokeStyle = '#888'; x.beginPath(); x.moveTo(0, H / 2); x.lineTo(W, H / 2); x.stroke();
    cls.forEach((c2, k) => { if (!c2 || c2 === 'g' || c2 === 'i' || !myIdx.includes(k)) return; x.fillStyle = c2 === 'b' ? '#d92b45' : '#d9771e'; const X = (k + 1) / Math.max(1, ev.length - 1) * W; x.fillRect(X - 3, H - winp(ev[k + 1].cp) / 100 * H - 3, 6, 6); });
    x.fillStyle = '#ffcc2e'; x.fillRect(at / Math.max(1, ev.length - 1) * W - 1, 0, 2, H);
    c.onclick = e => { const r = c.getBoundingClientRect(); goto(Math.round((e.clientX - r.left) / r.width * (ev.length - 1))); };
  }
  function tryIt(i) {
    const p = new C.Pos(fens[i]); show(p, i ? ucis[i - 1] : null); BRD.arrows = ''; BRD.draw();
    const fb = $('#sbody .say'); fb.className = 'say info'; fb.innerHTML = `You played ${esc(g.moves[i])}. Find a better move.`;
    const handler = async m => {
      BRD.interactive = false;
      const u = p.uci(m);
      p.make(m); const r = u === ev[i].best ? null : await ENG.call('think', p.fen(), { time: 400 }); p.unmake();
      const myCp = ev[i].cp * (p.turn === C.WHITE ? 1 : -1);
      if (u === ev[i].best || (r && -cpOf(r) >= myCp - 40)) { doMove(p, m); fb.className = 'say ok'; fb.innerHTML = 'Yes! ✓ That keeps the advantage.'; beep('good'); }
      else { shake(); fb.className = 'say bad'; fb.innerHTML = 'Not better. Try again, or step forward to see the engine\'s move.'; allowMoves(p, p.turn, handler); }
    };
    allowMoves(p, p.turn, handler);
  }
  goto(myIdx.find(j => cls[j] === 'b' || cls[j] === 'm') + 1 || fens.length - 1);
}
function explain(fen, played, e0, e1, san, sg) {
  const p = new C.Pos(fen), best = e0.bestSan, pvAfter = e1.pv || [];
  const mateMissed = Math.abs(e0.cp) >= 2900 && e0.cp * sg > 0 && !(Math.abs(e1.cp) >= 2900 && e1.cp * sg > 0);
  const allowsMate = Math.abs(e1.cp) >= 2900 && e1.cp * sg < 0;
  const val = { 1: 1, 2: 3, 3: 3, 4: 5, 5: 9 };
  // what does the opponent's best reply take?
  let short = '', long = '';
  const q = new C.Pos(fen); const m = q.parse(played); q.make(m);
  const reply = pvAfter[0] ? q.parse(pvAfter[0]) : null;
  const captured = reply != null ? q.b[C.mTo(reply)] : 0;
  if (allowsMate) { short = `It allowed a checkmate (${pvAfter.slice(0, 5).join(' ')}).`; long = `This allows a forced checkmate: <b>${esc(pvAfter.slice(0, 7).join(' '))}</b>. Always check your opponent's checks before you move.`; }
  else if (mateMissed) { short = `You had a forced checkmate starting with ${best}.`; long = `You missed a forced checkmate: <b>${esc((e0.pv || []).slice(0, 7).join(' '))}</b>.`; }
  else if (captured && reply != null) {
    const pn = PNAME[captured & 7];
    short = `It let your opponent win material with ${pvAfter[0]}.`;
    long = `After this, <b>${esc(pvAfter[0])}</b> wins your ${pn}${pvAfter.length > 1 ? ` (${esc(pvAfter.slice(0, 4).join(' '))})` : ''}. Better was <b>${esc(best)}</b>. Blunder check: after your move, what can they take?`;
  } else {
    const bm = p.parse(e0.best || ''), bc = bm != null ? p.b[C.mTo(bm)] : 0;
    if (bc) { short = `${best} would have won material.`; long = `You missed <b>${esc(best)}</b>, winning a ${PNAME[bc & 7]}${(e0.pv || []).length > 1 ? ` (${esc(e0.pv.slice(0, 4).join(' '))})` : ''}.`; }
    else { short = `${best} was much stronger.`; long = `Better was <b>${esc(best)}</b>. Engine line: ${esc((e0.pv || []).slice(0, 6).join(' '))}.${pvAfter[0] ? ` After your move, the strongest reply is <b>${esc(pvAfter[0])}</b>.` : ''}`; }
  }
  return { short, long };
}

/* ================= analysis board ================= */
function runAnalysis(fen) {
  let pos = new C.Pos(fen || C.START); const hist = []; let on = true, gen = 0;
  openBoard('Analysis board', { stop: () => { gen++; } });
  BRD.setFlip(pos.turn === C.BLACK && !!fen);
  $('#evalbar').classList.add('on');
  async function think() {
    const g = ++gen; const f = pos.fen();
    const st = pos.status();
    if (st) { $('#an').innerHTML = { checkmate: 'Checkmate.', stalemate: 'Stalemate.', fifty: 'Draw (fifty moves).', repetition: 'Draw (repetition).', material: 'Draw (not enough material).' }[st]; return; }
    if (!on) { $('#an').innerHTML = 'Engine off.'; return; }
    $('#an').innerHTML = 'Thinking…';
    ENG.reset();
    const r = await ENG.call('think', f, { time: 1500 });
    if (g !== gen || !r) return;
    const cp = cpOf(r) * (pos.turn === C.WHITE ? 1 : -1);
    $('#evalbar i').style.height = winp(cp) + '%'; $('#evalbar').style.background = '#3d3858'; $('#evalbar i').style.background = '#f6f0dc';
    $('#an').innerHTML = `<b>${r.mate ? (r.mate * (pos.turn === C.WHITE ? 1 : -1) > 0 ? 'White' : 'Black') + ' mates in ' + Math.abs(r.mate) : (cp >= 0 ? '+' : '') + (cp / 100).toFixed(2)}</b> · depth ${r.depth}<br>Best: <b>${esc(r.san)}</b><br><span class="muted">${esc(r.pv.join(' '))}</span>`;
    BRD.arrows = r.move.slice(0, 4) + 'b'; BRD.draw();
  }
  function render() {
    show(pos, hist.length ? hist[hist.length - 1].u : null);
    side(`<p>${sideToName(pos.turn)} to move. Move pieces for both sides.</p><div class="say info" id="an"></div><p><b>FEN</b></p><input type="text" id="fen" value="${esc(pos.fen())}" spellcheck="false"><div class="row" style="margin-top:6px"><button class="btn alt sm" data-a="load">Load FEN</button><button class="btn alt sm" data-a="start">Start position</button></div><p class="muted">${hist.map(h => h.s).join(' ')}</p>`,
      `<button class="btn alt" data-a="undo">◀ Undo</button><button class="btn alt" data-a="flip">Flip</button><button class="btn alt" data-a="eng">Engine: ${on ? 'on' : 'off'}</button>`);
    act($('#play'), {
      undo: () => { if (!hist.length) return; pos.unmake(); hist.pop(); render(); },
      flip: () => { BRD.setFlip(!BRD.flip); render(); },
      eng: () => { on = !on; render(); },
      load: () => { try { const p = new C.Pos($('#fen').value); p.legal(); pos = p; hist.length = 0; render(); } catch (e) { toast('That FEN doesn\'t look right', true); } },
      start: () => { pos = new C.Pos(); hist.length = 0; render(); },
    });
    BRD.arrows = '';
    allowMoves(pos, null, m => { const s = pos.san(m), u = pos.uci(m); const cap = pos.b[C.mTo(m)]; pos.make(m); hist.push({ s, u }); playSound(pos, m, cap); render(); });
    think();
  }
  render();
}

/* ================= openings ================= */
function parseLine(pgn) {
  const out = []; const re = /\{([^}]*)\}|(\d+\.+)|([^\s{}]+)/g; let m;
  while ((m = re.exec(pgn))) { if (m[1] != null) { if (out.length) out[out.length - 1].c = m[1].trim(); } else if (m[3]) out.push({ san: m[3] }); }
  return out;
}
function learnLine(op, li, drill) {
  const line = op.lines[li], mv = parseLine(line.pgn), me = op.side === 'w' ? C.WHITE : C.BLACK, key = op.id + ':' + li;
  const pos = new C.Pos(); let k = 0, errs = 0;
  openBoard(op.name, { stop: () => { drill && drill.stop && drill.stop(); } });
  BRD.setFlip(me === C.BLACK); show(pos, null, false);
  const head = `<p><b>${esc(line.name)}</b> <span class="pill">${op.side === 'w' ? 'White' : 'Black'}</span>${drill ? ` · review ${drill.i + 1} of ${drill.n}` : ''}</p>`;
  let notes = [];
  function render(msg, cls) {
    side(head + `<div class="moves" style="max-height:120px">${mv.slice(0, k).map((x, j) => (j % 2 === 0 ? `<span class="n">${j / 2 + 1}.</span>` : '') + `<span>${x.san}</span>`).join('')}${k % 2 ? '<span></span>' : ''}</div>${notes.slice(-2).map(n => `<div class="say">${n}</div>`).join('')}<div class="say ${cls || 'info'}" id="ofb">${msg}</div>`,
      `<button class="btn alt" data-a="show">Show move</button><button class="btn alt" data-a="restart">Restart</button>`);
    act($('#play'), { show: () => { const m = pos.parse(mv[k] ? mv[k].san : ''); if (m != null) { errs++; BRD.arrows = pos.uci(m).slice(0, 4); BRD.draw(); } }, restart: () => learnLine(op, li, drill) });
  }
  function step() {
    if (k >= mv.length) return finish();
    const mine = (pos.turn === me);
    if (!mine) {
      BRD.interactive = false;
      setTimeout(() => { if (!MODE) return; const m = pos.parse(mv[k].san); doMove(pos, m); if (mv[k].c) notes.push(`<b>${mv[k].san}</b>: ${esc(mv[k].c)}`); k++; render(k < mv.length ? 'Your move.' : 'End of the line.'); step(); }, 500);
      return;
    }
    render(drill ? 'Your move: play the repertoire move.' : `Your move. ${k === 0 && !drill ? 'Play the first move of the line.' : ''}`);
    if (!drill && k < mv.length) { const m = pos.parse(mv[k].san); BRD.arrows = errs > 0 || S.op[key] ? '' : pos.uci(m).slice(0, 4); BRD.draw(); }
    allowMoves(pos, me, m => {
      const want = pos.parse(mv[k].san);
      if (m !== want) { errs++; shake(); $('#ofb').className = 'say bad'; $('#ofb').innerHTML = `Not in your repertoire. The move here is <b>${esc(mv[k].san)}</b>.`; BRD.arrows = pos.uci(want).slice(0, 4); BRD.draw(); show(pos, null); BRD.arrows = pos.uci(want).slice(0, 4); BRD.draw(); return; }
      BRD.arrows = ''; doMove(pos, m); if (mv[k].c) notes.push(`<b>${mv[k].san}</b>: ${esc(mv[k].c)}`); k++; step();
    });
  }
  function finish() {
    const st = S.op[key] || { iv: 0 };
    if (errs === 0) { st.iv = st.iv ? Math.round(st.iv * 2.5) : 1; st.ok = (st.ok || 0) + 1; } else st.iv = 1;
    st.due = today() + st.iv; S.op[key] = st; save();
    beep(errs ? 'move' : 'good');
    side(head + `<div class="say ${errs ? 'info' : 'ok'}">${errs ? `Line finished with ${errs} slip${errs > 1 ? 's' : ''}. It comes back tomorrow.` : `Perfect! Next review in ${st.iv} day${st.iv > 1 ? 's' : ''}.`}</div>${notes.map(n => `<div class="say">${n}</div>`).join('')}`,
      drill ? '<button class="btn" data-a="nx">Next line ▶</button>' : `<button class="btn" data-a="again">Again</button>${op.lines[li + 1] ? '<button class="btn alt" data-a="nl">Next line</button>' : ''}<button class="btn alt" data-a="lib">Library</button>`);
    act($('#play'), { again: () => learnLine(op, li), nl: () => learnLine(op, li + 1), lib: () => { closeBoard(); openLibrary(); }, nx: () => drill.next() });
  }
  step();
}
function drillLines(all) {
  let q = all ? window.OPENINGS.flatMap(op => op.lines.map((l, i) => ({ op, i })).filter(x => S.op[op.id + ':' + x.i])) : dueLines();
  if (!q.length) return toast(all ? 'Learn a line first' : 'No lines are due', true);
  q = q.sort(() => Math.random() - .5);
  let j = 0;
  const d = { n: q.length, i: 0, next: () => { j++; if (j >= q.length) { closeBoard(); toast('Openings review done!'); return; } d.i = j; learnLine(q[j].op, q[j].i, d); } };
  learnLine(q[0].op, q[0].i, d);
}

/* ================= endgames ================= */
function runEndgame(e) {
  openBoard(e.title);
  const head = () => `<p><b>${esc(e.title)}</b></p><p class="muted">${esc(e.tip)}</p>`;
  const ctl = () => '';
  const bind = (x = {}) => act($('#play'), x);
  const done = (msg) => { const n = $('#sbody .fb'); if (n) { n.className = 'say fb ok'; n.innerHTML = msg; } beep('end'); };
  lessonPlay({ play: e.title, fen: e.fen, goal: e.goal, n: e.n, side: e.side }, head, ctl, bind, done, ok => { if (ok) { S.eg[e.id] = (S.eg[e.id] || 0) + 1; save(); } $('#sctl').insertAdjacentHTML('beforeend', '<button class="btn alt" data-a="gd">Garden</button>'); act($('#play'), { gd: () => { closeBoard(); openGarden(); }, again: () => runEndgame(e) }); });
}

/* ================= board vision ================= */
function runCoords(black) {
  openBoard('Find the square'); BRD.setFlip(black); BRD.set('8/8/8/8/8/8/8/8 w - - 0 1', false); BRD.coords(false);
  let score = 0, target = '', t0 = 0, timer = 0, running = false;
  const pick = () => { let s; do s = 'abcdefgh'[Math.random() * 8 | 0] + (1 + (Math.random() * 8 | 0)); while (s === target); target = s; $('#tgt').textContent = s; };
  side(`<p>Click the square that is named. You have 30 seconds. Coordinates are hidden.</p><div class="clock"><span id="tgt" style="font-size:40px">?</span><small>score <b id="cs">0</b> · <span id="ct">30</span>s</small></div>`, '<button class="btn" data-a="go">Start</button>');
  const stop = () => { clearInterval(timer); running = false; BRD.coords(!!S.set.coords); };
  MODE.stop = stop;
  act($('#play'), {
    go: () => {
      score = 0; $('#cs').textContent = 0; t0 = Date.now(); running = true; pick(); BRD.coords(false);
      clearInterval(timer); timer = setInterval(() => { const l = 30 - (Date.now() - t0) / 1000; $('#ct').textContent = Math.max(0, Math.ceil(l)); if (l <= 0) { stop(); const k = black ? 'coordsb' : 'coords'; const b = S.best[k] || 0; if (score > b) S.best[k] = score; save(); $('#tgt').textContent = score + (score > b ? ' ★' : ''); toast(`Score ${score}${score > b ? ' — new best!' : ''}`); } }, 100);
    },
  });
  BRD.interactive = true; BRD.canMove = null;
  BRD.onClick = s => { if (!running) return; if (s === target) { score++; $('#cs').textContent = score; beep('star'); BRD.flash = [[s, 'good']]; } else { beep('bad'); BRD.flash = [[s, 'badsq']]; } BRD.draw(); pick(); };
}
function runKnight() {
  openBoard('Knight routes'); BRD.setFlip(false);
  let streakN = 0;
  function round() {
    let a, b; do { a = 'abcdefgh'[Math.random() * 8 | 0] + (1 + (Math.random() * 8 | 0)); b = 'abcdefgh'[Math.random() * 8 | 0] + (1 + (Math.random() * 8 | 0)); } while (a === b);
    const best = starBest('N', a, [b]); let at = a, n = 0;
    const put = () => { const o = {}; o[at] = 'wN'; BRD.set(fenOf(o), true); BRD.stars = b; BRD.draw(); };
    put();
    side(`<p>Take the knight to the star in the fewest moves.</p><p>Moves: <b id="kn">0</b> · best: ${best} · streak <b>${streakN}</b></p><div class="say info" id="kfb">Go!</div>`, '<button class="btn alt" data-a="skip">New route</button>');
    act($('#play'), { skip: () => { streakN = 0; round(); } });
    BRD.interactive = true; BRD.canMove = s => s === at ? reach('N', at) : []; BRD.onClick = null;
    BRD.onMove = (f, t) => {
      at = t; n++; $('#kn').textContent = n; beep('move'); put();
      if (at === b) { BRD.interactive = false; const perfect = n === best; streakN = perfect ? streakN + 1 : 0; if (streakN > (S.best.knight || 0)) { S.best.knight = streakN; save(); } $('#kfb').className = 'say ' + (perfect ? 'ok' : 'info'); $('#kfb').innerHTML = perfect ? 'Perfect route! ✓' : `Arrived in ${n}; ${best} was possible.`; beep(perfect ? 'good' : 'star'); setTimeout(round, 1100); }
    };
  }
  round();
}

/* ================= welcome ================= */
function welcome() {
  panel(`<h2>Pawn to King</h2><div class="who"><img class="port" src="${portrait('t' + VILL[0].id, VILL[0].teacher.look)}" alt=""><p style="margin:0">Welcome, traveller! The road ahead crosses ten villages. Each has a School, a Puzzle Tower, an Arena, a Library and an Endgame Garden. At the end waits <b>Kingspire</b>, and the goal: <b>2000 rapid</b>, with a puzzle rating of <b>2300</b> to match.</p></div>
  <p>Learn as much as you like, every day: puzzles, games and drills never run out, and your mistakes come back for review until they stick.</p>
  <div class="list"><button class="li now" data-a="new"><span class="ic">1</span><span>I'm new to chess<small>Start in Pawnbrook: how the pieces move, from the very beginning.</small></span><span class="pill y">Start</span></button>
  <button class="li" data-a="place"><span class="ic">?</span><span>I already play<small>Take a 12-puzzle placement test and start in the village that fits you.</small></span><span class="pill">Test</span></button></div>`, () => { S.welcome = 1; save(); });
  act($('#sheet'), { new: () => { closePanel(); S.seenV = { pawnbrook: 1 }; save(); runLesson(0, 0); }, place: () => { closePanel(); runPlacement(); } });
}

/* ================= start ================= */
cv = $('#cv'); cx = cv.getContext('2d');
if (S.cur >= freeV()) S.cur = freeV() - 1;
fitWorld(); hud(); spots(); requestAnimationFrame(loop);
new ResizeObserver(fitWorld).observe($('#stage'));
if (!S.welcome) welcome();
// small test hook
window.PTK = { get S() { return S; }, VILL, ENG, pickPuzzles, travel, runLesson, startGame, reviewGame, runRated, openHall, hud, spots, save };
})();
