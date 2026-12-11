/* Pawn to King · chess rules and engine.
   One file for the page and the engine worker: the page loads it with a <script> tag,
   and new Worker('chess.js') runs the same file as the computer opponent.
   Board: 0x88 (square = rank*16 + file, rank 0 is White's first rank). */
(function (G) {
'use strict';
const P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6, WHITE = 0, BLACK = 8;
const F_EP = 1, F_CASTLE = 2, F_DOUBLE = 4;
const NDIR = [14, 18, 31, 33, -14, -18, -31, -33], KDIR = [1, 15, 16, 17, -1, -15, -16, -17];
const BDIR = [15, 17, -15, -17], RDIR = [1, 16, -1, -16];
const SYM = ' pnbrqk', VAL = [0, 100, 320, 330, 500, 900, 0];
const sqName = s => 'abcdefgh'[s & 7] + ((s >> 4) + 1);
const sqOf = n => (n.charCodeAt(1) - 49) * 16 + (n.charCodeAt(0) - 97);
const mk = (f, t, pr, fl) => f | t << 7 | (pr || 0) << 14 | (fl || 0) << 17;
const mFrom = m => m & 127, mTo = m => m >> 7 & 127, mPromo = m => m >> 14 & 7, mFlag = m => m >> 17 & 7;

/* ---- zobrist ---- */
let seed = 0x9e3779b9;
const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
const ZL = new Int32Array(16 * 128), ZH = new Int32Array(16 * 128);
for (let i = 0; i < ZL.length; i++) { ZL[i] = rnd(); ZH[i] = rnd(); }
const ZCL = new Int32Array(16), ZCH = new Int32Array(16), ZEL = new Int32Array(8), ZEH = new Int32Array(8);
for (let i = 0; i < 16; i++) { ZCL[i] = rnd(); ZCH[i] = rnd(); }
for (let i = 0; i < 8; i++) { ZEL[i] = rnd(); ZEH[i] = rnd(); }
const ZSL = rnd(), ZSH = rnd();

/* ---- evaluation tables (PeSTO, a8..h8 first) ---- */
const MGV = [0, 82, 337, 365, 477, 1025, 0], EGV = [0, 94, 281, 297, 512, 936, 0], PH = [0, 0, 1, 1, 2, 4, 0];
const T = {
 mp: [0,0,0,0,0,0,0,0,98,134,61,95,68,126,34,-11,-6,7,26,31,65,56,25,-20,-14,13,6,21,23,12,17,-23,-27,-2,-5,12,17,6,10,-25,-26,-4,-4,-10,3,3,33,-12,-35,-1,-20,-23,-15,24,38,-22,0,0,0,0,0,0,0,0],
 ep: [0,0,0,0,0,0,0,0,178,173,158,134,147,132,165,187,94,100,85,67,56,53,82,84,32,24,13,5,-2,4,17,17,13,9,-3,-7,-7,-8,3,-1,4,7,-6,1,0,-5,-1,-8,13,8,8,10,13,0,2,-7,0,0,0,0,0,0,0,0],
 mn: [-167,-89,-34,-49,61,-97,-15,-107,-73,-41,72,36,23,62,7,-17,-47,60,37,65,84,129,73,44,-9,17,19,53,37,69,18,22,-13,4,16,13,28,19,21,-8,-23,-9,12,10,19,17,25,-16,-29,-53,-12,-3,-1,18,-14,-19,-105,-21,-58,-33,-17,-28,-19,-23],
 en: [-58,-38,-13,-28,-31,-27,-63,-99,-25,-8,-25,-2,-9,-25,-24,-52,-24,-20,10,9,-1,-9,-19,-41,-17,3,22,22,22,11,8,-18,-18,-6,16,25,16,17,4,-18,-23,-3,-1,15,10,-3,-20,-22,-42,-20,-10,-5,-2,-20,-23,-44,-29,-51,-23,-15,-22,-18,-50,-64],
 mb: [-29,4,-82,-37,-25,-42,7,-8,-26,16,-18,-13,30,59,18,-47,-16,37,43,40,35,50,37,-2,-4,5,19,50,37,37,7,-2,-6,13,13,26,34,12,10,4,0,15,15,15,14,27,18,10,4,15,16,0,7,21,33,1,-33,-3,-14,-21,-13,-12,-39,-21],
 eb: [-14,-21,-11,-8,-7,-9,-17,-24,-8,-4,7,-12,-3,-13,-4,-14,2,-8,0,-1,-2,6,0,4,-3,9,12,9,14,10,3,2,-6,3,13,19,7,10,-3,-9,-12,-3,8,10,13,3,-7,-15,-14,-18,-7,-1,4,-9,-15,-27,-23,-9,-23,-5,-9,-16,-5,-17],
 mr: [32,42,32,51,63,9,31,43,27,32,58,62,80,67,26,44,-5,19,26,36,17,45,61,16,-24,-11,7,26,24,35,-8,-20,-36,-26,-12,-1,9,-7,6,-23,-45,-25,-16,-17,3,0,-5,-33,-44,-16,-20,-9,-1,11,-6,-71,-19,-13,1,17,16,7,-37,-26],
 er: [13,10,18,15,12,12,8,5,11,13,13,11,-3,3,8,3,7,7,7,5,4,-3,-5,-3,4,3,13,1,2,1,-1,2,3,5,8,4,-5,-6,-8,-11,-4,0,-5,-1,-7,-12,-8,-16,-6,-6,0,2,-9,-9,-11,-3,-9,2,3,-1,-5,-13,4,-20],
 mq: [-28,0,29,12,59,44,43,45,-24,-39,-5,1,-16,57,28,54,-13,-17,7,8,29,56,47,57,-27,-27,-16,-16,-1,17,-2,1,-9,-26,-9,-10,-2,-4,3,-3,-14,2,-11,-2,-5,2,14,5,-35,-8,11,2,8,15,-3,1,-1,-18,-9,10,-15,-25,-31,-50],
 eq: [-9,22,22,27,27,19,10,20,-17,20,32,41,58,25,30,0,-20,6,9,49,47,35,19,9,3,22,24,45,57,40,57,36,-18,28,19,47,31,34,39,23,-16,-27,15,6,9,17,10,5,-22,-23,-30,-16,-16,-23,-36,-32,-33,-28,-22,-43,-5,-32,-20,-41],
 mk: [-65,23,16,-15,-56,-34,2,13,29,-1,-20,-7,-8,-4,-38,-29,-9,24,2,-16,-20,6,22,-22,-17,-20,-12,-27,-30,-25,-14,-36,-49,-1,-27,-39,-46,-44,-33,-51,-14,-14,-22,-46,-44,-30,-15,-27,1,7,-8,-64,-43,-16,9,8,-15,36,12,-54,8,-28,24,14],
 ek: [-74,-35,-18,-18,-11,15,4,-17,-12,17,14,17,17,38,23,11,10,17,23,15,20,45,44,13,-8,22,24,27,26,33,26,3,-18,-4,21,24,27,23,9,-11,-19,-3,11,21,23,16,7,-9,-27,-11,4,13,14,4,-5,-17,-53,-34,-21,-11,-28,-14,-24,-43],
};
// PSQ[piece][sq] = combined mg/eg in two Int16 tables, already from White's point of view (black negative)
const PMG = new Int16Array(16 * 128), PEG = new Int16Array(16 * 128);
(() => {
  const names = [null, 'p', 'n', 'b', 'r', 'q', 'k'];
  for (let t = 1; t <= 6; t++) for (let s = 0; s < 128; s++) {
    if (s & 0x88) continue;
    const r = s >> 4, f = s & 7;
    const wi = (7 - r) * 8 + f, bi = r * 8 + f;
    PMG[t * 128 + s] = MGV[t] + T['m' + names[t]][wi];
    PEG[t * 128 + s] = EGV[t] + T['e' + names[t]][wi];
    PMG[(t | 8) * 128 + s] = -(MGV[t] + T['m' + names[t]][bi]);
    PEG[(t | 8) * 128 + s] = -(EGV[t] + T['e' + names[t]][bi]);
  }
})();

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
// castling rights lost when a piece moves from/to these squares
const CMASK = new Uint8Array(128).fill(15);
CMASK[0] = 15 ^ 2; CMASK[7] = 15 ^ 1; CMASK[4] = 15 ^ 3; CMASK[112] = 15 ^ 8; CMASK[119] = 15 ^ 4; CMASK[116] = 15 ^ 12;

class Pos {
  constructor(fen) { this.load(fen || START); }
  load(fen) {
    const b = this.b = new Int8Array(128);
    const parts = String(fen).trim().split(/\s+/);
    const rows = parts[0].split('/');
    if (rows.length !== 8) throw new Error('bad fen');
    this.k = [-1, -1];
    for (let i = 0; i < 8; i++) {
      let f = 0;
      for (const ch of rows[i]) {
        if (/\d/.test(ch)) { f += +ch; continue; }
        const lo = ch.toLowerCase(), t = SYM.indexOf(lo);
        if (t < 1 || f > 7) throw new Error('bad fen');
        const s = (7 - i) * 16 + f++;
        b[s] = t | (ch === lo ? BLACK : WHITE);
      }
      if (f !== 8) throw new Error('bad fen');
    }
    this.turn = parts[1] === 'b' ? BLACK : WHITE;
    const c = parts[2] || '-';
    this.castle = (c.includes('K') ? 1 : 0) | (c.includes('Q') ? 2 : 0) | (c.includes('k') ? 4 : 0) | (c.includes('q') ? 8 : 0);
    this.ep = parts[3] && parts[3] !== '-' ? sqOf(parts[3]) : -1;
    this.half = +(parts[4] || 0); this.full = +(parts[5] || 1);
    // drop castling rights that the position can't have
    const need = [[1, 4, 7, WHITE], [2, 4, 0, WHITE], [4, 116, 119, BLACK], [8, 116, 112, BLACK]];
    for (const [bit, ks, rs, col] of need) if (b[ks] !== (K | col) || b[rs] !== (R | col)) this.castle &= ~bit;
    this.stack = []; this.hist = []; this._lm = [];
    this.recalc();
  }
  recalc() {
    let hl = 0, hh = 0, mg = 0, eg = 0, ph = 0;
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = this.b[s]; if (!p) continue;
      hl ^= ZL[p * 128 + s]; hh ^= ZH[p * 128 + s];
      mg += PMG[p * 128 + s]; eg += PEG[p * 128 + s]; ph += PH[p & 7];
      if ((p & 7) === K) this.k[p >> 3] = s;
    }
    if (this.turn) { hl ^= ZSL; hh ^= ZSH; }
    hl ^= ZCL[this.castle]; hh ^= ZCH[this.castle];
    if (this.ep >= 0) { hl ^= ZEL[this.ep & 7]; hh ^= ZEH[this.ep & 7]; }
    this.hl = hl; this.hh = hh; this.mg = mg; this.eg = eg; this.ph = ph;
  }
  put(s, p) { this.b[s] = p; const i = p * 128 + s; this.hl ^= ZL[i]; this.hh ^= ZH[i]; this.mg += PMG[i]; this.eg += PEG[i]; this.ph += PH[p & 7]; if ((p & 7) === K) this.k[p >> 3] = s; }
  take(s) { const p = this.b[s]; this.b[s] = 0; const i = p * 128 + s; this.hl ^= ZL[i]; this.hh ^= ZH[i]; this.mg -= PMG[i]; this.eg -= PEG[i]; this.ph -= PH[p & 7]; return p; }

  attacked(s, by) {
    const b = this.b;
    if (by === WHITE) { if (!((s - 15) & 0x88) && b[s - 15] === P) return true; if (!((s - 17) & 0x88) && b[s - 17] === P) return true; }
    else { if (!((s + 15) & 0x88) && b[s + 15] === (P | 8)) return true; if (!((s + 17) & 0x88) && b[s + 17] === (P | 8)) return true; }
    for (let i = 0; i < 8; i++) { const t = s + NDIR[i]; if (!(t & 0x88) && b[t] === (N | by)) return true; }
    for (let i = 0; i < 8; i++) { const t = s + KDIR[i]; if (!(t & 0x88) && b[t] === (K | by)) return true; }
    for (let i = 0; i < 4; i++) {
      const d = BDIR[i]; let t = s + d;
      while (!(t & 0x88)) { const p = b[t]; if (p) { if (p === (B | by) || p === (Q | by)) return true; break; } t += d; }
    }
    for (let i = 0; i < 4; i++) {
      const d = RDIR[i]; let t = s + d;
      while (!(t & 0x88)) { const p = b[t]; if (p) { if (p === (R | by) || p === (Q | by)) return true; break; } t += d; }
    }
    return false;
  }
  inCheck(col = this.turn) { return this.attacked(this.k[col >> 3], col ^ 8); }

  // pseudo-legal moves; caps=true gives captures and queen promotions only
  gen(caps) {
    const b = this.b, us = this.turn, them = us ^ 8, out = [];
    const fwd = us ? -16 : 16, r2 = us ? 6 : 1, r7 = us ? 1 : 6;
    for (let s = 0; s < 128; s++) {
      if (s & 0x88) { s += 7; continue; }
      const p = b[s]; if (!p || (p & 8) !== us) continue;
      const t = p & 7;
      if (t === P) {
        const r = s >> 4, one = s + fwd;
        if (!b[one]) {
          if (r === r7) { out.push(mk(s, one, Q)); if (!caps) { out.push(mk(s, one, N)); out.push(mk(s, one, R)); out.push(mk(s, one, B)); } }
          else if (!caps) { out.push(mk(s, one)); if (r === r2 && !b[one + fwd]) out.push(mk(s, one + fwd, 0, F_DOUBLE)); }
        }
        for (const d of [fwd - 1, fwd + 1]) {
          const c = s + d; if (c & 0x88) continue;
          if (b[c] && (b[c] & 8) === them) {
            if (r === r7) { out.push(mk(s, c, Q)); if (!caps) { out.push(mk(s, c, N)); out.push(mk(s, c, R)); out.push(mk(s, c, B)); } }
            else out.push(mk(s, c));
          } else if (c === this.ep) out.push(mk(s, c, 0, F_EP));
        }
      } else if (t === N || t === K) {
        const D = t === N ? NDIR : KDIR;
        for (let i = 0; i < 8; i++) {
          const c = s + D[i]; if (c & 0x88) continue;
          const q = b[c];
          if (q ? (q & 8) === them : !caps) out.push(mk(s, c));
        }
        if (t === K && !caps) {
          const home = us ? 116 : 4, cr = this.castle >> (us ? 2 : 0);
          if (s === home && (cr & 3) && !this.attacked(s, them)) {
            if ((cr & 1) && !b[s + 1] && !b[s + 2] && b[s + 3] === (R | us) && !this.attacked(s + 1, them) && !this.attacked(s + 2, them)) out.push(mk(s, s + 2, 0, F_CASTLE));
            if ((cr & 2) && !b[s - 1] && !b[s - 2] && !b[s - 3] && b[s - 4] === (R | us) && !this.attacked(s - 1, them) && !this.attacked(s - 2, them)) out.push(mk(s, s - 2, 0, F_CASTLE));
          }
        }
      } else {
        const D = t === B ? BDIR : t === R ? RDIR : KDIR, n = t === Q ? 8 : 4;
        for (let i = 0; i < n; i++) {
          const d = D[i]; let c = s + d;
          while (!(c & 0x88)) {
            const q = b[c];
            if (q) { if ((q & 8) === them) out.push(mk(s, c)); break; }
            if (!caps) out.push(mk(s, c));
            c += d;
          }
        }
      }
    }
    return out;
  }
  // make a pseudo-legal move; returns false (and undoes it) if it leaves the king in check
  make(m) {
    const b = this.b, f = mFrom(m), t = mTo(m), fl = mFlag(m), pr = mPromo(m), us = this.turn;
    this.stack.push(this.castle, this.ep, this.half, this.hl, this.hh, b[t], fl & F_EP ? b[t + (us ? 16 : -16)] : 0);
    this.hist.push(this.hl ^ (this.hh << 1));
    this.hl ^= ZCL[this.castle]; this.hh ^= ZCH[this.castle];
    if (this.ep >= 0) { this.hl ^= ZEL[this.ep & 7]; this.hh ^= ZEH[this.ep & 7]; }
    const p = this.take(f);
    if (b[t]) this.take(t);
    if (fl & F_EP) this.take(t + (us ? 16 : -16));
    this.put(t, pr ? pr | us : p);
    if (fl & F_CASTLE) { if (t > f) this.put(f + 1, this.take(f + 3)); else this.put(f - 1, this.take(f - 4)); }
    this.half = (p & 7) === P || this.stack[this.stack.length - 2] ? 0 : this.half + 1;
    if (us) this.full++;
    this.castle &= CMASK[f] & CMASK[t];
    this.ep = fl & F_DOUBLE ? (f + t) >> 1 : -1;
    // only record an en-passant square if a capture is really possible (keeps hashes/FENs canonical)
    if (this.ep >= 0) { const ep = this.ep, them = us ^ 8, ps = ep + (us ? -16 : 16), a = ps - 1, c = ps + 1; if (!((!(a & 0x88) && b[a] === (P | them)) || (!(c & 0x88) && b[c] === (P | them)))) this.ep = -1; }
    this.hl ^= ZCL[this.castle]; this.hh ^= ZCH[this.castle];
    if (this.ep >= 0) { this.hl ^= ZEL[this.ep & 7]; this.hh ^= ZEH[this.ep & 7]; }
    this.turn ^= 8; this.hl ^= ZSL; this.hh ^= ZSH;
    this.lastMoves.push(m);
    if (this.attacked(this.k[us >> 3], this.turn)) { this.unmake(); return false; }
    return true;
  }
  unmake() {
    const m = this.lastMoves.pop(), b = this.b;
    this.turn ^= 8; const us = this.turn;
    const f = mFrom(m), t = mTo(m), fl = mFlag(m), pr = mPromo(m);
    const st = this.stack, epCap = st.pop(), cap = st.pop(), hh = st.pop(), hl = st.pop();
    this.half = st.pop(); this.ep = st.pop(); this.castle = st.pop();
    this.hist.pop();
    if (fl & F_CASTLE) { if (t > f) this.put(f + 3, this.take(f + 1)); else this.put(f - 4, this.take(f - 1)); }
    const p = this.take(t);
    this.put(f, pr ? P | us : p);
    if (cap) this.put(t, cap);
    if (fl & F_EP) this.put(t + (us ? 16 : -16), epCap);
    if (us) this.full--;
    this.hl = hl; this.hh = hh;
  }
  nullMove() { this.stack.push(this.ep, this.hl, this.hh); this.hist.push(this.hl ^ (this.hh << 1)); if (this.ep >= 0) { this.hl ^= ZEL[this.ep & 7]; this.hh ^= ZEH[this.ep & 7]; } this.ep = -1; this.turn ^= 8; this.hl ^= ZSL; this.hh ^= ZSH; }
  unNull() { this.turn ^= 8; this.hist.pop(); this.hh = this.stack.pop(); this.hl = this.stack.pop(); this.ep = this.stack.pop(); }

  legal() { const out = []; for (const m of this.gen(false)) if (this.make(m)) { this.unmake(); out.push(m); } return out; }
  // repetitions of the current position earlier in the game (same side to move)
  reps() { const h = this.hl ^ (this.hh << 1), H = this.hist; let n = 0; for (let i = H.length - 2, j = 0; i >= 0 && j < this.half; i -= 2, j += 2) if (H[i] === h) n++; return n; }
  material() { let w = 0, bl = 0; for (let s = 0; s < 128; s++) { if (s & 0x88) { s += 7; continue; } const p = this.b[s]; if (!p) continue; if (p & 8) bl += VAL[p & 7]; else w += VAL[p & 7]; } return [w, bl]; }
  insufficient() {
    const minors = []; let other = 0;
    for (let s = 0; s < 128; s++) { if (s & 0x88) { s += 7; continue; } const p = this.b[s], t = p & 7; if (!p || t === K) continue; if (t === N || t === B) minors.push([t, s]); else other++; }
    if (other) return false;
    if (minors.length <= 1) return true;
    // only bishops, all on one colour
    if (minors.every(([t]) => t === B)) { const c = minors.map(([, s]) => ((s >> 4) + (s & 7)) & 1); return c.every(x => x === c[0]); }
    return false;
  }
  // 'checkmate' | 'stalemate' | 'fifty' | 'repetition' | 'material' | null
  status() {
    const any = this.legal().length > 0;
    if (!any) return this.inCheck() ? 'checkmate' : 'stalemate';
    if (this.insufficient()) return 'material';
    if (this.half >= 100) return 'fifty';
    if (this.reps() >= 2) return 'repetition';
    return null;
  }
  fen() {
    let s = '';
    for (let r = 7; r >= 0; r--) {
      let e = 0;
      for (let f = 0; f < 8; f++) {
        const p = this.b[r * 16 + f];
        if (!p) { e++; continue; }
        if (e) { s += e; e = 0; }
        const c = SYM[p & 7]; s += p & 8 ? c : c.toUpperCase();
      }
      if (e) s += e;
      if (r) s += '/';
    }
    const c = (this.castle & 1 ? 'K' : '') + (this.castle & 2 ? 'Q' : '') + (this.castle & 4 ? 'k' : '') + (this.castle & 8 ? 'q' : '');
    return `${s} ${this.turn ? 'b' : 'w'} ${c || '-'} ${this.ep >= 0 ? sqName(this.ep) : '-'} ${this.half} ${this.full}`;
  }
  san(m, legal) {
    const f = mFrom(m), t = mTo(m), p = this.b[f], tp = p & 7;
    let s;
    if (mFlag(m) & F_CASTLE) s = t > f ? 'O-O' : 'O-O-O';
    else {
      const cap = this.b[t] || (mFlag(m) & F_EP);
      if (tp === P) s = (cap ? 'abcdefgh'[f & 7] + 'x' : '') + sqName(t) + (mPromo(m) ? '=' + SYM[mPromo(m)].toUpperCase() : '');
      else {
        legal = legal || this.legal();
        const amb = legal.filter(o => o !== m && mTo(o) === t && this.b[mFrom(o)] === p);
        let d = '';
        if (amb.length) {
          const sf = amb.some(o => (mFrom(o) & 7) === (f & 7)), sr = amb.some(o => (mFrom(o) >> 4) === (f >> 4));
          d = !sf ? 'abcdefgh'[f & 7] : !sr ? String((f >> 4) + 1) : sqName(f);
        }
        s = SYM[tp].toUpperCase() + d + (cap ? 'x' : '') + sqName(t);
      }
    }
    if (this.make(m)) {
      if (this.inCheck()) s += this.legal().length ? '+' : '#';
      this.unmake();
    }
    return s;
  }
  uci(m) { return sqName(mFrom(m)) + sqName(mTo(m)) + (mPromo(m) ? SYM[mPromo(m)] : ''); }
  // accepts SAN ("Nf3", "exd5", "O-O", "e8=Q+") or UCI ("g1f3")
  parse(str) {
    const legal = this.legal();
    let s = String(str).trim().replace(/[+#!?]+$/, '').replace(/0/g, 'O');
    if (/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(s)) {
      const f = sqOf(s.slice(0, 2)), t = sqOf(s.slice(2, 4)), pr = s[4] ? SYM.indexOf(s[4]) : 0;
      return legal.find(m => mFrom(m) === f && mTo(m) === t && (!mPromo(m) || mPromo(m) === (pr || Q))) || null;
    }
    for (const m of legal) if (this.san(m, legal).replace(/[+#]$/, '') === s) return m;
    // forgiving: "Pe4", missing x, "e8Q"
    const loose = x => x.replace(/x|=/g, '').replace(/^P(?=[a-h])/, '');
    for (const m of legal) if (loose(this.san(m, legal).replace(/[+#]$/, '')) === loose(s)) return m;
    return null;
  }
  play(str) { const m = this.parse(str); if (m == null) throw new Error('illegal move ' + str + ' in ' + this.fen()); this.make(m); return m; }
  clone() { const c = new Pos(this.fen()); c.hist = this.hist.slice(); return c; }
  get lastMoves() { return this._lm || (this._lm = []); }
}

/* ---------------- evaluation ---------------- */
const PASSED = [0, 5, 10, 20, 35, 60, 100, 0];
function evaluate(pos) {
  const b = pos.b, ph = Math.min(pos.ph, 24);
  let mg = pos.mg, eg = pos.eg;
  // pawn structure, bishop pair, rooks on open files, mop-up
  const pf = [new Int8Array(10), new Int8Array(10)], bMax = new Int8Array(10).fill(-1), wMin = new Int8Array(10).fill(8);
  let wb = 0, bb = 0, wm = 0, bm = 0, wp = 0, bp = 0;
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) { s += 7; continue; }
    const p = b[s]; if (!p) continue;
    const t = p & 7, c = p >> 3, f = (s & 7) + 1, r = s >> 4;
    if (t === P) { pf[c][f]++; if (c) { bp++; if (r > bMax[f]) bMax[f] = r; } else { wp++; if (r < wMin[f]) wMin[f] = r; } }
    else if (t !== K) { if (c) bm += VAL[t]; else wm += VAL[t]; if (t === B) c ? bb++ : wb++; }
  }
  if (wb >= 2) { mg += 30; eg += 45; } if (bb >= 2) { mg -= 30; eg -= 45; }
  for (let s = 0; s < 128; s++) {
    if (s & 0x88) { s += 7; continue; }
    const p = b[s]; if (!p) continue;
    const t = p & 7, c = p >> 3, f = (s & 7) + 1, r = s >> 4, sg = c ? -1 : 1;
    if (t === P) {
      if (!pf[c][f - 1] && !pf[c][f + 1]) { mg -= 12 * sg; eg -= 15 * sg; }
      if (pf[c][f] > 1) { mg -= 8 * sg; eg -= 14 * sg; }
      const passed = c === 0 ? bMax[f - 1] <= r && bMax[f] <= r && bMax[f + 1] <= r : wMin[f - 1] >= r && wMin[f] >= r && wMin[f + 1] >= r;
      if (passed) { const adv = c ? 7 - r : r; mg += PASSED[adv] * sg * 0.6; eg += PASSED[adv] * sg * 1.3; }
    } else if (t === R) {
      if (!pf[c][f]) { mg += (pf[1 - c][f] ? 10 : 22) * sg; eg += 8 * sg; }
    }
  }
  let sc = (mg * ph + eg * (24 - ph)) / 24;
  // mop-up: drive a bare king to the edge
  const wmat = wm + wp * 100, bmat = bm + bp * 100;
  if ((bp === 0 && wmat - bmat >= 400) || (wp === 0 && bmat - wmat >= 400)) {
    const win = wmat > bmat ? 0 : 1, lk = pos.k[1 - win], wk = pos.k[win];
    const cd = Math.max(3 - (lk & 7), (lk & 7) - 4) + Math.max(3 - (lk >> 4), (lk >> 4) - 4);
    const kd = Math.abs((lk & 7) - (wk & 7)) + Math.abs((lk >> 4) - (wk >> 4));
    const bonus = cd * 12 + (14 - kd) * 6;
    sc += win ? -bonus : bonus;
  }
  if (wp + bp === 0 && pos.ph <= 2 && pos.insufficient()) return 0;
  // a side without pawns that is only a minor piece up can't win
  if (wp === 0 && wmat - bmat < 400 && sc > 0) sc /= 8;
  if (bp === 0 && bmat - wmat < 400 && sc < 0) sc /= 8;
  sc = Math.round(sc) + (pos.turn ? -12 : 12);
  return pos.turn ? -sc : sc;
}
/* ---------------- search ---------------- */
const MATE = 30000, INF = 32000;
const TTN = 1 << 19, TTM = TTN - 1;
const ttKey = new Int32Array(TTN), ttMove = new Int32Array(TTN), ttScore = new Int16Array(TTN), ttDepth = new Int8Array(TTN), ttFlag = new Int8Array(TTN);
const KILL = new Int32Array(128 * 2), HIST = new Int32Array(16 * 128);

class Search {
  constructor(pos, o) {
    this.pos = pos; this.nodes = 0; this.stop = false;
    this.deadline = o.time ? Date.now() + o.time : Infinity; this.maxNodes = o.nodes || Infinity;
    KILL.fill(0); HIST.fill(0);
  }
  check() { if ((++this.nodes & 1023) === 0 && (Date.now() > this.deadline || this.nodes > this.maxNodes)) this.stop = true; }
  order(ms, ttm, ply) {
    const b = this.pos.b, sc = new Int32Array(ms.length);
    for (let i = 0; i < ms.length; i++) {
      const m = ms[i], v = b[mTo(m)];
      if (m === ttm) sc[i] = 1e7;
      else if (v || (mFlag(m) & F_EP)) sc[i] = 1e6 + (v ? VAL[v & 7] : 100) * 10 - VAL[b[mFrom(m)] & 7] / 10;
      else if (mPromo(m)) sc[i] = 9e5 + mPromo(m);
      else if (m === KILL[ply * 2]) sc[i] = 8e5;
      else if (m === KILL[ply * 2 + 1]) sc[i] = 7e5;
      else sc[i] = HIST[b[mFrom(m)] * 128 + mTo(m)];
    }
    const idx = Array.from(ms.keys()).sort((a, c) => sc[c] - sc[a]);
    return idx.map(i => ms[i]);
  }
  qs(alpha, beta, ply) {
    this.check(); if (this.stop) return 0;
    const pos = this.pos, inC = pos.inCheck();
    let best = -INF;
    if (!inC) {
      const sp = evaluate(pos);
      if (sp >= beta) return sp;
      if (sp > alpha) alpha = sp;
      best = sp;
    }
    if (ply > 60) return evaluate(pos);
    const ms = this.order(pos.gen(!inC), 0, Math.min(ply, 127));
    let legal = 0;
    for (const m of ms) {
      if (!inC && !pos.b[mTo(m)] && !(mFlag(m) & F_EP) && mPromo(m) !== Q) continue;
      if (!pos.make(m)) continue;
      legal++;
      const s = -this.qs(-beta, -alpha, ply + 1);
      pos.unmake();
      if (this.stop) return 0;
      if (s > best) { best = s; if (s > alpha) { alpha = s; if (s >= beta) return s; } }
    }
    if (inC && !legal) return -MATE + ply;
    return best;
  }
  ab(depth, alpha, beta, ply, nul) {
    const pos = this.pos;
    if (ply && (pos.half >= 100 || pos.reps() >= 1 || pos.insufficient())) return 0;
    const inC = pos.inCheck();
    if (inC) depth++;
    if (depth <= 0) return this.qs(alpha, beta, ply);
    this.check(); if (this.stop) return 0;
    // mate distance pruning
    alpha = Math.max(alpha, -MATE + ply); beta = Math.min(beta, MATE - ply - 1); if (alpha >= beta) return alpha;
    const ti = pos.hl & TTM, key = pos.hh;
    let ttm = 0;
    if (ttKey[ti] === key) {
      ttm = ttMove[ti];
      if (ply && ttDepth[ti] >= depth) {
        let s = ttScore[ti]; if (s > MATE - 500) s -= ply; else if (s < -MATE + 500) s += ply;
        const f = ttFlag[ti];
        if (f === 0 || (f === 1 && s >= beta) || (f === 2 && s <= alpha)) return s;
      }
    }
    const pv = beta - alpha > 1;
    if (!pv && !inC && depth <= 3) {
      const e = evaluate(pos);
      if (e - 90 * depth >= beta && Math.abs(beta) < MATE - 500) return e; // reverse futility
    }
    // null move: not in check, not in pawn endings
    if (nul && !pv && !inC && depth >= 3 && pos.ph > 2 && evaluate(pos) >= beta) {
      pos.nullMove();
      const s = -this.ab(depth - 3 - (depth > 6 ? 1 : 0), -beta, -beta + 1, ply + 1, false);
      pos.unNull();
      if (this.stop) return 0;
      if (s >= beta && Math.abs(s) < MATE - 500) return beta;
    }
    const ms = this.order(pos.gen(false), ttm, Math.min(ply, 127));
    let best = -INF, bm = 0, legal = 0, a0 = alpha;
    for (const m of ms) {
      if (!pos.make(m)) continue;
      legal++;
      const quiet = !pos.stack[pos.stack.length - 2] && !(mFlag(m) & F_EP) && !mPromo(m);
      let s;
      if (legal === 1) s = -this.ab(depth - 1, -beta, -alpha, ply + 1, true);
      else {
        let red = 0;
        if (depth >= 3 && legal > 3 && quiet && !inC && !pos.inCheck()) red = legal > 8 ? 2 : 1;
        s = -this.ab(depth - 1 - red, -alpha - 1, -alpha, ply + 1, true);
        if (s > alpha && red) s = -this.ab(depth - 1, -alpha - 1, -alpha, ply + 1, true);
        if (s > alpha && s < beta) s = -this.ab(depth - 1, -beta, -alpha, ply + 1, true);
      }
      pos.unmake();
      if (this.stop) return 0;
      if (s > best) {
        best = s; bm = m;
        if (s > alpha) {
          alpha = s;
          if (s >= beta) {
            if (quiet) { const k = Math.min(ply, 127) * 2; if (KILL[k] !== m) { KILL[k + 1] = KILL[k]; KILL[k] = m; } HIST[pos.b[mFrom(m)] * 128 + mTo(m)] += depth * depth; }
            break;
          }
        }
      }
    }
    if (!legal) return inC ? -MATE + ply : 0;
    let st = best; if (st > MATE - 500) st += ply; else if (st < -MATE + 500) st -= ply;
    ttKey[ti] = key; ttMove[ti] = bm; ttScore[ti] = st; ttDepth[ti] = depth; ttFlag[ti] = best >= beta ? 1 : best <= a0 ? 2 : 0;
    return best;
  }
  pv(n) { const out = [], pos = this.pos; let k = 0; while (k < n) { const ti = pos.hl & TTM; if (ttKey[ti] !== pos.hh) break; const m = ttMove[ti]; if (!m || !pos.legal().includes(m)) break; out.push(pos.san(m)); pos.make(m); k++; } while (k--) pos.unmake(); return out; }
}

// Full-strength search. o: {time, depth, nodes}. Returns {move (uci), san, score (cp, side to move), mate, depth, pv, nodes}
function think(fen, o = {}) {
  const pos = typeof fen === 'string' ? new Pos(fen) : fen;
  const legal = pos.legal();
  if (!legal.length) return { move: null, score: pos.inCheck() ? -MATE : 0, depth: 0, pv: [] };
  const S = new Search(pos, o);
  let best = legal[0], score = 0, depth = 0, prev = 0;
  const maxD = o.depth || 64;
  for (let d = 1; d <= maxD; d++) {
    let s;
    if (d >= 4) {
      let lo = prev - 40, hi = prev + 40;
      s = S.ab(d, lo, hi, 0, false);
      if (!S.stop && (s <= lo || s >= hi)) s = S.ab(d, -INF, INF, 0, false);
    } else s = S.ab(d, -INF, INF, 0, false);
    if (S.stop && d > 1) break;
    const ti = pos.hl & TTM;
    if (ttKey[ti] === pos.hh && legal.includes(ttMove[ti])) best = ttMove[ti];
    score = s; prev = s; depth = d;
    if (Math.abs(s) > MATE - 200 && d > 2) break;
    if (S.stop) break;
  }
  const san = pos.san(best);
  const pv = S.pv(12);
  return { move: pos.uci(best), san, score, mate: Math.abs(score) > MATE - 500 ? Math.sign(score) * Math.ceil((MATE - Math.abs(score)) / 2) : 0, depth, pv: pv.length ? pv : [san], nodes: S.nodes };
}

// Scores of every root move (side to move's view) at a fixed depth. Used for weaker bots and for game review.
function scoreAll(fen, depth, time) {
  const pos = typeof fen === 'string' ? new Pos(fen) : fen;
  const legal = pos.legal(), out = [];
  const S = new Search(pos, { time: time || 0 });
  for (const m of legal) {
    const san = pos.san(m, legal);
    pos.make(m);
    const s = depth <= 0 ? -S.qs(-INF, INF, 1) : -S.ab(depth - 1, -INF, INF, 1, true);
    pos.unmake();
    out.push({ m, uci: pos.uci(m), san, score: s });
    if (S.stop) break;
  }
  return out.sort((a, b) => b.score - a.score);
}

/* ---- bot levels ----
   Each level is a rough human rating. Weak bots look only a little ahead, judge moves with a lot of noise and
   now and then play a careless move; strong bots search properly within a time budget. */
const LEVELS = [
  { elo: 250, depth: 1, noise: 300, slip: 0.45 },
  { elo: 400, depth: 1, noise: 210, slip: 0.30 },
  { elo: 550, depth: 1.4, noise: 155, slip: 0.20 },
  { elo: 700, depth: 1.5, noise: 150, slip: 0.18 },
  { elo: 850, depth: 2, noise: 95, slip: 0.10 },
  { elo: 1000, depth: 2.1, noise: 105, slip: 0.11 },
  { elo: 1150, depth: 2.35, noise: 85, slip: 0.085 },
  { elo: 1300, depth: 2.75, noise: 55, slip: 0.055 },
  { elo: 1450, depth: 3.4, noise: 36, slip: 0.03 },
  { elo: 1600, depth: 4, noise: 22, slip: 0.015 },
  { elo: 1750, time: 500, depth: 5, noise: 14, slip: 0.008 },
  { elo: 1900, time: 800, depth: 6, noise: 8, slip: 0.004 },
  { elo: 2000, time: 1100, depth: 7, noise: 5, slip: 0 },
  { elo: 2100, time: 1600, depth: 9, noise: 0, slip: 0 },
  { elo: 2250, time: 2500, depth: 64, noise: 0, slip: 0 },
];
function gauss() { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function botMove(fen, elo) {
  const L = LEVELS.reduce((a, l) => Math.abs(l.elo - elo) < Math.abs(a.elo - elo) ? l : a, LEVELS[0]);
  const pos = new Pos(fen);
  // fractional depth: e.g. 1.6 searches 60% of moves at depth 2 and the rest at depth 1, so levels blend smoothly
  const depth = Math.floor(L.depth) + (Math.random() < L.depth % 1 ? 1 : 0);
  if (L.noise === 0) return think(pos, { time: L.time, depth: L.depth });
  let sc = L.time ? null : scoreAll(pos, depth);
  if (!sc) {
    // stronger bots: search normally, then sometimes pick a close second
    const r = think(pos, { time: L.time, depth });
    sc = scoreAll(pos, 2);
    const top = sc.find(x => x.uci === r.move); if (top) top.score += 60;
  }
  if (!sc.length) return { move: null };
  // a "slip": the bot overlooks something and picks from all moves that don't drop a lot... or sometimes any
  let pick;
  if (Math.random() < L.slip) {
    const pool = sc.filter(x => x.score > sc[0].score - (L.elo < 600 ? 2000 : L.elo < 1000 ? 450 : 250));
    pick = pool[Math.floor(Math.random() * pool.length)];
  } else {
    let bs = -Infinity;
    for (const x of sc) { const v = x.score + gauss() * L.noise; if (v > bs) { bs = v; pick = x; } }
  }
  // even weak bots take a mate in one when they see it
  if (sc[0].score > MATE - 10 && L.elo >= 400) pick = sc[0];
  return { move: pick.uci, san: pick.san, score: pick.score, depth: L.depth };
}

const API = { Pos, think, scoreAll, botMove, evaluate, LEVELS, START, MATE, sqName, sqOf, mFrom, mTo, mPromo, mFlag, F_EP, F_CASTLE, P, N, B, R, Q, K, WHITE, BLACK, SYM, VAL };

// worker mode: answer {id, fn, args}
if (typeof document === 'undefined' && typeof postMessage === 'function' && typeof importScripts === 'function') {
  onmessage = e => {
    const { id, fn, args } = e.data;
    let res, err;
    try { res = API[fn](...args); if (fn === 'scoreAll') res = res.map(({ uci, san, score }) => ({ uci, san, score })); } catch (x) { err = String(x && x.message || x); }
    postMessage({ id, res, err });
  };
}
G.Chess = API;
if (typeof module !== 'undefined') module.exports = API;
})(typeof self !== 'undefined' ? self : globalThis);
