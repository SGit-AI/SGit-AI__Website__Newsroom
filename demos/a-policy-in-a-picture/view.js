// view.js: a picture with files, locked parts and a small app in it, on top of parcel.js.
// Copyright 2026 Dinis Cruz. Apache 2.0. No packages, for browsers and for Node 20 or later. An experiment, with no security review.
import * as P from './parcel.js'
const C = globalThis.crypto.subtle, R = n => globalThis.crypto.getRandomValues(new Uint8Array(n)), TE = new TextEncoder(), TD = new TextDecoder('utf-8', { fatal: true })
export const FORMAT = 'zip-with-a-viewer trial 1'
const b64 = b => { let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s) }, un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0))
// A reader key is 26 letters, 5 bits each: 130 random bits. The letters that look alike are not in it.
const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
export const newReaderKey = () => [...R(26)].map(x => L[x & 31]).join('').replace(/(.{5})(?=.)/g, '$1-')
const tidy = k => { const t = String(k).toUpperCase().replace(/[\s-]/g, ''); if (t.length !== 26 || [...t].some(c => !L.includes(c))) throw Error('This is not a key. It has 26 letters and numbers.'); return t }
const aes = (raw, use) => C.importKey('raw', raw, 'AES-GCM', false, [use]), info = (...x) => TE.encode(JSON.stringify([FORMAT, ...x]))
async function wrapping (key, salt, use) { const k = await C.importKey('raw', TE.encode(tidy(key)), 'HKDF', false, ['deriveKey']); return C.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: info('reader') }, k, { name: 'AES-GCM', length: 256 }, false, [use]) }
const commit = async k => P.sha(Uint8Array.from([...info('content key'), ...k]))          // so that two readers can not be given two different files in one lock

// pack({ title, message, by, at, app, parts: [{ name, data, readers }] }, draw, signingKey). No readers means everybody. It gives { bytes, keys }.
export async function pack ({ title, message, by, at, app, parts }, draw, signing) {
  const names = [...new Set(parts.flatMap(p => p.readers || []))], keys = {}, salts = {}, files = [], view = { format: FORMAT, app: app ? 'app.html' : null, readers: [], parts: [] }
  for (const n of names) { keys[n] = newReaderKey(); salts[n] = R(16); view.readers.push({ name: n, salt: b64(salts[n]) }) }
  for (const [i, p] of parts.entries()) {
    if (!p.readers?.length) { const f = `open/${i + 1}-${p.name.split(/[\\/]/).pop()}`; files.push({ name: f, data: p.data }); view.parts.push({ file: f, name: p.name }); continue }
    const k = R(32), iv = R(12), head = TE.encode(JSON.stringify({ name: p.name }) + '\n'), clear = new Uint8Array(head.length + p.data.length); clear.set(head); clear.set(p.data, head.length)
    const file = `locked/${i + 1}.bin`, locks = []; for (const n of p.readers) { const v = R(12); locks.push({ reader: n, iv: b64(v), key: b64(new Uint8Array(await C.encrypt({ name: 'AES-GCM', iv: v, additionalData: info('key', file, n) }, await wrapping(keys[n], salts[n], 'encrypt'), k))) }) }
    files.push({ name: file, data: new Uint8Array(await C.encrypt({ name: 'AES-GCM', iv, additionalData: info('part', file) }, await aes(k, 'encrypt'), clear)) }); view.parts.push({ file, iv: b64(iv), check: await commit(k), locks })
  }
  if (app) files.unshift({ name: 'app.html', data: TE.encode(app) }); files.unshift({ name: 'view.json', data: TE.encode(JSON.stringify(view, null, 1) + '\n') })
  return { bytes: await P.pack({ files, title, message, by, at }, draw, signing), keys }
}
// open(bytes) gives { parcel, view, app, parts }. Nothing is given when the parcel does not pass its checks.
export async function open (bytes) {
  const parcel = await P.open(bytes); if (!parcel) return null; if (!parcel.whole) return { parcel }; const get = async n => { const f = parcel.files.find(f => f.name === n); if (!f) throw Error(`${n} is missing.`); return f.take() }
  if (!parcel.files.some(f => f.name === 'view.json')) return { parcel, view: null }
  const view = JSON.parse(TD.decode(await get('view.json'))); if (view?.format !== FORMAT || !Array.isArray(view.parts) || !Array.isArray(view.readers) || view.parts.length > 200) throw Error('The list of what is inside can not be read.')
  const parts = []; for (const p of view.parts) parts.push(p.locks ? { locked: true, readers: p.locks.map(l => String(l.reader)), size: (parcel.files.find(f => f.name === p.file)?.size || 0), p } : { locked: false, readers: [], name: String(p.name), data: await get(p.file), p })
  return { parcel, view, parts, app: view.app ? TD.decode(await get('app.html')) : null, get }
}
// unlock(opened, key) opens every part that this key opens, and says how many
export async function unlock (o, key) {
  let n = 0; const wraps = new Map(); for (const r of o.view.readers) wraps.set(r.name, await wrapping(key, un64(r.salt), 'decrypt'))
  for (const x of o.parts) if (x.locked) for (const l of x.p.locks) {
    let k; try { k = new Uint8Array(await C.decrypt({ name: 'AES-GCM', iv: un64(l.iv), additionalData: info('key', x.p.file, l.reader) }, wraps.get(l.reader), un64(l.key))) } catch { continue }
    if (await commit(k) !== x.p.check) throw Error('A lock in this picture is not made in the right way.')
    const c = new Uint8Array(await C.decrypt({ name: 'AES-GCM', iv: un64(x.p.iv), additionalData: info('part', x.p.file) }, await aes(k, 'decrypt'), await o.get(x.p.file))), e = c.indexOf(10)
    x.name = String(JSON.parse(TD.decode(c.slice(0, e))).name); x.data = c.slice(e + 1); x.locked = false; n++; break
  }
  return n
}
// closed(html) is the app, with the rules in front of it. Put it in <iframe sandbox="allow-scripts" srcdoc>, in a page with the rule frame-src 'none'.
export const RULES = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; form-action 'none'; base-uri 'none'"
export const closed = html => `<!doctype html><meta charset="utf-8"><meta http-equiv="content-security-policy" content="${RULES}"><script>for(const n of ['RTCPeerConnection','webkitRTCPeerConnection','WebTransport']){delete window[n];Object.defineProperty(window,n,{value:undefined,writable:false,configurable:false})}document.currentScript.remove()</script>` + html
