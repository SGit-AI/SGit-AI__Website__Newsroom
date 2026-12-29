import * as V from './view.js'
import { newKey } from './parcel.js'
import { front } from './front.js'
const $ = i => document.getElementById(i), el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e }
const say = (i, t, c = '') => { $(i).textContent = t; $(i).className = 'say ' + c }, size = n => n < 1e3 ? n + ' bytes' : n < 1e6 ? Math.round(n / 1e3) + ' KB' : (n / 1e6).toFixed(1) + ' MB'
const save = (data, name, text) => { const a = el('a', text, 'btn'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream' })); a.download = name.split(/[\\/]/).pop(); return a }
let now = null, mine = [], own = null
const KEYS = { Investors: 'NYY9H-NBWFW-TCHMX-5NRHQ-ZGSX4-L', Lawyer: 'YNTNG-LA2LM-8R894-Q5CRC-WHMNM-D' }
const send = () => { const f = $('app'); if (now) f.contentWindow.postMessage({ type: 'parts', title: now.parcel.steps[0].step.title, parts: now.parts.map(p => p.locked ? { locked: true, readers: p.readers } : { locked: false, name: p.name, data: p.data }) }, '*') }
addEventListener('message', e => { if (e.source === $('app').contentWindow && e.data?.type === 'ready') send() })
function files () { $('files').replaceChildren(...now.parts.map(p => { const d = el('div', null, 'f'); d.append(el('span', p.locked ? `🔒 A file for ${p.readers.join(' and ')}, ${size(p.size)}` : `${p.name}, ${size(p.data.length)}`)); if (!p.locked) d.append(save(p.data, p.name, 'Save')); return d })) }
async function show (b, example) {
  now = null; $('stage').hidden = $('keys').hidden = true; $('who').replaceChildren(); $('demo').replaceChildren(); say('s1', 'Looking'); say('s2', ''); $('k').value = ''
  let o; try { o = await V.open(b) } catch (e) { return say('s1', e.message, 'bad') }
  if (!o) return say('s1', 'There are no files of this kind in the picture. If it came through a chat, ask for it again as a file.', 'bad')
  if (!o.parcel.whole) return say('s1', 'Not opened, because something is not as it was signed. ' + o.parcel.problems.slice(0, 3).join(' '), 'bad')
  if (!o.view) return say('s1', 'This is a picture parcel without a viewer. You can open it on the page of the picture parcel.')
  now = o; const s = o.parcel.steps[0]; say('s1', 'Not changed since it was signed.', 'good')
  $('who').append(el('p', `${s.step.by || 'No name'}, ${s.step.at.slice(0, 16).replace('T', ' ')} UTC`), el('p', 'Key ' + s.fingerprint + '. The name is only what somebody typed. Compare the key with the person.', 'small'))
  const locked = o.parts.filter(p => p.locked).length; $('keys').hidden = !locked; if (locked) say('s2', `${locked} ${locked === 1 ? 'part is' : 'parts are'} locked.`)
  if (example) for (const [n, k] of Object.entries(KEYS)) { const x = el('button', `Key of the ${n.toLowerCase()}`); x.type = 'button'; x.onclick = () => { $('k').value = k; $('ub').click() }; $('demo').append(x, ' ') }
  $('stage').hidden = false; files(); const old = $('app'), f = el('iframe'); f.id = 'app'; f.title = old.title; f.setAttribute('sandbox', 'allow-scripts'); f.srcdoc = V.closed(o.app || ''); f.hidden = !o.app; old.replaceWith(f)
}
$('ub').onclick = async () => { if (!now) return; try { const n = await V.unlock(now, $('k').value), l = now.parts.filter(p => p.locked).length; say('s2', n ? `${n} ${n === 1 ? 'part' : 'parts'} opened${l ? `, and ${l} still locked` : ''}.` : 'This key does not open any more parts.', n ? 'good' : ''); files(); send() } catch (e) { say('s2', e.message, 'bad') } }
$('try').onclick = async () => show(new Uint8Array(await (await fetch('example.png')).arrayBuffer()), true)
const read = async f => new Uint8Array(await f.arrayBuffer()), zone = (z, b, i, go) => { $(b).onclick = () => $(i).click(); $(i).onchange = () => { go([...$(i).files]); $(i).value = '' }; if (!z) return; for (const t of ['dragover', 'dragleave', 'drop']) $(z).addEventListener(t, e => { e.preventDefault(); $(z).classList.toggle('over', t === 'dragover'); if (t === 'drop') go([...e.dataTransfer.files]) }) }
zone('zone', 'rb', 'rf', async f => f[0] && show(await read(f[0])))
zone('z2', 'fb', 'ff', async f => { for (const x of f) mine.push({ name: x.name, data: await read(x), for: '' }); list() })
zone(null, 'ab', 'af', async f => { if (f[0]) { own = await f[0].text(); $('aw').textContent = 'With your app: ' + f[0].name } })
function list () { $('list').replaceChildren(...mine.map((m, i) => { const d = el('div', null, 'f'), n = el('input'), x = el('button', 'Remove'); n.type = 'text'; n.placeholder = 'for'; n.value = m.for; n.maxLength = 120; n.setAttribute('aria-label', `Who can open ${m.name}`); n.oninput = () => { m.for = n.value }; x.type = 'button'; x.onclick = () => { mine.splice(i, 1); list() }; d.append(el('span', m.name), n, x); return d })) }
export async function draw (steps, parts, o) {
  const s = steps[0], open = parts.filter(p => !p.readers.length), groups = [...new Set(parts.flatMap(p => p.readers))], boxes = []
  if (open.length) boxes.push({ title: 'FOR EVERYBODY', color: '#0F766E', lines: open.slice(0, 5).map(p => p.name.replace(/\.\w+$/, '')).concat(open.length > 5 ? [`and ${open.length - 5} more`] : []) })
  if (groups.length) boxes.push({ title: 'LOCKED', color: '#5B3A8C', lines: groups.map(g => { const n = parts.filter(p => p.readers.includes(g)).length; return `${n} ${n === 1 ? 'file' : 'files'} for: ${g}` }) })
  return front({ band: 'OPEN ME', side: s.at.slice(0, 10), color: '#0F766E', title: s.title, meta: `From ${s.by || 'somebody without a name'}, ${s.at.slice(0, 16).replace('T', ' ')} UTC`, say: s.message, boxes, foot: ['The files are in this picture. Send it as a file.', 'Drop it on this page, and it opens as a small site:', 'newsroom.sgit.ai/demos/a-zip-with-a-viewer'], ...o })
}
$('mk').onclick = async () => {
  if (!mine.length) return say('s3', 'Add a file first.', 'bad'); if (!$('ti').value.trim()) return say('s3', 'Say what it is first.', 'bad'); say('s3', 'Working'); $('out').replaceChildren()
  try {
    const parts = mine.map(m => ({ name: m.name, data: m.data, readers: [...new Set(m.for.split(',').map(x => x.trim()).filter(Boolean))] }))
    const { bytes, keys } = await V.pack({ title: $('ti').value, message: $('ms').value, by: $('by').value, app: own || await (await fetch('app.html.txt')).text(), parts }, st => draw(st, parts), await newKey())
    const i = el('img'); i.alt = 'The front of your picture'; i.src = URL.createObjectURL(new Blob([bytes], { type: 'image/png' })); say('s3', 'Done.', 'good'); $('out').append(save(bytes, 'open-me.png', `Save the picture, ${size(bytes.length)}`))
    if (Object.keys(keys).length) { $('out').append(el('h3', 'The keys'), el('p', 'Send each key to its group, in another way than the picture. This page does not keep them, and nobody can make them again.', 'small')); for (const [n, k] of Object.entries(keys)) { const d = el('div', null, 'f'), c = el('button', 'Copy'); c.type = 'button'; c.onclick = () => navigator.clipboard.writeText(k).then(() => { c.textContent = 'Copied' }); d.append(el('b', n), el('code', k), c); $('out').append(d) } }
    $('out').append(i)
  } catch (e) { say('s3', e.message, 'bad') }
}
