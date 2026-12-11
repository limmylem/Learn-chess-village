/* Pawn to King · the board: pixel pieces, click/drag moves, arrows, marks, stars, sounds. */
(function () {
'use strict';
const C = window.Chess;
/* ---- pixel pieces: silhouettes, outline and shading are added in code ---- */
const SIL = {
 p: ['', '', '', '      xxxx', '     xxxxxx', '     xxxxxx', '      xxxx', '     xxxxxx', '      xxxx', '      xxxx', '     xxxxxx', '    xxxxxxxx', '   xxxxxxxxxx', '   xxxxxxxxxx'],
 r: ['', '   xx xxxx xx', '   xx xxxx xx', '   xxxxxxxxxx', '    xxxxxxxx', '     xxxxxx', '     xxxxxx', '     xxxxxx', '     xxxxxx', '     xxxxxx', '    xxxxxxxx', '    xxxxxxxx', '   xxxxxxxxxx', '   xxxxxxxxxx'],
 n: ['', '      x x', '      xxxx', '     xxxxxx', '    xx#xxxxx', '   xxxxxxxxxx', '  xxxxxxxxxxx', '  xxx xxxxxxx', '   x  xxxxxxx', '     xxxxxxx', '    xxxxxxxx', '    xxxxxxxx', '   xxxxxxxxxx', '   xxxxxxxxxx'],
 b: ['', '       xx', '      xxxx', '     xxxxxx', '     xxx#xx', '    xxx#xxxx', '    xx#xxxxx', '     xxxxxx', '      xxxx', '     x####x', '      xxxx', '    xxxxxxxx', '   xxxxxxxxxx', '   xxxxxxxxxx'],
 q: ['', '  x  x xx x  x', '  x  x xx x  x', '  xx xxxxxx xx', '   xxxxxxxxxx', '   xxxxxxxxxx', '    xxxxxxxx', '     xxxxxx', '     xxxxxx', '    xxxxxxxx', '     xxxxxx', '    xxxxxxxx', '   xxxxxxxxxx', '   xxxxxxxxxx'],
 k: ['', '       xx', '     xxxxxx', '       xx', '      xxxx', '   xxxxxxxxxx', '  xxxxxxxxxxxx', '   xxxxxxxxxx', '    x######x', '     xxxxxx', '    xxxxxxxx', '     xxxxxx', '   xxxxxxxxxx', '   xxxxxxxxxx'],
};
const PAL = { w: { o: '#f6f0dc', h: '#ffffff', s: '#c4b998', l: '#1d1b22' }, b: { o: '#3d3858', h: '#6a6492', s: '#272339', l: '#0b0a12' } };
const PURL = {};
function pieceURL(code) { // code like 'wN'
  if (PURL[code]) return PURL[code];
  const col = code[0], t = code[1].toLowerCase(), pal = PAL[col], rows = SIL[t];
  const W = 16, H = 16, g = [];
  for (let y = 0; y < H; y++) { g.push([]); for (let x = 0; x < W; x++) { const ch = (rows[y] || '')[x] || ' '; g[y].push(ch === 'x' ? 'o' : ch === '#' ? 'd' : '.'); } }
  const filled = (x, y) => x >= 0 && y >= 0 && x < W && y < H && (g[y][x] === 'o' || g[y][x] === 'd');
  const out = g.map(r => r.slice());
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (g[y][x] === '.') { if (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1)) out[y][x] = 'l'; continue; }
    if (g[y][x] !== 'o') continue;
    if (!filled(x + 1, y) || !filled(x + 2, y)) out[y][x] = 's';
    else if (!filled(x - 1, y) || !filled(x, y - 1)) out[y][x] = 'h';
  }
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
    const v = out[y][X]; if (v === '.') continue;
    x.fillStyle = v === 'd' ? pal.l : pal[v]; x.fillRect(X, y, 1, 1);
  }
  return PURL[code] = c.toDataURL();
}

/* ---- sounds (tiny synth, no files) ---- */
let AC = null;
function beep(kind) {
  if (window.PTK_MUTE) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const T = AC.currentTime, o = AC.createOscillator(), g = AC.createGain();
    const spec = { move: [220, .06, 'square', .05], capture: [150, .09, 'square', .07], check: [520, .12, 'triangle', .07], good: [660, .14, 'triangle', .07], bad: [110, .2, 'sawtooth', .05], end: [392, .3, 'triangle', .07], star: [880, .08, 'square', .04] }[kind] || [300, .05, 'square', .04];
    o.type = spec[2]; o.frequency.setValueAtTime(spec[0], T);
    if (kind === 'good') o.frequency.setValueAtTime(880, T + .07);
    if (kind === 'end') o.frequency.setValueAtTime(523, T + .15);
    g.gain.setValueAtTime(spec[3], T); g.gain.exponentialRampToValueAtTime(.0001, T + spec[1]);
    o.connect(g); g.connect(AC.destination); o.start(T); o.stop(T + spec[1] + .02);
  } catch (e) {}
}

const FILES = 'abcdefgh';
const sqXY = (s, flip) => { const f = FILES.indexOf(s[0]), r = +s[1] - 1; return flip ? [7 - f, r] : [f, 7 - r]; };

class Board {
  constructor(el, o = {}) {
    this.el = el; this.o = o; this.flip = false; this.pcs = {}; this.sel = null; this.dests = []; this.interactive = false;
    el.classList.add('board');
    el.innerHTML = '<div class="sqs"></div><div class="hl"></div><div class="pcs"></div><svg class="arw" viewBox="0 0 800 800"></svg><div class="promo"></div>';
    this.sqs = el.querySelector('.sqs'); this.hl = el.querySelector('.hl'); this.pl = el.querySelector('.pcs'); this.svg = el.querySelector('.arw'); this.pm = el.querySelector('.promo');
    for (let i = 0; i < 64; i++) { const d = document.createElement('div'); d.className = 'sq ' + (((i >> 3) + i) & 1 ? 'dk' : 'lt'); this.sqs.appendChild(d); }
    this.coords(true);
    el.addEventListener('pointerdown', e => this.down(e));
    window.addEventListener('pointermove', e => this.moveDrag(e));
    window.addEventListener('pointerup', e => this.up(e));
    el.addEventListener('contextmenu', e => e.preventDefault());
    this.marks = ''; this.arrows = ''; this.stars = ''; this.last = null; this.check = null;
  }
  coords(on) {
    this.showCoords = on;
    this.sqs.querySelectorAll('.cf,.cr').forEach(n => n.remove());
    if (!on) return;
    const cells = this.sqs.children;
    for (let i = 0; i < 8; i++) {
      const f = this.flip ? FILES[7 - i] : FILES[i], r = this.flip ? i + 1 : 8 - i;
      const a = document.createElement('span'); a.className = 'cf'; a.textContent = f; cells[56 + i].appendChild(a);
      const b = document.createElement('span'); b.className = 'cr'; b.textContent = r; cells[i * 8].appendChild(b);
    }
  }
  setFlip(f) { if (this.flip === !!f) return; this.flip = !!f; this.coords(this.showCoords); const fen = this.fen; this.fen = null; this.pl.innerHTML = ''; this.pcs = {}; if (fen) this.set(fen, false); this.draw(); }
  sqAt(e) {
    const r = this.el.getBoundingClientRect(); const x = Math.floor((e.clientX - r.left) / r.width * 8), y = Math.floor((e.clientY - r.top) / r.height * 8);
    if (x < 0 || y < 0 || x > 7 || y > 7) return null;
    return this.flip ? FILES[7 - x] + (y + 1) : FILES[x] + (8 - y);
  }
  // fen board part (or full fen); pieces animate to their new squares
  set(fen, anim = true) {
    this.fen = fen;
    const want = {}; const rows = fen.split(' ')[0].split('/');
    rows.forEach((row, i) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) { f += +ch; continue; } const s = FILES[f++] + (8 - i); want[s] = (ch === ch.toUpperCase() ? 'w' : 'b') + ch.toUpperCase(); } });
    const old = this.pcs, next = {}, free = [];
    for (const s in old) { if (want[s] === old[s].code) { next[s] = old[s]; } else free.push(s); }
    const leftover = new Set(free);
    for (const s in want) {
      if (next[s]) continue;
      // reuse a vacated piece of the same kind (animates the move)
      let src = null, best = 99;
      for (const fs of leftover) if (old[fs].code === want[s] && !want[fs]) { const [a, b] = sqXY(fs), [c, d] = sqXY(s); const dd = Math.abs(a - c) + Math.abs(b - d); if (dd < best) { best = dd; src = fs; } }
      if (src && anim) { next[s] = old[src]; leftover.delete(src); }
      else { const im = document.createElement('img'); im.className = 'pc'; im.draggable = false; im.alt = ''; im.src = pieceURL(want[s]); this.pl.appendChild(im); next[s] = { el: im, code: want[s] }; if (anim) im.classList.add('pop'); }
    }
    for (const fs of leftover) { const el = old[fs].el; el.classList.add('gone'); setTimeout(() => el.remove(), 180); }
    this.pcs = next;
    for (const s in next) this.place(next[s].el, s);
  }
  place(el, s) { const [x, y] = sqXY(s, this.flip); el.style.transform = `translate(${x * 100}%,${y * 100}%)`; el.dataset.sq = s; }
  draw() {
    let h = '';
    const box = (s, cls) => { const [x, y] = sqXY(s, this.flip); h += `<i class="${cls}" style="left:${x * 12.5}%;top:${y * 12.5}%"></i>`; };
    if (this.last) { box(this.last[0], 'lm'); box(this.last[1], 'lm'); }
    if (this.check) box(this.check, 'ck');
    if (this.sel) box(this.sel, 'sl');
    for (const s of this.marks.split(/\s+/).filter(Boolean)) box(s, 'mk');
    for (const s of this.dests) box(s, this.pcs[s] ? 'cap' : 'dot');
    for (const s of this.stars.split(/\s+/).filter(Boolean)) box(s, 'star');
    if (this.flash) for (const [s, c] of this.flash) box(s, c);
    this.hl.innerHTML = h;
    // arrows
    let a = '';
    for (const ar of this.arrows.split(/\s+/).filter(Boolean)) {
      const f = ar.slice(0, 2), t = ar.slice(2, 4), col = ar[4] === 'r' ? '#d92b45' : ar[4] === 'b' ? '#2563eb' : '#16924a';
      const [x1, y1] = sqXY(f, this.flip), [x2, y2] = sqXY(t, this.flip);
      const X1 = x1 * 100 + 50, Y1 = y1 * 100 + 50, X2 = x2 * 100 + 50, Y2 = y2 * 100 + 50;
      const L = Math.hypot(X2 - X1, Y2 - Y1), ux = (X2 - X1) / L, uy = (Y2 - Y1) / L;
      const ex = X2 - ux * 30, ey = Y2 - uy * 30;
      a += `<line x1="${X1}" y1="${Y1}" x2="${ex}" y2="${ey}" stroke="${col}" stroke-width="16" stroke-linecap="square" opacity=".8"/>`;
      a += `<polygon points="${X2 - ux * 6},${Y2 - uy * 6} ${ex - uy * 26},${ey + ux * 26} ${ex + uy * 26},${ey - ux * 26}" fill="${col}" opacity=".8"/>`;
    }
    this.svg.innerHTML = a;
  }
  // interaction: the owner sets this.canMove(sq) -> dests[] and this.onMove(from,to,promo)
  down(e) {
    if (!this.interactive || e.button > 0) return;
    const s = this.sqAt(e); if (!s) return;
    if (this.pm.classList.contains('on')) return;
    if (this.sel && this.dests.includes(s)) { this.tryMove(this.sel, s); return; }
    const d = this.canMove ? this.canMove(s) : [];
    if (d && d.length) {
      this.sel = s; this.dests = d; this.draw();
      const p = this.pcs[s];
      if (p) { this.drag = { s, el: p.el, x: e.clientX, y: e.clientY, moved: false }; e.preventDefault(); }
    } else if (this.onClick) { this.sel = null; this.dests = []; this.draw(); this.onClick(s); }
    else { this.sel = null; this.dests = []; this.draw(); }
  }
  moveDrag(e) {
    const d = this.drag; if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4) return;
    d.moved = true; const r = this.el.getBoundingClientRect(), w = r.width / 8;
    d.el.classList.add('drag');
    d.el.style.transform = `translate(${e.clientX - r.left - w / 2}px,${e.clientY - r.top - w / 2}px) scale(1.15)`;
  }
  up(e) {
    const d = this.drag; if (!d) return; this.drag = null;
    d.el.classList.remove('drag');
    if (!d.moved) return;
    const s = this.sqAt(e);
    if (s && s !== d.s && this.dests.includes(s)) { this.tryMove(d.s, s, true); }
    else this.place(d.el, d.s);
  }
  tryMove(f, t, dragged) {
    const p = this.pcs[f];
    this.sel = null; this.dests = []; this.draw();
    const promo = p && p.code[1] === 'P' && (t[1] === '8' || t[1] === '1');
    if (dragged && p) p.el.classList.add('nomove');
    if (dragged && p) { this.place(p.el, t); requestAnimationFrame(() => p.el.classList.remove('nomove')); }
    if (promo && !this.autoQueen) {
      const col = p.code[0];
      this.pm.innerHTML = ['Q', 'R', 'B', 'N'].map(x => `<button data-p="${x.toLowerCase()}" title="${{ Q: 'Queen', R: 'Rook', B: 'Bishop', N: 'Knight' }[x]}"><img src="${pieceURL(col + x)}" alt="${x}"></button>`).join('');
      this.pm.classList.add('on');
      this.pm.onclick = ev => { const b = ev.target.closest('button'); if (!b) return; this.pm.classList.remove('on'); this.onMove && this.onMove(f, t, b.dataset.p); };
      return;
    }
    this.onMove && this.onMove(f, t, promo ? 'q' : '');
  }
}
window.PTKBoard = { Board, pieceURL, beep, sqXY };
})();
