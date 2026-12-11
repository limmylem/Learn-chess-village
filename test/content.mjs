// Checks every lesson, opening line and endgame drill against the rules (and the engine for "find the move" tasks).
// Run: node test/content.mjs   (add --engine to also ask the engine whether each task's answer is best)
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const C = require('../game/chess.js');
globalThis.window = globalThis;
require('../game/course.js'); require('../game/puzzles/index.js');
const ENGINE = process.argv.includes('--engine');
let fails = 0, checks = 0;
const bad = (where, msg) => { fails++; console.log('FAIL', where, '—', msg); };
const sq = s => /^[a-h][1-8]$/.test(s);
function legalPos(fen, where) {
  let p; try { p = new C.Pos(fen === 'start' ? C.START : fen); } catch (e) { bad(where, 'bad FEN ' + fen); return null; }
  if (p.k[0] < 0 || p.k[1] < 0) { bad(where, 'missing king ' + fen); return null; }
  if (p.attacked(p.k[(p.turn ^ 8) >> 3], p.turn)) { bad(where, 'side not to move is in check ' + fen); return null; }
  return p;
}
const themes = new Set(window.PZ_THEMES);
for (const [vi, v] of window.VILLAGES.entries()) for (const L of v.lessons) {
  if (L.drill && !themes.has(L.drill)) bad(L.id, 'unknown drill theme ' + L.drill);
  L.steps.forEach((st, i) => {
    const w = `${v.id}/${L.id}#${i + 1}`; checks++;
    if (st.fen && st.fen !== 'start' && !st.task && !st.play) { try { new C.Pos(st.fen); } catch (e) { bad(w, 'bad FEN'); } }
    for (const s of (st.marks || '').split(/\s+/).filter(Boolean)) if (!sq(s)) bad(w, 'bad mark ' + s);
    for (const a of (st.arrows || '').split(/\s+/).filter(Boolean)) if (!/^[a-h][1-8][a-h][1-8][rgb]?$/.test(a)) bad(w, 'bad arrow ' + a);
    if (st.say != null && st.fen && st.fen !== 'start' && !st.stars) { // a "say" board with both kings must be legal too
      const p = new C.Pos(st.fen); if (p.k[0] >= 0 && p.k[1] >= 0 && p.attacked(p.k[(p.turn ^ 8) >> 3], p.turn)) bad(w, 'illustration: side not to move is in check');
    }
    if (st.stars) { const from = st.stars.slice(1); if (!sq(from) || !'RBQKNP'.includes(st.stars[0])) bad(w, 'bad stars piece'); for (const s of st.at.split(' ')) if (!sq(s)) bad(w, 'bad star ' + s); }
    if (st.click) for (const s of st.ans.split(' ')) if (!sq(s)) bad(w, 'bad answer square ' + s);
    if (st.quiz && !(st.a >= 0 && st.a < st.opts.length)) bad(w, 'quiz answer out of range');
    if (st.ex && !themes.has(st.ex)) bad(w, 'unknown example theme ' + st.ex);
    if (st.task) {
      const p = legalPos(st.fen, w); if (!p) return;
      const sol = st.sol.split(' ');
      for (const a of (st.ok || '').split(' ').filter(Boolean)) { if (p.parse(a) == null) bad(w, 'alternative not legal: ' + a); }
      const q = p.clone();
      for (const m of sol) { if (q.parse(m) == null) { bad(w, `solution move ${m} not legal in ${q.fen()}`); return; } q.play(m); }
      if (st.mate && q.status() !== 'checkmate') bad(w, 'mate task does not end in mate');
      if (ENGINE && !st.mate && !st.free) {
        const r = C.think(st.fen, { time: 1500 });
        const want = p.parse(sol[0]), alts = (st.ok || '').split(' ').filter(Boolean).map(a => p.parse(a));
        if (r.move !== p.uci(want) && !alts.some(a => p.uci(a) === r.move)) {
          // allow if the solution is within 40cp of the engine's choice
          const sc = C.scoreAll(st.fen, 4).find(x => x.uci === p.uci(want));
          const top = C.scoreAll(st.fen, 4)[0];
          if (!sc || sc.score < top.score - 40) bad(w, `engine prefers ${r.san} (${r.score}) over ${sol[0]} (${sc && sc.score}) — ${st.task.replace(/<[^>]+>/g, '')}`);
        }
      }
    }
    if (st.play) { const p = legalPos(st.fen, w); if (p && p.status()) bad(w, 'play position already over'); }
  });
}
for (const e of window.ENDGAMES) { checks++; const p = legalPos(e.fen, 'endgame ' + e.id); if (p && p.status()) bad('endgame ' + e.id, 'already over'); }
for (const op of window.OPENINGS) op.lines.forEach((l, i) => {
  checks++;
  const p = new C.Pos(); const toks = l.pgn.replace(/\{[^}]*\}/g, '').split(/\s+/).filter(t => t && !/^\d+\.+$/.test(t)).map(t => t.replace(/^\d+\.+/, ''));
  for (const t of toks) { if (p.parse(t) == null) { bad(`opening ${op.id}:${i} ${l.name}`, `${t} is not legal after ${p.fen()}`); return; } p.play(t); }
  // the line must end with the learner's move or the opponent's: either is fine, but it must have some of each
  if (toks.length < 6) bad(`opening ${op.id}:${i}`, 'line too short');
});
// every example/drill theme must have puzzles near each village's level
const chunks = [];
for (let i = 0; i < 8; i++) { globalThis.PZ = globalThis.PZ || {}; require(`../game/puzzles/p${i}.js`); }
const all = Object.values(globalThis.PZ).flatMap(s => s.split('\n').map(l => { const [id, fen, mv, r, th] = l.split('|'); return { r: +r, th: (th || '').split('.').map(Number), n: mv.split(' ').length }; }));
for (const v of window.VILLAGES) for (const L of v.lessons) for (const st of L.steps) if (st.ex) {
  const ti = window.PZ_THEMES.indexOf(st.ex), r = Math.max(450, (v.band[0] + v.band[1]) / 2 + 100);
  const n = all.filter(p => p.th.includes(ti) && Math.abs(p.r - r) <= 400).length;
  if (n < (st.n || 2)) bad(`${v.id}/${L.id}`, `only ${n} puzzles for ${st.ex} near ${r}`);
}
console.log(`${checks} items checked, ${fails} problems`);
process.exit(fails ? 1 : 0);
