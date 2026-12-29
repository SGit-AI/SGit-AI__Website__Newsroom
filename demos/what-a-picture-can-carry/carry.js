/* carry.mjs: puts short texts in the different places of a picture, and reads them back.
   Works in a browser and in Node, with no packages and no network. Code: Apache 2.0.
   Pixels are { width, height, data } with four bytes for each pixel, as a canvas gives them. */
const enc = new TextEncoder(), dec = new TextDecoder()
const latin = b => Array.from(b, c => String.fromCharCode(c)).join('')
const bytes = s => enc.encode(s)
const cat = (...l) => { const o = new Uint8Array(l.reduce((n, x) => n + x.length, 0)); let p = 0; for (const x of l) { o.set(x, p); p += x.length } return o }
const be = (n, k = 4) => Uint8Array.from({ length: k }, (_, i) => (n / 2 ** (8 * (k - 1 - i))) & 255)
const le = n => be(n).reverse()
const u32 = (b, p) => ((b[p] << 24) | (b[p + 1] << 16) | (b[p + 2] << 8) | b[p + 3]) >>> 0
const l32 = (b, p) => ((b[p + 3] << 24) | (b[p + 2] << 16) | (b[p + 1] << 8) | b[p]) >>> 0
const T = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n })
export const crc32 = b => { let c = ~0; for (const x of b) c = T[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0 }
const same = (b, p, s) => { for (let i = 0; i < s.length; i++) if (b[p + i] !== s.charCodeAt(i)) return false; return true }

export const kind = b => b[0] === 137 && same(b, 1, 'PNG') ? 'png' : b[0] === 255 && b[1] === 216 ? 'jpeg' : same(b, 0, 'RIFF') && same(b, 8, 'WEBP') ? 'webp' : same(b, 0, 'GIF8') ? 'gif' : 'other'

/* ---- Exif and XMP: small ones, with one description each ---- */
function exif (text) {                                     // TIFF, big-endian, one entry: ImageDescription (270)
  const t = cat(bytes(text), [0]), n = Math.max(t.length, 5), pad = new Uint8Array(n - t.length)
  return cat(bytes('MM'), be(42, 2), be(8), be(1, 2), be(270, 2), be(2, 2), be(n), be(26), be(0), t, pad)
}
function unexif (b) {
  const m = latin(b.slice(0, 2)) === 'MM', n16 = p => m ? b[p] << 8 | b[p + 1] : b[p + 1] << 8 | b[p], n32 = p => m ? u32(b, p) : l32(b, p)
  if (n16(2) !== 42) return null
  const at = n32(4), n = n16(at)
  for (let i = 0; i < n; i++) { const p = at + 2 + 12 * i; if (n16(p) === 270) { const len = n32(p + 4), o = len > 4 ? n32(p + 8) : p + 8; return dec.decode(b.slice(o, o + len)).replace(/\0+$/, '') } }
  return null
}
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'), unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const xmp = t => bytes('<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:description><rdf:Alt><rdf:li xml:lang="x-default">' + esc(t) + '</rdf:li></rdf:Alt></dc:description></rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="r"?>')
const unxmp = s => { const m = /<dc:description>[\s\S]*?<rdf:li[^>]*>([\s\S]*?)<\/rdf:li>/.exec(s); return m ? unesc(m[1]) : null }

/* ---- the parts of a file ---- */
export function parts (b) {                                // [{ name, at, size, data }], and what comes after the end
  const out = [], k = kind(b); let p, end = b.length
  if (k === 'png') {
    for (p = 8; p + 12 <= b.length;) { const n = u32(b, p), name = latin(b.slice(p + 4, p + 8)); out.push({ name, at: p, size: n + 12, data: b.subarray(p + 8, p + 8 + n) }); p += n + 12; if (name === 'IEND') break }
    end = p
  } else if (k === 'jpeg') {
    for (p = 2; p + 2 <= b.length;) {
      if (b[p] !== 255) { p++; continue }
      const m = b[p + 1]; if (m === 255) { p++; continue }
      if (m === 217) { p += 2; break }
      if (m === 0 || (m >= 208 && m <= 215)) { p += 2; continue }
      const n = b[p + 2] << 8 | b[p + 3], name = m === 254 ? 'COM' : m >= 224 && m <= 239 ? 'APP' + (m - 224) : m === 218 ? 'scan' : 'coding'
      if (m === 218) { let q = p + 2 + n; while (q + 1 < b.length && !(b[q] === 255 && b[q + 1] !== 0 && !(b[q + 1] >= 208 && b[q + 1] <= 215))) q++; out.push({ name, at: p, size: q - p, data: b.subarray(p + 2 + n, q) }); p = q; continue }
      out.push({ name, at: p, size: n + 2, data: b.subarray(p + 4, p + 2 + n) }); p += n + 2
    }
    end = p
  } else if (k === 'webp') {
    end = Math.min(b.length, l32(b, 4) + 8)
    for (p = 12; p + 8 <= end;) { const n = l32(b, p + 4); out.push({ name: latin(b.slice(p, p + 4)), at: p, size: n + 8 + (n & 1), data: b.subarray(p + 8, p + 8 + n) }); p += n + 8 + (n & 1) }
  } else if (k === 'gif') {
    p = 13 + (b[10] & 128 ? 3 * 2 ** ((b[10] & 7) + 1) : 0)
    const blocks = q => { const l = []; while (b[q]) { l.push(b.subarray(q + 1, q + 1 + b[q])); q += b[q] + 1 } return [cat(...l), q + 1] }
    while (p < b.length && b[p] !== 59) {
      const at = p
      if (b[p] === 33) { const [d, q] = blocks(p + 2); out.push({ name: b[p + 1] === 254 ? 'comment' : b[p + 1] === 255 ? 'application' : 'extension', at, size: q - at, data: d }); p = q } else if (b[p] === 44) { const [d, q] = blocks(p + 11 + (b[p + 9] & 128 ? 3 * 2 ** ((b[p + 9] & 7) + 1) : 0)); out.push({ name: 'frame', at, size: q - at, data: d }); p = q } else break
    }
    end = Math.min(b.length, p + 1)
  }
  if (end < b.length) out.push({ name: 'after the end', at: end, size: b.length - end, data: b.subarray(end) })
  return out
}

/* ---- the places in the file ---- */
export const FILE = {
  png: ['text', 'exif', 'xmp', 'own', 'end'], jpeg: ['text', 'exif', 'xmp', 'own', 'end'], webp: ['exif', 'xmp', 'own', 'end'], gif: ['text', 'end']
}
export const LIMIT = {                                     // bytes of text in one place: what the format, or this program, allows
  png: { text: 2 ** 31 - 40, exif: 2 ** 31 - 40, xmp: 2 ** 31 - 500, own: 2 ** 31 - 1, end: Infinity },
  jpeg: { text: 65533, exif: 65500, xmp: 65000, own: 65500, end: Infinity },
  webp: { exif: 2 ** 32 - 100, xmp: 2 ** 32 - 500, own: 2 ** 32 - 100, end: Infinity }, gif: { text: Infinity, end: Infinity }
}
const chunk = (name, d) => { const c = cat(bytes(name), d); return cat(be(d.length), c, be(crc32(c))) }
const seg = (m, d) => { if (d.length > 65533) throw Error('One part of a JPEG holds at most 65,533 bytes.'); return cat([255, m], be(d.length + 2, 2), d) }
const riff = (name, d) => cat(bytes(name), le(d.length), d, new Uint8Array(d.length & 1))
/** Puts texts in a file: put(bytes, { text, exif, xmp, own, end }) */
export function put (b, t) {
  const k = kind(b), end = t.end ? bytes(t.end) : new Uint8Array(0)
  if (k === 'png') {
    const add = []
    if (t.text) add.push(chunk('iTXt', cat(bytes('Description'), [0, 0, 0, 0, 0], bytes(t.text))))
    if (t.exif) add.push(chunk('eXIf', exif(t.exif)))
    if (t.xmp) add.push(chunk('iTXt', cat(bytes('XML:com.adobe.xmp'), [0, 0, 0, 0, 0], xmp(t.xmp))))
    if (t.own) add.push(chunk('agNt', bytes(t.own)))
    return cat(b.subarray(0, 33), ...add, b.subarray(33), end)       // right behind IHDR, so a program that shows the start shows it
  }
  if (k === 'jpeg') {
    const add = []
    if (t.exif) add.push(seg(225, cat(bytes('Exif\0\0'), exif(t.exif))))
    if (t.xmp) add.push(seg(225, cat(bytes('http://ns.adobe.com/xap/1.0/\0'), xmp(t.xmp))))
    if (t.own) add.push(seg(234, cat(bytes('agNt\0'), bytes(t.own))))
    if (t.text) add.push(seg(254, bytes(t.text)))
    const p = b[2] === 255 && b[3] === 224 ? 4 + (b[4] << 8 | b[5]) : 2
    return cat(b.subarray(0, p), ...add, b.subarray(p), end)
  }
  if (k === 'webp') {
    let l = parts(b).filter(x => x.name !== 'after the end'), x = l.find(y => y.name === 'VP8X'), size, flags = 0
    if (x) { flags = x.data[0]; size = x.data.slice(4, 10) } else {
      const f = l[0].data; let w, h
      if (l[0].name === 'VP8 ') { w = (f[6] | f[7] << 8) & 16383; h = (f[8] | f[9] << 8) & 16383 } else { const n = l32(f, 1); w = (n & 16383) + 1; h = (n >>> 14 & 16383) + 1; if (n >>> 28 & 1) flags |= 16 }
      size = cat(le(w - 1).slice(0, 3), le(h - 1).slice(0, 3))
    }
    if (t.exif) flags |= 8; if (t.xmp) flags |= 4
    const gone = n => (n === 'VP8X') || (n === 'EXIF' && t.exif) || (n === 'XMP ' && t.xmp)
    const body = cat(riff('VP8X', cat([flags, 0, 0, 0], size)), ...l.filter(y => !gone(y.name)).map(y => b.subarray(y.at, y.at + y.size)), t.exif ? riff('EXIF', exif(t.exif)) : [], t.xmp ? riff('XMP ', xmp(t.xmp)) : [], t.own ? riff('agNt', bytes(t.own)) : [])
    return cat(bytes('RIFF'), le(body.length + 4), bytes('WEBP'), body, end)
  }
  if (k === 'gif') {
    const c = t.text ? bytes(t.text) : [], l = []; for (let i = 0; i < c.length; i += 255) { const s = c.subarray(i, i + 255); l.push([s.length], s) }
    const p = 13 + (b[10] & 128 ? 3 * 2 ** ((b[10] & 7) + 1) : 0)
    return cat(b.subarray(0, p), ...(c.length ? [[33, 254], ...l, [0]] : []), b.subarray(p), end)
  }
  throw Error('This is not a PNG, a JPEG, a WebP or a GIF.')
}
/** Reads them back: { text, exif, xmp, own, end } with what is there */
export function get (b) {
  const k = kind(b), o = {}
  const text = d => dec.decode(d)
  for (const x of parts(b)) {
    const d = x.data
    if (x.name === 'after the end') { o.end = text(d); continue }
    if (x.name === 'agNt') o.own = text(d)
    if (x.name === 'eXIf') o.exif = unexif(d) ?? undefined
    if (x.name === 'EXIF') o.exif = unexif(same(d, 0, 'Exif') ? d.subarray(6) : d) ?? undefined
    if (x.name === 'XMP ') o.xmp = unxmp(text(d)) ?? undefined
    if (x.name === 'iTXt' || x.name === 'tEXt') {
      const z = d.indexOf(0), key = latin(d.subarray(0, z))
      if (x.name === 'tEXt') { if (key === 'Description' || key === 'Comment') o.text ??= latin(d.subarray(z + 1)); continue }
      if (d[z + 1]) continue
      let q = d.indexOf(0, z + 3); q = d.indexOf(0, q + 1)
      const v = text(d.subarray(q + 1))
      if (key === 'XML:com.adobe.xmp') o.xmp = unxmp(v) ?? undefined; else if (key === 'Description' || key === 'Comment') o.text ??= v
    }
    if (x.name === 'COM' || x.name === 'comment') o.text ??= text(d)
    if (x.name === 'APP1') { if (same(d, 0, 'Exif')) o.exif = unexif(d.subarray(6)) ?? undefined; else if (same(d, 0, 'http://ns.adobe.com/xap/1.0/')) o.xmp = unxmp(text(d.subarray(29))) ?? undefined }
    if (x.name === 'APP10' && same(d, 0, 'agNt')) o.own = text(d.subarray(5))
  }
  for (const i in o) if (o[i] == null || o[i] === '') delete o[i]
  return k === 'other' ? {} : o
}

/* ---- the places in the pixels ---- */
const pack = t => { const d = bytes(t); return cat(bytes('aP'), be(d.length), be(crc32(d)), d) }
const unpack = b => { if (b.length < 10 || !same(b, 0, 'aP')) return null; const n = u32(b, 2); if (n > b.length - 10) return null; const d = b.subarray(10, 10 + n); return crc32(d) === u32(b, 6) ? dec.decode(d) : null }
const bit = (b, i) => b[i >> 3] >> (7 - (i & 7)) & 1

// 1. The last bit of each colour: nobody can see it, and it holds a lot
export const lastRoom = p => Math.floor(p.width * p.height * 3 / 8) - 10
export function lastPut (p, t) {
  const b = pack(t), d = p.data; if (b.length * 8 > d.length / 4 * 3) throw Error('Too long for the last bits of this picture.')
  for (let i = 0; i < b.length * 8; i++) { const j = Math.floor(i / 3) * 4 + i % 3; d[j] = d[j] & 254 | bit(b, i) }
}
export function lastGet (p) {
  const d = p.data, take = (n, from = 0) => { const o = new Uint8Array(n); for (let i = 0; i < n * 8; i++) { const k = i + from * 8, j = Math.floor(k / 3) * 4 + k % 3; o[i >> 3] |= (d[j] & 1) << (7 - (i & 7)) } return o }
  const h = take(10); if (!same(h, 0, 'aP')) return null
  const n = u32(h, 2); return n <= lastRoom(p) ? unpack(take(n + 10)) : null
}

// 2. Faint cells: 40 bytes over the whole picture, many times, as cells that are a little lighter on one side and a little darker on the other
export const FAINT = 40, FN = 100
const faintBits = FAINT * 8 + 32
const grid = (p, n) => { const c = p.width / n; return { c, rows: Math.floor(p.height / c + 0.02) } }
export function faintPut (p, t, by = 3) {
  const d = bytes(t); if (d.length > FAINT) throw Error(`The faint cells hold ${FAINT} bytes.`)
  const m = new Uint8Array(FAINT); m.set(d); const b = cat(m, be(crc32(m))), { c, rows } = grid(p, FN), D = p.data
  for (let y = 0; y < p.height; y++) { const r = Math.floor((y + 0.5) / c); if (r >= rows) break
    for (let x = 0; x < p.width; x++) { const f = (x + 0.5) / c, q = Math.floor(f), s = (bit(b, (r * FN + q) % faintBits) ? 1 : -1) * (f - q < 0.5 ? by : -by), j = (y * p.width + x) * 4; for (let k = 0; k < 3; k++) D[j + k] = D[j + k] + s } }
}
export function faintGet (p) {
  const { c, rows } = grid(p, FN), D = p.data, n = rows * FN, A = [0, 1].map(() => [0, 1, 2].map(() => new Float64Array(n)))      // for each half: how many, sum, squares
  for (let y = 0; y < p.height; y++) { const r = Math.floor((y + 0.5) / c); if (r >= rows) break
    for (let x = 0; x < p.width; x++) { const f = (x + 0.5) / c, q = Math.floor(f), j = (y * p.width + x) * 4, v = (D[j] + D[j + 1] + D[j + 2]) / 3, i = r * FN + q, h = A[f - q < 0.5 ? 0 : 1]; h[0][i]++; h[1][i] += v; h[2][i] += v * v } }
  const sum = new Float64Array(faintBits)
  for (let i = 0; i < n; i++) {                            // a calm cell counts more than one with an edge in it
    const [l, r] = A.map(h => ({ m: h[1][i] / h[0][i], v: Math.max(0, h[2][i] / h[0][i] - (h[1][i] / h[0][i]) ** 2) })), d = l.m - r.m
    if (Math.abs(d) < 25) sum[i % faintBits] += Math.max(-6, Math.min(6, d)) / (4 + l.v + r.v)
  }
  const b = new Uint8Array(FAINT + 4); for (let i = 0; i < faintBits; i++) if (sum[i] > 0) b[i >> 3] |= 128 >> (i & 7)
  const m = b.subarray(0, FAINT), ok = () => crc32(m) === u32(b, FAINT) && m[0], flip = i => { b[i >> 3] ^= 128 >> (i & 7) }
  const weak = Array.from(sum.keys()).sort((x, y) => Math.abs(sum[x]) - Math.abs(sum[y])).slice(0, 14)
  const go = (from, left) => { if (ok()) return true; if (left) for (let k = from; k < 14; k++) { flip(weak[k]); if (go(k + 1, left - 1)) return true; flip(weak[k]) } return false }
  return go(0, 4) ? dec.decode(m).replace(/\0+$/, '') : null
}

// 3. Cells that you can see: a strip of small squares in four colours, added below the picture
const COL = [[27, 38, 59], [15, 118, 110], [232, 150, 60], [250, 243, 224]], REP = 3
export const CELLS = 120
export const cellsRows = n => Math.ceil((n + 10) * REP * 4 / CELLS)
export function cellsPut (p, t) {                          // gives a new picture, that is higher
  const b = pack(t), rows = cellsRows(b.length - 10), c = p.width / CELLS, h = Math.round(rows * c), o = { width: p.width, height: p.height + h, data: new Uint8ClampedArray(p.width * (p.height + h) * 4) }
  o.data.set(p.data)
  for (let y = 0; y < h; y++) for (let x = 0; x < p.width; x++) {
    const r = rows - 1 - Math.floor((h - y - 0.5) / c), q = Math.floor((x + 0.5) / c), i = (Math.max(0, r) * CELLS + q) % (b.length * 4), v = b[i >> 2] >> (6 - 2 * (i & 3)) & 3, j = ((p.height + y) * p.width + x) * 4
    o.data[j] = COL[v][0]; o.data[j + 1] = COL[v][1]; o.data[j + 2] = COL[v][2]; o.data[j + 3] = 255
  }
  return o
}
export function cellsGet (p) {
  const c = p.width / CELLS, D = p.data, most = Math.min(400, Math.floor(p.height / c)), near = (r, q) => {      // r counts from the bottom
    const x = Math.floor((q + 0.5) * c), y = Math.floor(p.height - (r + 0.5) * c), w = Math.max(0, Math.floor(c / 5)), s = [0, 0, 0]; let n = 0
    for (let a = -w; a <= w; a++) for (let e = -w; e <= w; e++) { const j = (Math.min(p.height - 1, Math.max(0, y + a)) * p.width + Math.min(p.width - 1, Math.max(0, x + e))) * 4; for (let k = 0; k < 3; k++) s[k] += D[j + k]; n++ }
    let best = 0, bd = 1e9; COL.forEach((z, i) => { const d = Math.hypot(...z.map((v, k) => v - s[k] / n)); if (d < bd) { bd = d; best = i } }); return best
  }
  const row = []
  for (let rows = 1; rows <= most; rows++) {
    row.unshift(Uint8Array.from({ length: CELLS }, (_, q) => near(rows - 1, q)))
    if (rows * CELLS < 40) continue
    const b0 = i => row[Math.floor(i / CELLS)][i % CELLS], by = k => b0(k * 4) << 6 | b0(k * 4 + 1) << 4 | b0(k * 4 + 2) << 2 | b0(k * 4 + 3)
    if (by(0) !== 97 || by(1) !== 80) continue
    const n = ((by(2) << 24) | (by(3) << 16) | (by(4) << 8) | by(5)) >>> 0; if (n > 12000 || cellsRows(n) !== rows) continue
    const len = (n + 10) * 4, votes = Array.from({ length: len }, () => [0, 0, 0, 0]); for (let i = 0; i < rows * CELLS; i++) votes[i % len][b0(i)]++
    const o = new Uint8Array(n + 10); votes.forEach((v, i) => { o[i >> 2] |= v.indexOf(Math.max(...v)) << (6 - 2 * (i & 3)) }); const t = unpack(o); if (t != null) return t
  }
  return null
}

// 4. The colour of pixels that nobody sees, because they are fully transparent
export const clearRoom = p => { let n = 0; for (let i = 3; i < p.data.length; i += 4) if (!p.data[i]) n++; return Math.max(0, n * 3 - 10) }
export function clearPut (p, t) { const b = pack(t), d = p.data; let k = 0; for (let i = 0; i < d.length && k < b.length; i += 4) if (!d[i + 3]) for (let j = 0; j < 3 && k < b.length; j++) d[i + j] = b[k++]; if (k < b.length) throw Error('This picture has too few transparent pixels.') }
export function clearGet (p) { const d = p.data, o = []; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) { o.push(d[i], d[i + 1], d[i + 2]); if (o.length === 12 && !(o[0] === 97 && o[1] === 80)) return null } } return unpack(Uint8Array.from(o)) }

/** Everything that a picture carries: read(bytes, pixels) */
export function read (b, p) {
  const o = b ? get(b) : {}
  if (p) for (const [k, f] of [['last', lastGet], ['clear', clearGet], ['faint', faintGet], ['cells', cellsGet]]) { const t = f(p); if (t != null) o[k] = t }
  return o
}
