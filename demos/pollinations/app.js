/* Pollinations from a page with no server: sign in (OAuth 2.1, PKCE), use the key, make, encrypt, store, open, delete.
   Apache 2.0. No library, no app key and no secret. The page runs start() from the head first, so that a code
   or a key never stays in the address. */
const ENTER = 'https://enter.pollinations.ai', GEN = 'https://gen.pollinations.ai', MEDIA = 'https://media.pollinations.ai'
const HERE = location.origin + location.pathname
const $ = s => document.querySelector(s), enc = new TextEncoder(), dec = new TextDecoder()
const b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))
const rnd = n => b64u(crypto.getRandomValues(new Uint8Array(n)))
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e }
const size = n => n < 1024 ? n + ' bytes' : n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1) + ' MB'
const money = n => '$' + (n >= 1 ? Number(n).toFixed(2) : Number(n).toFixed(4).replace(/0{1,2}$/, ''))
const MAX = 20 * 1048576
const KINDS = {
  image: { label: 'A picture', ask: 'A small harbour at dawn, flat illustration, no text', note: 'about $0.004, with Z-Image Turbo' },
  text: { label: 'A text', ask: 'Four short lines for a friend who starts a new job tomorrow', note: 'a small part of a cent, with GPT-5.4 nano' },
  audio: { label: 'A song', ask: 'A happy birthday song for Rui, ukulele and one voice', note: '$0.04 for 30 seconds, with Lyria 3 Clip. It needs a paid balance' }
}
let key = null, pretend = null, made = null, kept = [], kind = 'image'

/* ---- what left this page ---- */
function log (method, url, what, status) {
  const u = new URL(url)
  $('#log').prepend(el('li', {}, el('b', { textContent: method + ' ' }), el('code', { textContent: u.host + u.pathname.replace(/[0-9a-f]{8}-[0-9a-f-]{20,}/, '(the file)') }), ` ${what}. `, el('span', { className: 'small', textContent: (pretend ? 'Pretend, nothing was sent. ' : '') + 'Answer: ' + status })))
}
async function call (method, url, { body, type, auth = true, what = '' } = {}) {
  const headers = {}
  if (auth) { if (!key) throw Error('There is no key. Sign in first.'); headers.Authorization = 'Bearer ' + key.token }
  if (type) headers['Content-Type'] = type
  let r
  try { r = await (pretend ? pretend(method, url, body) : fetch(url, { method, headers, body, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' })) } catch (e) { log(method, url, what, 'none'); throw Error('No answer from ' + new URL(url).host + '.') }
  log(method, url, what, r.status)
  if (!r.ok) {
    const t = await r.text().catch(() => ''); let m = ''; try { const j = JSON.parse(t); m = j.error?.message || j.error_description || (typeof j.error === 'string' ? j.error : '') } catch (e) { }
    if (r.status === 401 && auth) forget('Pollinations doesn\'t accept the key any more. It ended, or it was taken back.')
    throw Error(({ 401: 'The key is not valid.', 402: 'The budget of this key, or the balance of the account, doesn\'t cover it.', 403: 'This key may not do that.', 404: 'It isn\'t there: deleted, or its 30 days are over.', 413: 'The file is too big.', 429: 'Too many requests. Wait a little.' }[r.status] || 'It answered ' + r.status + '.') + (m ? ' They say: ' + m.slice(0, 200) : ''))
  }
  return r
}

/* ---- 1. sign in ---- */
async function signIn () {
  const verifier = rnd(48), state = rnd(18)
  const challenge = b64u(await crypto.subtle.digest('SHA-256', enc.encode(verifier)))
  sessionStorage.setItem('pol-poc', JSON.stringify({ verifier, state, at: Date.now(), tab: $('#tab').checked }))
  const q = new URLSearchParams({ response_type: 'code', redirect_uri: HERE, state, code_challenge: challenge, code_challenge_method: 'S256', models: 'image,text,audio', budget: $('#budget').value, expiry: $('#days').value })
  location.assign(ENTER + '/authorize?' + q)
}
async function comeBack (q) {
  let w = null; try { w = JSON.parse(sessionStorage.getItem('pol-poc')) } catch (e) { }
  sessionStorage.removeItem('pol-poc')
  if (q.error) return say('#s-in', q.error === 'access_denied' ? 'You said no, and that is fine. Nothing was made.' : 'Pollinations said: ' + q.error, 'bad')
  if (!w || w.state !== q.state || Date.now() - w.at > 6e5) return say('#s-in', 'This answer doesn\'t belong to a sign-in that this tab started, so the page doesn\'t use it. Try again.', 'bad')
  say('#s-in', 'Changing the code for a key…')
  try {
    const r = await call('POST', ENTER + '/api/oauth/token', { auth: false, what: 'the one-time code, for a key', type: 'application/x-www-form-urlencoded', body: new URLSearchParams({ grant_type: 'authorization_code', code: q.code, redirect_uri: HERE, code_verifier: w.verifier }) })
    const j = await r.json(); if (!/^sk_/.test(j.access_token || '')) throw Error('There was no key in the answer.')
    key = { token: j.access_token, until: j.expires_in ? Date.now() + j.expires_in * 1e3 : null }
    keep(w.tab); say('#s-in', ''); await look()
  } catch (e) { say('#s-in', e.message, 'bad') }
}

/* ---- 2. the key ---- */
function keep (tab) { $('#tab2').checked = tab; if (tab && key && !pretend) sessionStorage.setItem('pol-poc-key', JSON.stringify(key)); else sessionStorage.removeItem('pol-poc-key') }
function forget (why) { key = null; pretend = null; sessionStorage.removeItem('pol-poc-key'); show(); say('#s-in', why || 'This page forgot the key. To end it everywhere, delete it in your Pollinations account.', why ? 'bad' : 'good') }
async function look () {
  show(); const box = $('#facts'); box.textContent = 'Asking what this key can do…'
  try {
    const k = await (await call('GET', GEN + '/account/key', { what: 'what is this key' })).json()
    const u = await (await call('GET', GEN + '/account/key/usage?limit=10&days=1', { what: 'what this key cost' })).json()
    const row = (a, b) => el('div', { className: 'f' }, el('span', { textContent: a }), el('b', { textContent: b }))
    const spent = (u.usage || []).reduce((n, x) => n + (x.cost_usd || 0), 0)
    box.replaceChildren(
      row('The key', key.token.slice(0, 3) + '…' + ' (hidden)'),
      row('Left to spend', k.pollenBudget == null ? 'No limit. You removed it' : money(k.pollenBudget)),
      row('Spent in the last day', money(spent)),
      row('It ends', k.expiresAt ? new Date(k.expiresAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : 'Never. You removed the end date'),
      row('It may make', (k.permissions?.models || ['everything']).join(', ')),
      row('It may read in your account', (k.permissions?.account || []).join(', ') || 'Nothing'),
      row('Who asked for it', String(k.signInApp || 'not said')))
  } catch (e) { box.textContent = e.message }
}

/* ---- 3. make ---- */
async function make () {
  const prompt = $('#prompt').value.trim(); if (!prompt) return say('#s-make', 'Write what you want first.', 'bad')
  $('#make').disabled = true; say('#s-make', 'Making it…')
  try {
    if (kind === 'image') {
      const j = await (await call('POST', GEN + '/v1/images/generations', { type: 'application/json', what: 'your words, to make a picture', body: JSON.stringify({ model: 'tongyi-mai/z-image-turbo', prompt, size: '1024x1024', response_format: 'b64_json', seed: Math.floor(Math.random() * 1e9) }) })).json()
      const by = Uint8Array.from(atob(j.data[0].b64_json), c => c.charCodeAt(0)), png = by[0] === 0x89, webp = by[0] === 0x52
      made = { name: 'picture.' + (png ? 'png' : webp ? 'webp' : 'jpg'), type: png ? 'image/png' : webp ? 'image/webp' : 'image/jpeg', bytes: by }
    } else if (kind === 'audio') {
      const r = await call('POST', GEN + '/v1/audio/speech', { type: 'application/json', what: 'your words, to make a song', body: JSON.stringify({ model: 'google/lyria-3-clip-preview', input: prompt }) })
      const wav = pretend; made = { name: wav ? 'song.wav' : 'song.mp3', type: wav ? 'audio/wav' : 'audio/mpeg', bytes: new Uint8Array(await r.arrayBuffer()) }
    } else {
      const j = await (await call('POST', GEN + '/v1/chat/completions', { type: 'application/json', what: 'your words, for an answer', body: JSON.stringify({ model: 'openai/gpt-5.4-nano', messages: [{ role: 'user', content: prompt }] }) })).json()
      made = { name: 'text.txt', type: 'text/plain', bytes: enc.encode(j.choices[0].message.content || '') }
    }
    $('#made').replaceChildren(view(made)); say('#s-make', 'Done. It is only in this page until you keep it.', 'good'); show(); look()
  } catch (e) { say('#s-make', e.message, 'bad') }
  $('#make').disabled = false
}
function view (f) {
  const url = () => URL.createObjectURL(new Blob([f.bytes], { type: f.type }))
  /* only these types are shown. Anything else is offered as a download, because the file can come from somebody else */
  if (/^image\/(png|jpeg|webp|gif)$/.test(f.type)) return el('img', { src: url(), alt: 'The picture' })
  if (/^audio\/(mpeg|wav|ogg)$/.test(f.type)) return el('audio', { src: url(), controls: true })
  if (f.type === 'text/plain') return el('div', { className: 'docu' }, el('pre', { textContent: dec.decode(f.bytes) }))
  return el('a', { href: URL.createObjectURL(new Blob([f.bytes], { type: 'application/octet-stream' })), download: f.name, textContent: 'Save ' + f.name })
}

/* ---- 4. encrypt and store. File: 12 bytes IV, then AES-256-GCM of (4 bytes length, JSON with name and type, the bytes) ---- */
async function lock (f) {
  const raw = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12))
  const head = enc.encode(JSON.stringify({ name: f.name, type: f.type })), plain = new Uint8Array(4 + head.length + f.bytes.length)
  new DataView(plain.buffer).setUint32(0, head.length); plain.set(head, 4); plain.set(f.bytes, 4 + head.length)
  const k = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt'])
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, plain)), out = new Uint8Array(12 + c.length)
  out.set(iv); out.set(c, 12); return { out, secret: b64u(raw) }
}
async function unlock (bytes, secret) {
  let p
  try { const k = await crypto.subtle.importKey('raw', unb64u(secret), 'AES-GCM', false, ['decrypt']); p = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, k, bytes.slice(12))) } catch (e) { throw Error('It doesn\'t open: the key in the link is not the right one, or the file was changed.') }
  const n = new DataView(p.buffer).getUint32(0), h = JSON.parse(dec.decode(p.slice(4, 4 + n)))
  return { name: String(h.name).slice(0, 120), type: String(h.type), bytes: p.slice(4 + n) }
}
async function store (f) {
  if (f.bytes.length > MAX) return say('#s-keep', 'This page stops at 20 MB. Their limit is 400 MiB.', 'bad')
  say('#s-keep', 'Encrypting, and then storing…')
  try {
    const { out, secret } = await lock(f)
    const j = await (await call('POST', MEDIA + '/upload', { type: 'application/octet-stream', what: size(out.length) + ', encrypted, with no name', body: out })).json()
    if (!/^[A-Za-z0-9._-]{1,200}$/.test(j.id || '')) throw Error('There was no usable id in the answer.')
    kept.unshift({ id: j.id, secret, name: f.name, size: out.length, until: j.expiresAt }); shelf(); say('#s-keep', 'Stored. What they have is ' + size(out.length) + ' of encrypted bytes. The key is only in your link.', 'good'); look()
  } catch (e) { say('#s-keep', e.message, 'bad') }
}
const linkOf = k => HERE + '#f=' + k.id + '&k=' + k.secret
function shelf () {
  $('#shelf').replaceChildren(...kept.map(k => {
    const b = (t, fn) => { const x = el('button', { textContent: t }); x.onclick = fn; return x }
    return el('div', { className: 'docu' }, el('b', { textContent: k.name }), el('p', { className: 'small', textContent: size(k.size) + (k.until ? ', kept until ' + new Date(k.until).toLocaleDateString('en-GB', { dateStyle: 'medium' }) : '') }),
      el('div', { className: 'row' },
        b('Copy the link', async e => { try { await navigator.clipboard.writeText(linkOf(k)); e.target.textContent = 'Copied' } catch (x) { prompt('The link', linkOf(k)) } }),
        b('Open it as your friend', () => open(k.id, k.secret)),
        b('Delete it there', async () => { try { await call('DELETE', MEDIA + '/media/' + k.id, { what: 'delete the file' }); kept = kept.filter(x => x !== k); shelf(); say('#s-keep', 'Deleted. The link stops working.', 'good') } catch (e) { say('#s-keep', e.message, 'bad') } })))
  }))
}

/* ---- 5. open. No account and no key of Pollinations is needed ---- */
async function open (id, secret) {
  const p = $('#p-open'); p.hidden = false; $('#got').replaceChildren(); p.scrollIntoView({ block: 'center' }); say('#s-open', 'Getting it, and opening it here…')
  try {
    if (!/^[A-Za-z0-9._-]{1,200}$/.test(id)) throw Error('This is not a link of this page.')
    const r = await call('GET', MEDIA + '/' + id, { auth: false, what: 'the encrypted file, with no account' })
    const f = await unlock(new Uint8Array(await r.arrayBuffer()), secret)
    $('#got').replaceChildren(el('b', { textContent: f.name }), view(f)); say('#s-open', 'Opened in this page. ' + size(f.bytes.length) + '.', 'good')
  } catch (e) { say('#s-open', e.message, 'bad') }
}

/* ---- the pretend account: the same page with answers made here, so that anybody can walk through it ---- */
function pretendAccount () {
  let left = Number($('#budget').value), files = new Map(), used = []; const until = new Date(Date.now() + $('#days').value * 864e5).toISOString()
  const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s }), pay = (m, c) => { left -= c; used.push({ model: m, cost_usd: c }) }
  return async (method, url, body) => {
    await new Promise(r => setTimeout(r, 350)); const p = new URL(url).pathname
    if (p === '/account/key') return json({ valid: true, pollenBudget: left, expiresAt: until, permissions: { models: ['image', 'text', 'audio'], account: null }, signInApp: location.hostname })
    if (p === '/account/key/usage') return json({ usage: used })
    if (p === '/v1/images/generations') { pay('image', 0.004); const c = el('canvas', { width: 768, height: 768 }), x = c.getContext('2d'); [['#F4B183', 0, 340], ['#F7D9A8', 340, 120], ['#2C6E7F', 460, 308]].forEach(([f, y, h]) => { x.fillStyle = f; x.fillRect(0, y, 768, h) }); x.fillStyle = '#FFF3D6'; x.beginPath(); x.arc(520, 400, 62, 0, 7); x.fill(); x.fillStyle = '#14212B'; x.beginPath(); x.moveTo(190, 520); x.lineTo(410, 520); x.lineTo(360, 580); x.lineTo(230, 580); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(300, 500); x.lineTo(300, 300); x.lineTo(400, 500); x.fill(); x.font = '600 26px sans-serif'; x.fillStyle = '#fff'; x.fillText('Drawn by this page, and not by a model', 40, 720); return json({ data: [{ b64_json: c.toDataURL('image/png').split(',')[1] }] }) }
    if (p === '/v1/audio/speech') { pay('audio', 0.04); const sr = 16000, notes = [60, 64, 67, 72, 67, 64, 60], n = sr * notes.length * 0.35 | 0, b = new Uint8Array(44 + n * 2), v = new DataView(b.buffer), t = (o, s) => b.set(enc.encode(s), o); t(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); t(36, 'data'); v.setUint32(40, n * 2, true); for (let i = 0; i < n; i++) { const s = i / sr, k = Math.min(notes.length - 1, s / 0.35 | 0), d = s - k * 0.35; v.setInt16(44 + i * 2, Math.sin(6.2832 * 440 * 2 ** ((notes[k] - 69) / 12) * s) * Math.exp(-d * 6) * 12000, true) } return new Response(b) }
    if (p === '/v1/chat/completions') { pay('text', 0.0001); return json({ choices: [{ message: { content: 'This text was written before, and not by a model.\nTomorrow you will know where the coffee is.\nIn a week you will know the names.\nIn a month somebody will ask you.' } }] }) }
    if (p === '/upload') { const id = crypto.randomUUID(); files.set(id, body); return json({ id, expiresAt: new Date(Date.now() + 30 * 864e5).toISOString() }) }
    if (method === 'DELETE') { files.delete(p.split('/').pop()); return json({ deleted: true }) }
    const f = files.get(p.slice(1)); return f ? new Response(f) : json({ error: 'Not found' }, 404)
  }
}

/* ---- the page ---- */
function say (s, t, c = '') { const e = $(s); e.textContent = t; e.className = 'say ' + c }
function show () {
  $('#p-in').hidden = !!key; $('#p-key').hidden = !key; $('#p-make').hidden = !key; $('#p-keep').hidden = !key
  $('#pre').hidden = !pretend; $('#keepmade').disabled = !made; $('#tabrow').hidden = !!pretend
  document.querySelectorAll('#kinds button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === kind)); $('#price').textContent = 'It costs ' + KINDS[kind].note + '. List of 31 December 2026.'
}
for (const [k, v] of Object.entries(KINDS)) { const b = el('button', { textContent: v.label }); b.dataset.k = k; b.onclick = () => { kind = k; $('#prompt').value = v.ask; show() }; $('#kinds').append(b) }
$('#prompt').value = KINDS.image.ask
$('#signin').onclick = signIn
$('#pretend').onclick = async () => { pretend = pretendAccount(); key = { token: 'sk_pretend' }; say('#s-in', ''); await look() }
$('#tab2').onchange = e => keep(e.target.checked); $('#forget').onclick = () => forget(); $('#again').onclick = look; $('#make').onclick = make
$('#keepmade').onclick = () => made && store(made)
$('#file').onchange = async e => { const f = e.target.files[0]; if (f) await store(f.size > MAX ? { bytes: { length: f.size } } : { name: f.name, type: f.type || 'application/octet-stream', bytes: new Uint8Array(await f.arrayBuffer()) }); e.target.value = '' }
$('#pick').onclick = () => $('#file').click()
$('#where').textContent = HERE
const began = window.POL || {}; delete window.POL
if (!began.code && !began.error) { try { const k = JSON.parse(sessionStorage.getItem('pol-poc-key')); if (k && (!k.until || k.until > Date.now())) { key = k; $('#tab2').checked = true } } catch (e) { } }
show(); if (key) look(); if (began.code || began.error) comeBack(began); if (began.f) open(began.f, began.k || '')
