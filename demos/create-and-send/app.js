// A prototype. Everything runs in this page: no request leaves it after it has loaded.
const host = document.getElementById('proto'), root = host.attachShadow({ mode: 'open' }), bar = document.getElementById('addr')
root.innerHTML = (await (await fetch('site.html.txt')).text()).replace('LOGO', document.getElementById('logo').innerHTML)
const one = s => root.querySelector(s), all = s => [...root.querySelectorAll(s)]
const el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e }
const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on))
const go = n => { all('.p').forEach(p => p.classList.toggle('on', p.dataset.p === n)); all('nav button').forEach(b => b.classList.toggle('on', b.dataset.go === (n === 'make' || n === 'send' ? 'home' : n))); bar.textContent = 'send.sgit.ai/' + ({ home: '', make: 'make/', send: 'make/send/', open: 'open/', shelf: 'my-things/' })[n]; host.scrollTop = 0; stopAll() }
const stopAll = () => all('audio').forEach(a => a.pause())
const rnd = n => crypto.getRandomValues(new Uint8Array(n)), TE = new TextEncoder(), TD = new TextDecoder()
const toBlob = (c, t = 'image/png', q) => new Promise(r => c.toBlob(r, t, q))

// ---- what can be made
const KINDS = {
  info: { t: 'A picture', d: 'An infographic, a poster or a plan', e: 'With your own model', bg: 'url(porto-2.webp) center/cover', w: /picture|image|infographic|poster|plan|map/i },
  tune: { t: 'A song', d: 'For a birthday, or for no reason', e: 'With your own model', bg: 'repeating-linear-gradient(90deg,#E0793F 0 9px,#f4c9a4 9px 20px)', w: /song|music|tune|sing/i },
  card: { t: 'A card', d: 'Your words, on a drawing', e: 'Free, made in your browser', bg: 'radial-gradient(circle at 70% 55%,#FFF2DC 0 26px,transparent 27px),linear-gradient(#0f3f52 0 55%,#D9824A 56% 66%,#1c7a78 67%)', w: /card|birthday|thank|invitation/i },
  chat: { t: 'A chat', d: 'Ask something, and keep what is good', e: 'With your own model', bg: 'linear-gradient(120deg,#13242e 0 48%,#cfe3df 48%)', w: /chat|ask|question|talk/i },
  note: { t: 'A letter', d: 'Or a password, or a page', e: 'Free, made in your browser', bg: 'repeating-linear-gradient(#fffdf7 0 17px,#c9d6da 17px 19px)', w: /letter|note|password|secret|page|write/i },
  film: { t: 'A recording', d: 'Your screen, your camera, your voice', e: 'On SGit Send today, not in this page', bg: 'radial-gradient(circle,#A3324A 0 20px,#fff 21px 28px,#13242e 29px)', off: 1, w: /record|film|video|screen/i }
}
KINDS.voice = { t: 'A voice', d: 'Your text, read aloud', e: 'An idea', bg: 'radial-gradient(circle at 50% 50%,#0F766E 0 12px,#9fd0c9 13px 24px,#e4f3f0 25px)', off: 1, w: /voice|read aloud|speech/i }
KINDS.yours = { t: 'The next one', d: 'Each tool is a page of its own', e: 'An idea', bg: 'repeating-linear-gradient(45deg,#efe9da 0 12px,#e0dac8 12px 24px)', off: 1, w: /$^/ }
for (const [k, v] of Object.entries(KINDS)) { const i = el('i'); i.style.background = v.bg; const b = el('button', { type: 'button', disabled: !!v.off, onclick: () => make(k) }, i, el('span', {}, el('b', { textContent: v.t }), v.d, el('em', { textContent: v.e }))); if (v.off) b.style.cssText = 'opacity:.72;cursor:default'; one('.t').append(b) }
one('.ask').onsubmit = e => { e.preventDefault(); const t = one('.ask input').value; const hit = Object.entries(KINDS).find(([, v]) => !v.off && v.w.test(t)) || (/\?\s*$/.test(t) && ['chat']); make(hit ? hit[0] : 'info', hit && (hit[0] === 'note' || hit[0] === 'card') ? '' : t) }

let cur = null, shelf = [], last = null
const field = (l, e) => { const id = 'f' + Math.random().toString(36).slice(2); e.id = id; return [el('label', { htmlFor: id, textContent: l }), e] }
const chips = (l, opts, on, f) => { const g = el('div', { className: 'ch' }); g.setAttribute('role', 'group'); g.setAttribute('aria-label', l); opts.forEach((o, i) => { const b = el('button', { type: 'button', textContent: o, onclick: () => { press([...g.children], b); f(i) } }); b.setAttribute('aria-pressed', i === on); g.append(b) }); const lab = el('label', { textContent: l }); return [lab, g] }
const cost = (a, b) => one('.cost').replaceChildren(el('b', { textContent: a }), el('br'), b)

// ---- the card, drawn on a canvas
const SK = [['#0f3f52', '#D9824A', '#1c7a78', '#FFF2DC'], ['#3b2350', '#c65b7c', '#5a2f63', '#ffe1a8'], ['#bfe3ea', '#fbeecb', '#3f8f6b', '#E0793F']]
function drawCard(c, k, title, text) {
  c.width = 1200; c.height = 900; const g = c.getContext('2d'), s = SK[k], l = g.createLinearGradient(0, 0, 0, 620); l.addColorStop(0, s[0]); l.addColorStop(1, s[1]); g.fillStyle = l; g.fillRect(0, 0, 1200, 900)
  g.fillStyle = s[3]; g.beginPath(); g.arc(880, 560, 92, 0, 7); g.fill(); g.fillStyle = s[2]; g.fillRect(0, 620, 1200, 280); g.strokeStyle = s[3]; g.globalAlpha = .4; g.lineWidth = 5; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(880 - 130 + i * 14, 652 + i * 28); g.lineTo(880 + 130 - i * 14, 652 + i * 28); g.stroke() } g.globalAlpha = 1
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(300, 690); g.lineTo(560, 690); g.lineTo(515, 745); g.lineTo(345, 745); g.fill(); g.fillStyle = s[3]; g.beginPath(); g.moveTo(425, 455); g.lineTo(425, 675); g.lineTo(560, 675); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(412, 490); g.lineTo(412, 675); g.lineTo(318, 675); g.fill()
  const dark = k === 2; g.fillStyle = dark ? '#13242e' : '#fff'; let z = 84; do { g.font = '800 ' + z + 'px Inter,Arial,sans-serif'; z -= 4 } while (g.measureText(title).width > 1040 && z > 30); g.fillText(title, 80, 160); g.font = '38px Inter,Arial,sans-serif'; let y = 232, line = ''
  for (const w of text.split(/\s+/)) { if (g.measureText(line + w).width > 1000) { g.fillText(line, 80, y); y += 52; line = ''; if (y > 400) break } line += w + ' ' } if (y <= 400) g.fillText(line, 80, y)
}
// ---- the tune: notes chosen from the letters of a name, written as a WAV file
function wav(name, mood) {
  const R = 22050, scale = [[0, 2, 4, 7, 9], [0, 3, 5, 7, 10], [0, 2, 4, 5, 7, 9, 11]][mood], bpm = [116, 76, 138][mood], beat = 60 / bpm, seed = [...(name || 'you').toLowerCase()].map(c => c.charCodeAt(0)), N = 32, len = Math.ceil((N * beat / 2 + 1.6) * R), x = new Float32Array(len)
  const note = (at, semi, dur, vol, soft) => { const f = 220 * 2 ** (semi / 12), a = Math.floor(at * R), n = Math.floor(dur * R); for (let i = 0; i < n && a + i < len; i++) { const t = i / R, env = Math.min(1, t * 90) * Math.exp(-t * (soft ? 2.2 : 4)); x[a + i] += vol * env * (Math.sin(6.2832 * f * t) + .35 * Math.sin(12.566 * f * t) + .12 * Math.sin(18.85 * f * t)) } }
  const ch = [0, 9, 5, 7]; let p = 3; for (let i = 0; i < N; i++) { const c = seed[i % seed.length] + i * (1 + seed.length); p = Math.max(0, Math.min(scale.length * 2 - 1, p + (c % 5) - 2)); if (c % 7) note(i * beat / 2, 12 + scale[p % scale.length] + 12 * Math.floor(p / scale.length), 1.1, .3); if (i % 4 === 0) { const r = ch[(i / 8 | 0) % 4] - 12; note(i * beat / 2, r, 1.6, .3, 1); note(i * beat / 2, r + 7, 1.6, .15, 1) } } note(N * beat / 2, 12, 1.6, .35, 1); note(N * beat / 2, 0, 1.6, .3, 1)
  let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); const b = new ArrayBuffer(44 + len * 2), d = new DataView(b), w = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)))
  w(0, 'RIFF'); d.setUint32(4, 36 + len * 2, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, R, true); d.setUint32(28, R * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, len * 2, true); for (let i = 0; i < len; i++) d.setInt16(44 + i * 2, x[i] / m * 29000, true)
  return new Blob([b], { type: 'audio/wav' })
}
function drawTune(c, name) { drawCard(c, 1, 'A song for ' + (name || 'you'), 'Press play.') }

// ---- the studio: one side to change it, one side to see it
function make(kind, words = '') {
  go('make'); const P = one('.panel'), S = one('.stage'); S.replaceChildren(); P.replaceChildren(el('h2', { textContent: KINDS[kind].t })); cur = { kind }
  if (kind === 'card') {
    const c = el('canvas'), ti = el('input', { value: 'Happy new year, Rui', maxLength: 40 }), tx = el('textarea', { value: 'Thank you for the boat, and for the music. See you in Porto.', maxLength: 180 }); let k = 0, v = el('div', { className: 'v' })
    c.setAttribute('role', 'img'); const up = () => { drawCard(c, k, ti.value, tx.value); c.setAttribute('aria-label', 'A card: ' + ti.value); [...v.children].forEach((b, i) => drawCard(b.firstChild, i, ti.value, tx.value)); cur.title = ti.value; cur.get = () => toBlob(c); cur.cover = c }
    SK.forEach((_, i) => { const b = el('button', { type: 'button', onclick: () => { k = i; press([...v.children], b); up() } }, el('canvas')); b.setAttribute('aria-label', 'Drawing ' + (i + 1)); b.setAttribute('aria-pressed', !i); v.append(b) }); ti.oninput = tx.oninput = up
    P.append(...field('On the front', ti), ...field('Your words', tx)); S.append(c, v); up(); cost('Free to make.', 'It is drawn in your browser.')
  } else if (kind === 'tune') {
    const c = el('canvas'), a = el('audio', { controls: true }), n = el('input', { value: 'Rui', maxLength: 24 }); let m = 0; const up = () => { const b = wav(n.value, m); if (a.src) URL.revokeObjectURL(a.src); a.src = URL.createObjectURL(b); drawTune(c, n.value); cur.title = 'A song for ' + (n.value || 'you'); cur.get = async () => b; cur.cover = c }
    n.onchange = up; P.append(...field('Who is it for?', n), ...chips('How should it feel?', ['Happy', 'Calm', 'Fast'], 0, i => { m = i; up() }), el('p', { className: 'sm', style: 'margin-top:16px', textContent: 'Here a few lines of code choose the notes from the letters of the name. No AI is used in this page. On the real one, a music model would write a song with words.' }))
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'The cover of the song'); c.style.maxHeight = '320px'; S.append(c, a); up(); cost('With a model: about $0.10 for a song.', 'List price at OpenRouter, on your own account.')
  } else if (kind === 'info') {
    const i = el('img', { alt: 'An infographic of a weekend in Porto' }), v = el('div', { className: 'v' }), t = el('textarea', { value: words || 'Our weekend in Porto. Train on Friday at 17:30, the bridge and lunch on Saturday, music in the evening, tiles and tarts on Sunday.' })
    const set = n => { i.src = 'porto-' + n + '.webp'; cur.get = async () => (await fetch(i.src)).blob(); cur.img = i }; [1, 2, 3].forEach(n => { const b = el('button', { type: 'button', onclick: () => { press([...v.children], b); set(n) } }, el('img', { src: 'porto-' + n + '.webp', alt: 'Version ' + n })); b.setAttribute('aria-pressed', n === 1); v.append(b) })
    P.append(...field('What should it show?', t), el('div', { className: 'row' }, el('button', { className: 'b2', type: 'button', disabled: true, textContent: 'Make three more' })), el('p', { className: 'sm', style: 'margin-top:16px' }, el('span', { className: 'tag', textContent: 'prepared' }), ' These three were made before, so your words do not change them here. On the real page you sign in once, and the three come from models that you choose.'))
    S.append(i, v); set(1); cur.title = 'Our weekend in Porto'; cost('With a model: you see the price before you press.', 'It goes on your own account.')
  } else if (kind === 'chat') {
    const ans = 'Friday: take the train at 17:30.\nSaturday: walk over the bridge, and have lunch by the river. Music in the evening.\nSunday: look at the tiles, eat a tart, and go home.'
    const d = el('div', { className: 'chat' }, el('p', { className: 'u', textContent: words || 'We have one weekend in Porto. What should we do?' }), el('p', { className: 'm', textContent: ans, style: 'white-space:pre-wrap' })); S.append(d); cur.title = 'Our weekend in Porto'; cur.text = ans
    P.append(el('p', { className: 's', style: 'margin:10px 0 4px' }, 'A good answer is something to send. Turn it into what you need.'), el('div', { className: 'row' }, el('button', { className: 'b2', type: 'button', textContent: 'Make it a picture', onclick: () => make('info', ans) }), el('button', { className: 'b2', type: 'button', textContent: 'Make it a letter', onclick: () => make('note', ans) })), el('p', { className: 'sm', style: 'margin-top:16px' }, el('span', { className: 'tag', textContent: 'prepared' }), ' The answer was written before. No model is called in this page.')); cost('With a model: a few cents, or less.', 'On your own account.')
  } else {
    const t = el('textarea', { value: words || 'Dear Rui,\n\nthe code of the door is 4711, and it is only for Friday.\n\nAna', style: 'min-height:240px' }), pv = el('div', { className: 'chat', style: 'white-space:pre-wrap;min-height:240px' }), up = () => { pv.textContent = t.value; cur.text = t.value; cur.title = 'A letter' }; t.oninput = up; P.append(...field('Your words', t)); S.append(pv); up(); cost('Free to make.', 'It never leaves your browser before it is encrypted.')
  }
}
one('[data-file]').onclick = () => one('[data-p=home] input[type=file]').click()
one('[data-p=home] input[type=file]').onchange = e => { const f = e.target.files[0]; if (!f) return; if (f.size > 1e7) { alert('This prototype takes files up to 10 MB.'); return } cur = { kind: 'file', title: f.name, get: async () => f }; toSend(); e.target.value = '' }
all('[data-make]').forEach(b => b.onclick = () => make(b.dataset.make)); all('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go))

// ---- send: AES-GCM, with a key from six words, drawn as pixels under a cover
const WL = 'river candle orange window pepper garden silver bridge copper meadow velvet harbour lantern walnut marble thunder saddle cotton island basket pocket feather anchor button carpet dragon engine forest guitar hammer jacket kettle ladybird magnet needle oyster pillow quartz rabbit saffron teapot umbrella violin whistle yellow zipper almond bamboo canyon domino emerald falcon ginger hollow igloo jigsaw koala lemon maple nutmeg olive pebble ribbon tulip'.split(' ')
const W = 1200, MAGIC = TE.encode('MAKESND1'), HEAD = 8 + 16 + 12 + 4; let words = ''
const key = async (w, salt, use) => crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600000 }, await crypto.subtle.importKey('raw', TE.encode(w.trim().toLowerCase().replace(/\s+/g, ' ')), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, [use])
function toSend() { words = Array.from(rnd(6), x => WL[x % 64]).join(' '); go('send'); one('.words').textContent = words; one('[data-p=send] .say').textContent = ''; one('.out').replaceChildren(el('p', { className: 's', textContent: 'Your picture will be here. Your friend sees a cover, and what you made is encrypted under it.' })) }
one('[data-tosend]').onclick = toSend
one('[data-who=one]').onclick = () => { const s = one('[data-p=send] .say'); s.className = 'say'; s.textContent = 'This prototype has no contacts, so it uses the words.' }
one('[data-enc]').onclick = async e => {
  const b = e.target, s = one('[data-p=send] .say'); b.disabled = true; s.className = 'say'; s.textContent = 'Encrypting...'
  try {
    const body = cur.text != null ? new Blob([cur.text], { type: 'text/plain' }) : await cur.get(), info = TE.encode(JSON.stringify({ kind: cur.kind, title: cur.title, type: body.type })), data = new Uint8Array(await body.arrayBuffer()), plain = new Uint8Array(4 + info.length + data.length); new DataView(plain.buffer).setUint32(0, info.length); plain.set(info, 4); plain.set(data, 4 + info.length)
    const head = new Uint8Array(HEAD), salt = rnd(16), iv = rnd(12); head.set(MAGIC); head.set(salt, 8); head.set(iv, 24); new DataView(head.buffer).setUint32(36, plain.length + 16)
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: head }, await key(words, salt, 'encrypt'), plain)), total = HEAD + ct.length, rows = Math.ceil(total / 3 / W), c = el('canvas', { width: W, height: 900 + rows }), g = c.getContext('2d', { willReadFrequently: true }), cv = el('canvas')
    drawCard(cv, 0, 'Something for you', 'Open it at send.sgit.ai/open. You need the words from me.'); g.drawImage(cv, 0, 0); const im = g.createImageData(W, rows), d = im.data; let j = 0; for (let i = 0; i < d.length; i++) if ((i & 3) === 3) d[i] = 255; else { d[i] = j < HEAD ? head[j] : j < total ? ct[j - HEAD] : j & 255; j++ } g.putImageData(im, 0, 900)
    const blob = await toBlob(c); last = { blob, words }; const url = URL.createObjectURL(blob)
    shelf.unshift({ t: cur.title, k: (KINDS[cur.kind] || { t: 'A file' }).t, img: cur.img ? cur.img.src : cur.cover ? cur.cover.toDataURL('image/jpeg', .7) : url }); drawShelf()
    one('.out').replaceChildren(el('img', { src: url, alt: 'The picture to send. The coloured lines at the bottom are what you made, encrypted.' }), el('div', { className: 'row' }, el('button', { className: 'b', type: 'button', textContent: 'See it as your friend', onclick: () => { go('open'); look(blob) } }), el('button', { className: 'b2', type: 'button', textContent: 'Save the picture', onclick: () => { const a = el('a', { href: url, download: 'something-for-you.png' }); a.click() } })))
    s.textContent = 'Done. ' + (data.length < 1000 ? data.length + ' bytes' : Math.round(data.length / 1000) + ' KB') + ' are encrypted in it, and nothing left this page.'
  } catch (x) { s.className = 'say bad'; s.textContent = 'This browser could not make the picture.' } finally { b.disabled = false }
}
// ---- open: the page of the friend
one('[data-last]').onclick = () => last ? look(last.blob) : one('.got').replaceChildren(el('p', { className: 's', textContent: 'Make something first, and send it.' }))
one('[data-pick]').onclick = () => one('[data-p=open] input[type=file]').click(); one('[data-p=open] input[type=file]').onchange = e => { if (e.target.files[0]) look(e.target.files[0]); e.target.value = '' }
async function look(f) {
  const G = one('.got'), bad = t => G.replaceChildren(el('p', { className: 's', textContent: t }))
  try {
    const bm = await createImageBitmap(f, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); if (bm.width !== W || bm.height < 901 || bm.height > 9000) return bad('There is nothing of this prototype in that picture.'); const c = el('canvas', { width: W, height: bm.height - 900 }), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bm, 0, -900); const d = g.getImageData(0, 0, W, c.height).data, raw = new Uint8Array(d.length / 4 * 3); for (let i = 0, j = 0; i < d.length; i++) if ((i & 3) !== 3) raw[j++] = d[i]
    if (MAGIC.some((v, i) => raw[i] !== v)) return bad('There is nothing of this prototype in that picture.'); const head = raw.slice(0, HEAD), n = new DataView(head.buffer).getUint32(36), ct = raw.slice(HEAD, HEAD + n)
    const i = el('input', { value: last && last.blob === f ? last.words : '', placeholder: 'The six words' }), s = el('p', { className: 'say' }); i.setAttribute('aria-label', 'The six words'); i.style.cssText = 'width:100%;border:1.5px solid #cfd8db;border-radius:11px;padding:10px 12px;margin:14px 0 10px'
    const b = el('button', { className: 'b', type: 'button', textContent: 'Open it', onclick: async () => { b.disabled = true; s.className = 'say'; s.textContent = 'Opening...'; try { show(new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: head.slice(24, 36), additionalData: head }, await key(i.value, head.slice(8, 24), 'decrypt'), ct))) } catch (x) { s.className = 'say bad'; s.textContent = 'Those are not the words.' } b.disabled = false } })
    G.replaceChildren(el('h3', { textContent: 'Something for you' }), el('p', { className: 'sm', textContent: 'It is encrypted. Type the words that you were told.' }), i, b, s)
  } catch (x) { bad('This picture could not be read.') }
}
function show(b) {
  const n = new DataView(b.buffer).getUint32(0), m = JSON.parse(TD.decode(b.slice(4, 4 + n))), body = b.slice(4 + n), k = KINDS[m.kind], out = [el('h3', { textContent: m.title })], url = () => URL.createObjectURL(new Blob([body], { type: m.type }))
  if (m.type === 'text/plain' && m.kind !== 'file') out.push(el('div', { className: 'letter', textContent: TD.decode(body) })); else if (m.kind === 'tune') { const a = el('audio', { controls: true, src: url() }); out.push(a) } else if (m.kind === 'card' || m.kind === 'info') out.push(el('img', { src: url(), alt: m.title, style: 'margin-top:12px' })); else out.push(el('a', { href: URL.createObjectURL(new Blob([body])), download: m.title.replace(/[\\/:*?"<>|]/g, '_'), textContent: 'Save the file' }))
  out.push(el('div', { className: 'row', style: 'justify-content:center' }, el('button', { className: 'b', type: 'button', textContent: 'Make one back', onclick: () => make(k && !k.off ? m.kind : 'card') }), el('button', { className: 'b2', type: 'button', textContent: 'Make something else', onclick: () => go('home') })), el('p', { className: 'sm', style: 'margin-top:14px', textContent: 'You do not need an account to answer.' })); one('.got').replaceChildren(...out)
}
const drawShelf = () => one('.sh').replaceChildren(...(shelf.length ? shelf.map(x => el('div', {}, el('img', { src: x.img, alt: '' }), el('b', { textContent: x.t }), x.k + ', encrypted')) : [el('p', { className: 's', textContent: 'Nothing here yet.' })]))
drawShelf(); go('home')
for (const b of document.querySelectorAll('[data-size]')) b.onclick = () => { press([...document.querySelectorAll('[data-size]')], b); host.parentElement.style.maxWidth = b.dataset.size === 'phone' ? '400px' : '' }
