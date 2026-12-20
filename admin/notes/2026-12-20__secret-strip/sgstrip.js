/* sgstrip.js: a prototype (beta) of image codes for copy and paste, not for cameras.
   Four styles share one byte layer (length, CRC32, Reed-Solomon) and one decoder:
     ribbon  - coloured cells in a framed strip, survives JPEG recompression and resizing
     noise   - one pixel, three bytes; looks like static; needs a lossless (PNG) copy
     skyline - mirrored bars, 3 bits a bar; for short things like a key fingerprint
     tower   - the skyline drawn as 3D blocks; decoded from the front faces
     art     - data hidden in the low bits of a branded picture; lossless only
   Pixel buffers are {w, h, data: RGBA Uint8ClampedArray}. No DOM needed; the page adds a logo. */
(function (root) {
'use strict';

// ---------- GF(256) and Reed-Solomon ----------
var EXP = new Uint8Array(512), LOG = new Uint8Array(256);
(function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
function gmul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
function gdiv(a, b) { if (!b) throw new Error('div0'); return a ? EXP[(LOG[a] + 255 - LOG[b]) % 255] : 0; }
function gpow(a, n) { return a ? EXP[(LOG[a] * n) % 255] : 0; }
var genCache = {};
function generator(nsym) {
  if (genCache[nsym]) return genCache[nsym];
  var g = [1];
  for (var i = 0; i < nsym; i++) { var ng = new Array(g.length + 1).fill(0); for (var j = 0; j < g.length; j++) { ng[j] ^= g[j]; ng[j + 1] ^= gmul(g[j], EXP[i]); } g = ng; }
  return (genCache[nsym] = g);
}
function rsEncode(msg, nsym) {          // msg: array of bytes; returns msg + parity
  var g = generator(nsym), out = new Uint8Array(msg.length + nsym); out.set(msg);
  for (var i = 0; i < msg.length; i++) { var c = out[i]; if (c) for (var j = 1; j < g.length; j++) out[i + j] ^= gmul(g[j], c); }
  out.set(msg); return out;
}
function polyEval(p, x) { var y = p[0]; for (var i = 1; i < p.length; i++) y = gmul(y, x) ^ p[i]; return y; }
function rsDecode(cw, nsym) {           // returns corrected message bytes, or null
  var n = cw.length, synd = new Array(nsym), bad = false;
  for (var i = 0; i < nsym; i++) { synd[i] = polyEval(cw, EXP[i]); if (synd[i]) bad = true; }
  if (!bad) return cw.slice(0, n - nsym);
  // Berlekamp-Massey (error locator, lowest degree first)
  var C = [1], B = [1], L = 0, m = 1, b = 1;
  for (var r = 0; r < nsym; r++) {
    var d = synd[r]; for (i = 1; i <= L; i++) d ^= gmul(C[i] || 0, synd[r - i]);
    if (d === 0) { m++; continue; }
    var T = C.slice(), coef = gdiv(d, b);
    for (i = 0; i < B.length; i++) { while (C.length <= i + m) C.push(0); C[i + m] ^= gmul(coef, B[i]); }
    if (2 * L <= r) { L = r + 1 - L; B = T; b = d; m = 1; } else m++;
  }
  // Chien search: error at position p (from the start) if C(X^-1)=0 with X = alpha^(n-1-p)
  var pos = [];
  for (var p = 0; p < n; p++) {
    var xinv = EXP[(255 - ((n - 1 - p) % 255)) % 255], s = 0;
    for (i = 0; i < C.length; i++) s ^= gmul(C[i], gpow(xinv, i));
    if (s === 0) pos.push(p);
  }
  if (pos.length !== L || L * 2 > nsym) return null;
  // Forney
  var omega = new Array(nsym).fill(0);
  for (i = 0; i < nsym; i++) for (var j = 0; j <= i && j < C.length; j++) omega[i] ^= gmul(C[j], synd[i - j]);
  var out = cw.slice();
  for (var k = 0; k < pos.length; k++) {
    var X = EXP[(n - 1 - pos[k]) % 255], Xi = gdiv(1, X), num = 0, den = 0;
    for (i = 0; i < nsym; i++) num ^= gmul(omega[i], gpow(Xi, i));
    for (i = 1; i < C.length; i += 2) den ^= gmul(C[i], gpow(Xi, i - 1));
    if (!den) return null;
    out[pos[k]] ^= gmul(X, gdiv(num, den));
  }
  for (i = 0; i < nsym; i++) if (polyEval(out, EXP[i])) return null;
  return out.slice(0, n - nsym);
}

// ---------- byte layer ----------
var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(a) { var c = 0xffffffff; for (var i = 0; i < a.length; i++) c = CRC[(c ^ a[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function u32(v) { return [v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255]; }
function rd32(a, o) { return ((a[o] << 24) | (a[o + 1] << 16) | (a[o + 2] << 8) | a[o + 3]) >>> 0; }
function prng(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s & 255; }; }
var NSYM = [16, 32, 64, 96];            // parity bytes per 255-byte block: ~6%, 12%, 25%, 38%
function layout(total, ecc) {           // total coded bytes available -> blocks
  var k = Math.max(1, Math.ceil(total / 255)), n = Math.floor(total / k), nsym = NSYM[ecc];
  if (n <= nsym + 8) return null;
  return { k: k, n: n, nsym: nsym, data: k * (n - nsym) };
}
function frameBytes(payload, total, ecc) {   // payload -> exactly `total` interleaved coded bytes
  var L = layout(total, ecc); if (!L) throw new Error('too small');
  var need = payload.length + 8; if (need > L.data) throw new Error('payload ' + payload.length + ' B > capacity ' + (L.data - 8) + ' B');
  var crc = crc32(payload), raw = new Uint8Array(L.data); raw.set(u32(payload.length)); raw.set(u32(crc), 4); raw.set(payload, 8);
  var r = prng(crc); for (var i = need; i < L.data; i++) raw[i] = r();      // random padding, so the image stays uniform
  var out = new Uint8Array(total), r2 = prng(crc ^ 0x5a5a); for (i = 0; i < total; i++) out[i] = r2();
  var dpb = L.n - L.nsym;
  for (var b = 0; b < L.k; b++) { var cw = rsEncode(raw.subarray(b * dpb, (b + 1) * dpb), L.nsym); for (var j = 0; j < L.n; j++) out[j * L.k + b] = cw[j]; }
  return out;
}
function unframeBytes(coded, ecc) {     // -> {payload, fixed} or null
  var L = layout(coded.length, ecc); if (!L) return null;
  var dpb = L.n - L.nsym, raw = new Uint8Array(L.data), fixed = 0;
  for (var b = 0; b < L.k; b++) {
    var cw = new Array(L.n); for (var j = 0; j < L.n; j++) cw[j] = coded[j * L.k + b];
    var m = rsDecode(cw, L.nsym); if (!m) return null;
    for (j = 0; j < dpb; j++) { if (m[j] !== cw[j]) fixed++; raw[b * dpb + j] = m[j]; }
  }
  var len = rd32(raw, 0), crc = rd32(raw, 4); if (len > L.data - 8) return null;
  var p = raw.slice(8, 8 + len); if (crc32(p) !== crc) return null;
  return { payload: p, fixed: fixed };
}

// ---------- pixels ----------
function img(w, h, rgb) { var d = new Uint8ClampedArray(w * h * 4); for (var i = 0; i < w * h; i++) { d[i * 4] = rgb[0]; d[i * 4 + 1] = rgb[1]; d[i * 4 + 2] = rgb[2]; d[i * 4 + 3] = 255; } return { w: w, h: h, data: d }; }
function rect(im, x, y, w, h, c) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
  for (var j = Math.max(0, y); j < Math.min(im.h, y + h); j++) for (var i = Math.max(0, x); i < Math.min(im.w, x + w); i++) { var o = (j * im.w + i) * 4; im.data[o] = c[0]; im.data[o + 1] = c[1]; im.data[o + 2] = c[2]; im.data[o + 3] = 255; } }
function px(im, x, y) { x = Math.min(im.w - 1, Math.max(0, x | 0)); y = Math.min(im.h - 1, Math.max(0, y | 0)); var o = (y * im.w + x) * 4; return [im.data[o], im.data[o + 1], im.data[o + 2]]; }
function lum(c) { return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]; }
function hex(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function avg(im, cx, cy, r) { var s = [0, 0, 0], n = 0; for (var y = Math.round(cy - r); y <= Math.round(cy + r); y++) for (var x = Math.round(cx - r); x <= Math.round(cx + r); x++) { var c = px(im, x, y); s[0] += c[0]; s[1] += c[1]; s[2] += c[2]; n++; } return [s[0] / n, s[1] / n, s[2] / n]; }
function d2(a, b) { var r = (a[0] + b[0]) / 2, dr = a[0] - b[0], dg = a[1] - b[1], db = a[2] - b[2]; return (2 + r / 256) * dr * dr + 4 * dg * dg + (2 + (255 - r) / 256) * db * db; }

var BRAND = { ink: '#0b1f33', paper: '#f6f2e9', accent: '#14b8a6',
  palettes: { 1: ['#0b1f33', '#f6f2e9'], 2: ['#0b1f33', '#14b8a6', '#f59e0b', '#f6f2e9'],
              3: ['#0b1f33', '#14b8a6', '#f59e0b', '#f6f2e9', '#e11d48', '#2563eb', '#7c3aed', '#84cc16'] } };

// ---------- bits <-> symbols ----------
function toSyms(bytes, b) { var out = [], acc = 0, n = 0; for (var i = 0; i < bytes.length; i++) { acc = (acc << 8) | bytes[i]; n += 8; while (n >= b) { n -= b; out.push((acc >> n) & ((1 << b) - 1)); } acc &= (1 << n) - 1; } if (n) out.push((acc << (b - n)) & ((1 << b) - 1)); return out; }
function fromSyms(syms, b, nbytes) { var out = new Uint8Array(nbytes), acc = 0, n = 0, k = 0; for (var i = 0; i < syms.length && k < nbytes; i++) { acc = (acc << b) | syms[i]; n += b; while (n >= 8 && k < nbytes) { n -= 8; out[k++] = (acc >> n) & 255; } acc &= (1 << n) - 1; } return out; }

// ---------- ribbon and noise: a framed grid ----------
// cells: row 0 and col 0 are clocks (dark on even), last row and col solid dark. Logo square at cols 1..R-2,
// a blank column, then data. The first 24 data cells hold the mode byte three times (dark/light),
// then 2^b calibration cells (palette order), then the coded bytes.
function gridCells(R, C) { var cells = []; for (var r = 1; r < R - 1; r++) for (var c = R; c < C - 1; c++) cells.push([r, c]); return cells; }
function encodeGrid(payload, o) {
  o = o || {}; var b = o.bits || 2, cell = o.cell || (b === 24 ? 1 : 5), ecc = o.ecc == null ? (b === 24 ? 0 : 2) : o.ecc, aspect = o.aspect || 4;
  var pal = b === 24 ? null : (o.palette || BRAND.palettes[b]).map(hex), ink = hex(o.ink || BRAND.ink), paper = hex(o.paper || BRAND.paper);
  var calib = b === 24 ? 0 : (1 << b), bitsPerCell = b;
  for (var R = 9; R < 4000; R += 2) {   // grow until it fits; R and C odd
    var C = Math.round(R * aspect) | 1, cells = (R - 2) * (C - R - 1), total = Math.floor((cells - 24 - calib) * bitsPerCell / 8), L = layout(total, ecc);
    if (L && L.data - 8 >= payload.length) break;
  }
  var q = o.quiet == null ? Math.max(2, Math.round(12 / cell)) : o.quiet;
  var im = img((C + 2 * q) * cell, (R + 2 * q) * cell, paper), X = function (c) { return (c + q) * cell; }, Y = function (r) { return (r + q) * cell; };
  for (var c = 0; c < C; c++) { if (c % 2 === 0) rect(im, X(c), Y(0), cell, cell, ink); rect(im, X(c), Y(R - 1), cell, cell, ink); }
  for (var r = 0; r < R; r++) { if (r % 2 === 0) rect(im, X(0), Y(r), cell, cell, ink); rect(im, X(C - 1), Y(r), cell, cell, ink); }
  var list = gridCells(R, C), mode = (b === 24 ? 3 : b - 1) | (ecc << 2) | (1 << 4), coded = frameBytes(payload, total, ecc), k = 0;
  for (var t = 0; t < 3; t++) for (var i = 0; i < 8; i++) { var cl = list[k++]; rect(im, X(cl[1]), Y(cl[0]), cell, cell, (mode >> (7 - i)) & 1 ? ink : paper); }
  if (b === 24) {
    var syms = coded; for (i = 0; i < syms.length; i += 3) { cl = list[k++]; rect(im, X(cl[1]), Y(cl[0]), cell, cell, [syms[i], syms[i + 1] || 0, syms[i + 2] || 0]); }
  } else {
    for (i = 0; i < calib; i++) { cl = list[k++]; rect(im, X(cl[1]), Y(cl[0]), cell, cell, pal[i]); }
    var ss = toSyms(coded, b); for (i = 0; i < ss.length; i++) { cl = list[k++]; rect(im, X(cl[1]), Y(cl[0]), cell, cell, pal[ss[i]]); }
  }
  var rr = prng(crc32(payload) ^ 77);
  while (k < list.length) { cl = list[k++]; rect(im, X(cl[1]), Y(cl[0]), cell, cell, b === 24 ? [rr(), rr(), rr()] : pal[rr() % (1 << b)]); }
  return { image: im, logo: { x: X(1), y: Y(1), w: (R - 2) * cell, h: (R - 2) * cell }, R: R, C: C, cell: cell, bits: b, ecc: ecc, capacity: layout(total, ecc).data - 8 };
}
function decodeGrid(im, o) {
  var Ls = []; for (var i = 0; i < im.w * im.h; i += Math.max(1, (im.w * im.h / 20000) | 0)) Ls.push(lum([im.data[i * 4], im.data[i * 4 + 1], im.data[i * 4 + 2]]));
  var lo = Math.min.apply(null, Ls), hi = Math.max.apply(null, Ls), th = (lo + hi) / 2, dark = function (x, y) { return lum(px(im, x, y)) < th; };
  // the frame: the bottom row and the right column are solid bands; the top row and left column are clocks
  var x, y, d, was;
  function hrun(y) { var best = [0, 0, -1], s = -1; for (var x = 0; x <= im.w; x++) { var k = x < im.w && dark(x, y); if (k && s < 0) s = x; if (!k && s >= 0) { if (x - s > best[2] - best[1] + 1 || best[2] < 0) best = [0, s, x - 1]; s = -1; } } return best[2] < 0 ? null : [best[1], best[2]]; }
  function vrun(x) { var best = null, s = -1; for (var y = 0; y <= im.h; y++) { var k = y < im.h && dark(x, y); if (k && s < 0) s = y; if (!k && s >= 0) { if (!best || y - 1 - s > best[1] - best[0]) best = [s, y - 1]; s = -1; } } return best; }
  var yb1 = -1, yb0 = -1, r0;
  for (y = im.h - 1; y >= 0; y--) { r0 = hrun(y); var long = r0 && r0[1] - r0[0] > im.w * 0.3; if (long && yb1 < 0) yb1 = y; if (!long && yb1 >= 0) { yb0 = y + 1; break; } }
  if (yb1 < 0 || yb0 < 0) return null;
  var ym = (yb0 + yb1) >> 1, hr = hrun(ym), left = hr[0], right = hr[1], bottom = yb1, ch = yb1 - yb0 + 1;
  var xr1 = -1, xr0 = -1;
  for (x = right; x >= left; x--) { var vr = vrun(x), tall = vr && vr[1] - vr[0] > (bottom - 0) * 0.15 && vr[1] >= ym; if (tall && xr1 < 0) xr1 = x; if (!tall && xr1 >= 0) { xr0 = x + 1; break; } }
  if (xr1 < 0 || xr0 < 0) return null;
  var xm = (xr0 + xr1) >> 1, top = vrun(xm)[0], cw = xr1 - xr0 + 1; right = xr1;
  var runs = 0; was = false; for (x = left; x <= right; x++) { d = dark(x, top + ch / 2); if (d && !was) runs++; was = d; }
  var rrun = 0; was = false; for (y = top; y <= bottom; y++) { d = dark(left + cw / 2, y); if (d && !was) rrun++; was = d; }
  if (o && o.debug) o.debug({ left: left, right: right, top: top, bottom: bottom, ch: ch, cw: cw, runs: runs, rrun: rrun });
  var C = runs * 2 - 1, R = rrun * 2 - 1; if (C < 9 || R < 9) return null;
  var W = (right - left + 1) / C, H = (bottom - top + 1) / R, rad = Math.max(0, Math.min(W, H) * 0.22);
  var list = gridCells(R, C), k = 0, at = function (cl) { return avg(im, left + (cl[1] + 0.5) * W - 0.5, top + (cl[0] + 0.5) * H - 0.5, rad); };
  var votes = new Array(8).fill(0); for (var t = 0; t < 3; t++) for (i = 0; i < 8; i++) if (lum(at(list[k++])) < th) votes[i]++;
  var mode = 0; for (i = 0; i < 8; i++) mode = (mode << 1) | (votes[i] >= 2 ? 1 : 0);
  if ((mode >> 4) !== 1) return null;
  var b = [1, 2, 3, 24][mode & 3], ecc = (mode >> 2) & 3, calib = b === 24 ? 0 : 1 << b, cells = (R - 2) * (C - R - 1);
  var total = Math.floor((cells - 24 - calib) * b / 8), coded;
  if (b === 24) {
    coded = new Uint8Array(total);
    for (i = 0; i < total; i += 3) { var c = px(im, left + (list[k][1] + 0.5) * W, top + (list[k][0] + 0.5) * H); k++; coded[i] = c[0]; if (i + 1 < total) coded[i + 1] = c[1]; if (i + 2 < total) coded[i + 2] = c[2]; }
  } else {
    var pal = []; for (i = 0; i < calib; i++) pal.push(at(list[k++]));
    var nsy = Math.ceil(total * 8 / b), syms = new Array(nsy);
    for (i = 0; i < nsy; i++) { var v = at(list[k++]), bi = 0, bd = 1e12; for (var p = 0; p < calib; p++) { var dd = d2(v, pal[p]); if (dd < bd) { bd = dd; bi = p; } } syms[i] = bi; }
    coded = fromSyms(syms, b, total);
  }
  var res = unframeBytes(coded, ecc); if (!res) return null;
  res.style = b === 24 ? 'noise' : 'ribbon'; res.grid = { R: R, C: C, bits: b, ecc: ecc, cellW: +W.toFixed(2) }; return res;
}

// ---------- skyline and tower: mirrored bars, 3 bits a bar ----------
// bars: a guard bar of full height at each end, then symbols 0..7 as heights 1..8 units, mirrored about the midline.
function encodeSkyline(payload, o) {
  o = o || {}; var ecc = o.ecc == null ? 1 : o.ecc, bw = o.bar || 6, gap = o.gap || (o.tower ? 4 : 3), unit = o.unit || 8, tower = !!o.tower;
  var L, total; for (total = 24; ; total++) { L = layout(total, ecc); if (L && L.data - 8 >= payload.length) break; }
  var syms = toSyms(frameBytes(payload, total, ecc), 3), bars = [8].concat(syms.map(function (s) { return s + 1; }), [8]);
  var depth = tower ? Math.round(bw * 1.6) : 0, pad = 14, W = pad * 2 + bars.length * (bw + gap) + depth, half = 8 * unit, H = pad * 2 + half * 2 + depth;
  var im = img(W, H, hex(o.paper || BRAND.paper)), ink = hex(o.ink || BRAND.ink), acc = hex(o.accent || BRAND.accent);
  var mid = pad + depth + half;
  if (tower) {                           // sides and tops first, in two shades, then every front face on top
    var side = hex(o.side || '#99f6e4'), topc = hex(o.top || '#e6fffb');
    for (var i = bars.length - 1; i >= 0; i--) { var x0 = pad + i * (bw + gap), h = bars[i] * unit;
      for (var d = 1; d <= depth; d++) { rect(im, x0 + bw - 1 + d, mid - h - d, 1, 2 * h, side); rect(im, x0 + d, mid - h - d, bw, 1, topc); } }
  }
  for (i = 0; i < bars.length; i++) { x0 = pad + i * (bw + gap); h = bars[i] * unit; rect(im, x0, mid - h, bw, 2 * h, i === 0 || i === bars.length - 1 ? acc : ink); }
  return { image: im, bars: bars.length, bytes: total, capacity: L.data - 8 };
}
function decodeSkyline(im) {
  var ink = hex(BRAND.ink), acc = hex(BRAND.accent), isBar = function (x, y) { var c = px(im, x, y); return d2(c, ink) < 9000 || d2(c, acc) < 9000; };
  var isAcc = function (x, y) { return d2(px(im, x, y), acc) < 9000; };
  // the midline: the row with the most bar pixels
  var best = -1, by = 0; for (var y = 0; y < im.h; y++) { var n = 0; for (var x = 0; x < im.w; x++) if (isBar(x, y)) n++; if (n > best) { best = n; by = y; } }
  // front faces: runs of bar pixels on the midline
  var runs = [], start = -1; for (x = 0; x <= im.w; x++) { var b = x < im.w && isBar(x, by); if (b && start < 0) start = x; if (!b && start >= 0) { runs.push([start, x - 1]); start = -1; } }
  if (runs.length < 10 || !isAcc((runs[0][0] + runs[0][1]) >> 1, by)) return null;
  var hs = runs.map(function (r) { var cx = (r[0] + r[1]) >> 1, a = by, z = by; while (a > 0 && isBar(cx, a - 1)) a--; while (z < im.h - 1 && isBar(cx, z + 1)) z++; return z - a + 1; });
  var unit = (hs[0] + hs[hs.length - 1]) / 32, syms = [];
  for (var i = 1; i < hs.length - 1; i++) syms.push(Math.max(0, Math.min(7, Math.round(hs[i] / (2 * unit)) - 1)));
  var total = Math.floor(syms.length * 3 / 8);
  for (var t = total; t >= total - 1; t--) for (var e = 0; e < 4; e++) { var r = unframeBytes(fromSyms(syms, 3, t), e); if (r) { r.style = 'skyline'; r.bars = hs.length; return r; } }
  return null;
}

// ---------- art: low-bit stego in a branded picture ----------
var ART_MAGIC = [0x53, 0x47, 0x41, 0x31]; // "SGA1"
function encodeArt(payload, o) {
  o = o || {}; var W = o.w || 1200, H = o.h || 360, bits = o.bits || 2, im = o.base || paintArt(W, H, o);
  var data = [].concat(ART_MAGIC, [bits], u32(payload.length), u32(crc32(payload)), Array.from(payload));
  var cap = Math.floor(W * H * 3 * bits / 8) - 13; if (payload.length > cap) throw new Error('payload > ' + cap + ' B');
  var k = 0, d = im.data, put = function (v, nb) { var o2 = Math.floor(k / 3) * 4 + (k % 3), m = (1 << nb) - 1; d[o2] = (d[o2] & ~m) | v; k++; };
  // the header always uses 2 bits, so the reader can find it before it knows the depth
  var hdr = toSyms(data.slice(0, 13), 2); for (var i = 0; i < hdr.length; i++) put(hdr[i], 2);
  var body = toSyms(data.slice(13), bits);
  for (i = 0; i < body.length; i++) put(body[i], bits);
  return { image: im, capacity: cap };
}
function decodeArt(im) {
  var d = im.data, k = 0, get = function (bits) { var o2 = Math.floor(k / 3) * 4 + (k % 3); k++; return d[o2] & ((1 << bits) - 1); };
  var hs = []; for (var i = 0; i < 52; i++) hs.push(get(2)); var hdr = fromSyms(hs, 2, 13);
  for (i = 0; i < 4; i++) if (hdr[i] !== ART_MAGIC[i]) return null;
  var bits = hdr[4], len = rd32(hdr, 5), crc = rd32(hdr, 9); if (bits < 1 || bits > 4 || len > im.w * im.h) return null;
  var n = Math.ceil(len * 8 / bits), s = new Array(n); for (i = 0; i < n; i++) s[i] = get(bits);
  var p = fromSyms(s, bits, len); if (crc32(p) !== crc) return null;
  return { payload: p, fixed: 0, style: 'art' };
}
function paintArt(W, H, o) {          // waves in the brand colours; the page may draw a logo over a corner it does not use
  var im = img(W, H, [0, 0, 0]), a = hex((o && o.accent) || BRAND.accent), b = hex('#f59e0b'), ink = hex(BRAND.ink), d = im.data;
  for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
    var u = x / W, v = y / H, w1 = 0.5 + 0.5 * Math.sin(u * 9 + Math.sin(v * 5) * 2), w2 = 0.5 + 0.5 * Math.sin(v * 7 - u * 4 + Math.cos(u * 6)), t = Math.pow(w1 * w2, 0.7), o2 = (y * W + x) * 4;
    for (var c = 0; c < 3; c++) d[o2 + c] = ink[c] * (1 - t) + (a[c] * (1 - u) + b[c] * u) * t;
  }
  return im;
}

// ---------- one decoder for all ----------
function decode(im) { return decodeArt(im) || decodeGrid(im) || decodeSkyline(im); }

root.SGStrip = { rsEncode: rsEncode, rsDecode: rsDecode, crc32: crc32, encodeGrid: encodeGrid, decodeGrid: decodeGrid,
  encodeSkyline: encodeSkyline, decodeSkyline: decodeSkyline, encodeArt: encodeArt, decodeArt: decodeArt, paintArt: paintArt,
  decode: decode, BRAND: BRAND, rect: rect, hex: hex };
}(typeof module !== 'undefined' && module.exports ? (module.exports = {}, module.exports) : window));
