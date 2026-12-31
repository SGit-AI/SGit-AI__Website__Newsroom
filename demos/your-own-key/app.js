/* Publish your own key, and read the key of somebody at their own address. Apache 2.0.
   vendor/ holds the key modules of SGit Send, byte for byte. Nothing here makes, asks for or keeps a private key. */
import { readPublicKey, compareText, publicKeyText } from './vendor/send-keys.js'
import { readCard } from './vendor/key-card.mjs'
const $ = s => document.querySelector(s), el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e }
const FILE = 'send-card.json', MAX = 65536, SEEN = 'newsroom.your-own-key'
const say = (id, t, c = '') => { $(id).textContent = t; $(id).className = 'say ' + c }
const day = d => d ? new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '', today = () => new Date().toISOString().slice(0, 10)
const clean = (s, n = 60) => String(s ?? '').normalize('NFC').replace(/[\p{Cc}\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\u2028\u2029]/gu, ' ').trim().slice(0, n)
const save = (name, data, type = 'application/json') => { const u = URL.createObjectURL(new Blob([data], { type })); el('a', { href: u, download: name }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000) }

/** Where the file is, for what a person types: a domain alone has it under /.well-known/, and an address with a folder has it in that folder. The same rule as did:web. */
export function fileAt (typed) {
  let t = typed.trim(); if (!t) throw Error('Type an address first.')
  if (!/^https?:\/\//i.test(t)) t = 'https://' + t
  let u; try { u = new URL(t) } catch { throw Error('This is not an address.') }
  if (u.protocol !== 'https:' && u.hostname !== 'localhost') throw Error('Only an address with https can say whose key it is.')
  if (u.username || u.password) throw Error('This address has a name or a password in it. We don\'t use it.')
  u.search = u.hash = ''
  if (u.pathname.endsWith('/' + FILE)) return u.href
  const folder = u.pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/')
  u.pathname = folder === '/' ? '/.well-known/' + FILE : folder + FILE; return u.href
}
const where = file => file.replace('/.well-known/' + FILE, '').replace('/' + FILE, '').replace(/^https?:\/\//, '')

/** Reads and checks one file: { state, name, keys, moved }. The words in it are of a stranger, so they are only ever shown as text. */
async function read (file) {
  let r; const stop = AbortSignal.timeout(12000)
  try { r = await fetch(file, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: stop }) } catch { return { state: 'silent' } }
  if (r.status === 404 || r.status === 410) return { state: 'none' }
  if (!r.ok) return { state: 'silent' }
  if (new URL(r.url).host !== new URL(file).host) return { state: 'moved', to: new URL(r.url).host }
  const text = await r.text(); if (text.length > MAX) return { state: 'bad', why: 'The file is too big.' }
  if (/PRIVATE\s+KEY|\bprivate\.[\w-]{20}|"d"\s*:/.test(text)) return { state: 'bad', why: 'There is a private key in this file. Tell its owner, and don\'t use it.' }
  let o; try { o = JSON.parse(text) } catch { return { state: 'bad', why: 'The file is not JSON.' } }
  if (o?.kind !== 'send-card' || o.version !== 1 || !Array.isArray(o.keys) || o.keys.length > 20) return { state: 'bad', why: 'It is not a file of this kind.' }
  const keys = []
  for (const k of o.keys) try {
    const { publicKey, fingerprint } = await readPublicKey(k.key)
    if (fingerprint !== k.fingerprint) throw Error('fingerprint')
    let signing = null
    if (k.card) { const c = await readCard(Uint8Array.from(atob(k.card), x => x.charCodeAt(0))); if (c.fingerprint !== fingerprint) throw Error('card'); signing = c.signingFingerprint }
    const ended = k.status === 'ended' || !!(k.until && k.until < today())
    keys.push({ use: clean(k.for, 80) || 'Messages', text: await publicKeyText(publicKey), fingerprint, compare: await compareText(publicKey), signing, from: /^\d{4}-\d\d-\d\d$/.test(k.from) ? k.from : '', until: /^\d{4}-\d\d-\d\d$/.test(k.until) ? k.until : '', ended })
  } catch { keys.push({ use: clean(k?.for, 80) || 'A key', broken: true }) }
  return { state: 'ok', name: clean(o.name) || 'No name', keys }
}
const seen = () => { try { return JSON.parse(sessionStorage.getItem(SEEN)) || {} } catch { return {} } }
const keep = all => { try { sessionStorage.setItem(SEEN, JSON.stringify(all)) } catch {} }

/** What changed since the first time: the part that a person needs. */
export function verdict (before, now) {
  if (now.state === 'silent') return ['', 'The site doesn\'t answer, or it doesn\'t let other pages read the file. That says nothing about the key. Try again later.']
  if (now.state === 'none') return before ? ['bad', 'The file is not there any more. Ask the person, in another way, before you send.'] : ['bad', 'This address has no key.']
  if (now.state === 'moved') return ['bad', 'This address sends you to ' + now.to + '. If that is right, look there.']
  if (now.state === 'bad') return ['bad', now.why]
  const good = now.keys.filter(k => !k.broken && !k.ended)
  if (!before) return good.length ? ['good', 'Found. This is the first time that you see it, so compare it with the person.'] : ['bad', 'There is no key in use here.']
  const old = before.keys, left = old.filter(f => !good.some(k => k.fingerprint === f)), fresh = good.filter(k => !old.includes(k.fingerprint))
  if (!left.length && !fresh.length) return ['good', 'Still there, and the same key as on ' + day(before.on) + '.']
  if (!left.length) return ['good', 'The key that you know is still there, and there is a new one next to it. Compare the new one.']
  if (left.every(f => now.keys.some(k => k.fingerprint === f && k.ended))) return ['bad', 'The owner says that the key you know has ended.' + (fresh.length ? ' There is a new one. Compare it before you use it.' : '')]
  return ['bad', 'Stop. The key that you know is gone, and nothing here says why. It can be a new key, or somebody else on this site. Ask the person, in another way.']
}
let current = null
async function look (typed, pretend) {
  $('#found').replaceChildren(); current = null; let file
  try { file = fileAt(typed) } catch (e) { return say('#s-look', e.message, 'bad') }
  say('#s-look', 'Reading ' + file); const all = seen(), before = all[file]
  const now = await read(pretend ? new URL(pretend, file).href : file), [c, t] = verdict(before, now); say('#s-look', t, c)
  if (now.state !== 'ok') return
  current = { file, now, before }
  const stop = t.startsWith('Stop.')          // a key that took the place of another one with no word about it: it is shown, and not offered
  const card = k => { const d = el('div', { className: 'docu' }, el('b', { textContent: k.use }))
    if (k.broken) { d.append(el('p', { className: 'small', textContent: 'This one is damaged, so we don\'t use it.' })); return d }
    const old = before?.keys.includes(k.fingerprint)
    d.append(el('p', { className: 'small', textContent: (k.ended ? 'Ended' : 'In use') + (k.from ? ', from ' + day(k.from) : '') + (k.until ? ' until ' + day(k.until) : '') + (old ? '. You know this key.' : '. New to you.') }),
      el('p', { className: 'cmp', textContent: k.compare }), el('p', { className: 'small', textContent: 'Fingerprint ' + k.fingerprint + (k.signing ? '. It signs with ' + k.signing : '. No key for signing here') }))
    if (!k.ended && !stop) { const b = el('button', { textContent: 'Save it for SGit Send' }); b.onclick = () => { save('contact.json', JSON.stringify({ kind: 'send.sgit.ai contacts', version: 1, contacts: [{ name: now.name, key: k.text, fingerprint: k.fingerprint }] }, null, 2) + '\n'); say('#s-look', 'Now open Contacts on SGit Send, choose "Add a team from a file", and give it this file.', 'good') }; d.append(b) }
    return d }
  $('#found').append(el('h3', { textContent: now.name + ', at ' + where(file) }), ...now.keys.map(card))
  if (!before) { all[file] = { on: today(), keys: now.keys.filter(k => !k.broken && !k.ended).map(k => k.fingerprint) }; keep(all) }
  known()
}
function known () {
  const all = seen(), n = Object.keys(all)
  $('#known').replaceChildren(...(n.length ? n.map(f => { const b = el('button', { textContent: 'Is it still there?' }), x = el('button', { textContent: 'Forget it' }); b.onclick = () => { $('#addr').value = where(f); look(f) }; x.onclick = () => { const a = seen(); delete a[f]; keep(a); known() }
    return el('div', { className: 'docu' }, el('b', { textContent: where(f) }), el('p', { className: 'small', textContent: 'First seen on ' + day(all[f].on) }), el('div', { className: 'row' }, b, x)) }) : [el('p', { className: 'small', textContent: 'Nobody yet. The list is only in this tab, and it ends when you close it.' })]))
}
/* ---- publish ---- */
const files = {}
async function make () {
  Object.keys(files).forEach(k => delete files[k]); $('#out').hidden = true
  try {
    const name = clean($('#name').value); if (!name) throw Error('Which name do people know you by?')
    const { publicKey, fingerprint } = await readPublicKey($('#key').value).catch(e => { throw Error(e.message || 'We can\'t read this key.') })
    const file = fileAt($('#site').value), until = $('#until').value
    const card = JSON.stringify({ kind: 'send-card', version: 1, name, at: file, keys: [{ for: clean($('#use').value, 80) || 'Messages', key: await publicKeyText(publicKey), fingerprint, from: today(), ...until ? { until } : {}, status: 'in use' }] }, null, 2) + '\n'
    const t = async n => (await fetch('kit/' + n, { cache: 'no-store' })).text()
    files['index.html'] = (await t('index.html.txt')); files[FILE] = card; files['.well-known/' + FILE] = card; files['.nojekyll'] = ''; files['README.md'] = await t('README.md.txt')
    $('#card').textContent = card.replace(/"to\.([\w-]{24})[\w-]+"/, '"to.$1…"'); $('#goes').textContent = file; $('#cmp').textContent = await compareText(publicKey); $('#out').hidden = false; say('#s-make', 'Ready. There is only the public half in it.', 'good')
  } catch (e) { say('#s-make', e.message, 'bad') }
}
/** A ZIP with no compression: enough for five small files. */
function zip (list) {
  const enc = new TextEncoder(), T = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ n >>> 1 : n >>> 1; return n >>> 0 }), crc = b => { let c = ~0; for (const x of b) c = T[(c ^ x) & 255] ^ c >>> 8; return ~c >>> 0 }
  const out = [], dir = []; let at = 0
  for (const [name, text] of Object.entries(list)) {
    const n = enc.encode(name), b = enc.encode(text), h = new DataView(new ArrayBuffer(30)), c = new DataView(new ArrayBuffer(46)), sum = crc(b)
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x800, true); h.setUint16(12, 0x21, true); h.setUint32(14, sum, true); h.setUint32(18, b.length, true); h.setUint32(22, b.length, true); h.setUint16(26, n.length, true)
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x800, true); c.setUint16(14, 0x21, true); c.setUint32(16, sum, true); c.setUint32(20, b.length, true); c.setUint32(24, b.length, true); c.setUint16(28, n.length, true); c.setUint32(42, at, true)
    out.push(h, n, b); dir.push(c, n); at += 30 + n.length + b.length
  }
  const size = dir.reduce((a, x) => a + x.byteLength, 0), e = new DataView(new ArrayBuffer(22)), k = Object.keys(list).length
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, k, true); e.setUint16(10, k, true); e.setUint32(12, size, true); e.setUint32(16, at, true); return new Blob([...out, ...dir, e], { type: 'application/zip' })
}
$('#make').onclick = make; $('#dl-card').onclick = () => save(FILE, files[FILE]); $('#dl-zip').onclick = () => save('my-key-site.zip', zip(files), 'application/zip')
$('#look').onclick = () => look($('#addr').value); $('#addr').onkeydown = e => { if (e.key === 'Enter') look($('#addr').value) }
const here = new URL('people/', location.href.replace(/[^/]*$/, '')).href
document.querySelectorAll('[data-who]').forEach(b => { b.onclick = () => { const a = here + b.dataset.who + '/'; $('#addr').value = where(a + FILE); look(a, b.dataset.later) } })
known()
