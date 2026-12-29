// card.js: reads and makes cards that carry a text in the lowest bit of one colour, and print how to read it.
// Copyright 2026 Dinis Cruz. Apache 2.0. No packages, for browsers and for Node 20 or later. An experiment, with no security review.
const TE = new TextEncoder(), TD = new TextDecoder('utf-8', { fatal: true }), pipe = async (b, s) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer())
const T = new Uint32Array(256).map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n }), crc = b => { let c = -1; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0 }
const cat = a => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let p = 0; for (const x of a) { o.set(x, p); p += x.length } return o }
export const LINES = c => ['Start at the top left.', 'Read rows left to right, top to bottom.', `Take the lowest bit of each ${['red', 'green', 'blue'][c]} value.`, '8 bits per byte, most significant bit first.', 'Read UTF-8 until a zero byte.']
// The values as they are in the file. A canvas may correct the colours, and then the lowest bits are gone.
export async function pixels (b) {
  if (b[0] !== 0x89 || b[1] !== 80 || b[2] !== 78 || b[3] !== 71) throw Error('That is not a PNG. A card like this only works as a PNG, sent as a file.')
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength), w = v.getUint32(16), h = v.getUint32(20), n = { 2: 3, 6: 4 }[b[25]], parts = []; if (b[24] !== 8 || !n || b[28]) throw Error('This page reads PNGs with 8 bits for each colour.'); if (!w || !h || w * h > 4e7) throw Error('This picture is too large for this page.')
  for (let p = 8; p + 12 <= b.length;) { const l = v.getUint32(p), t = String.fromCharCode(...b.subarray(p + 4, p + 8)); if (t === 'IDAT') parts.push(b.subarray(p + 8, p + 8 + l)); p += 12 + l; if (t === 'IEND') break }
  const r = await pipe(cat(parts), new DecompressionStream('deflate')), s = w * n, o = new Uint8Array(s * h); if (r.length < (s + 1) * h) throw Error('This PNG is not complete.')
  for (let y = 0; y < h; y++) { const f = r[y * (s + 1)], q = y * (s + 1) + 1, z = y * s; for (let i = 0; i < s; i++) { const a = i >= n ? o[z + i - n] : 0, u = y ? o[z + i - s] : 0, c = i >= n && y ? o[z + i - s - n] : 0; let d = 0; if (f === 1) d = a; else if (f === 2) d = u; else if (f === 3) d = (a + u) >> 1; else if (f === 4) { const e = a + u - c, A = Math.abs(e - a), U = Math.abs(e - u), C = Math.abs(e - c); d = A <= U && A <= C ? a : U <= C ? u : c } o[z + i] = r[q + i] + d } }
  return { w, h, n, d: o, at: (x, y, c) => o[(y * w + x) * n + c] }
}
export function bytes (bit, most) { const o = []; for (let i = 0; i < most; i++) { let x = 0; for (let k = 0; k < 8; k++) { const t = bit(i * 8 + k); if (t === undefined) return null; x = x << 1 | t } if (!x) return new Uint8Array(o); o.push(x) } return null }
export const text = b => { if (!b?.length) return null; try { const s = TD.decode(b); return /[\u0000-\u0008\u000e-\u001f]/.test(s) ? null : s } catch { return null } }
export const read = (p, c) => text(bytes(i => i < p.w * p.h ? p.d[i * p.n + c] & 1 : undefined, p.w * p.h >> 3))     // the five lines on the card
// what the three cards of ChatGPT ask for in their second and third layer
export const block = (p, x, y, w, step, bit) => text(bytes(i => { const r = Math.floor(i / w), q = x + step * (i % w); return y + r < p.h && q >= 0 && q < p.w ? bit(q, y + r) : undefined }, 1e5))
export async function png (w, h, rgb) {
  const raw = new Uint8Array((w * 3 + 1) * h); for (let y = 0; y < h; y++) raw.set(rgb.subarray(y * w * 3, (y + 1) * w * 3), y * (w * 3 + 1) + 1)
  const part = (t, d) => { const o = new Uint8Array(12 + d.length), v = new DataView(o.buffer); v.setUint32(0, d.length); o.set(TE.encode(t), 4); o.set(d, 8); v.setUint32(8 + d.length, crc(o.subarray(4, 8 + d.length))); return o }, i = new Uint8Array(13), v = new DataView(i.buffer); v.setUint32(0, w); v.setUint32(4, h); i[8] = 8; i[9] = 2
  return cat([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), part('IHDR', i), part('IDAT', await pipe(raw, new CompressionStream('deflate'))), part('IEND', new Uint8Array(0))])
}
export function write (rgb, message, c) { const b = TE.encode(message); if (!b.length || b.includes(0)) throw Error('Write a message first.'); if ((b.length + 1) * 24 > rgb.length) throw Error('The message is too long for this picture.'); const o = rgb.slice(); for (let i = 0; i < (b.length + 1) * 8; i++) { const t = (b[i >> 3] ?? 0) >> (7 - i % 8) & 1, k = i * 3 + c; o[k] = o[k] & 254 | t } return o }
