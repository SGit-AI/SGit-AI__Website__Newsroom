import * as V from './view.js'
const $ = i => document.getElementById(i), el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e }
const say = (i, t, c = '') => { $(i).textContent = t; $(i).className = 'say ' + c }, size = n => n < 1e3 ? n + ' bytes' : n < 1e6 ? Math.round(n / 1e3) + ' KB' : (n / 1e6).toFixed(1) + ' MB'
const save = (data, name, text) => { const a = el('a', text, 'btn'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream' })); a.download = name.split(/[\\/]/).pop(); return a }
let now = null
const KEYS = { 'Harbour Works': '9ET6F-BCEUL-HHHPE-GNHHU-F9C8M-D' }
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
  if (example) for (const [n, k] of Object.entries(KEYS)) { const x = el('button', `Key of ${n} (made up)`); x.type = 'button'; x.onclick = () => { $('k').value = k; $('ub').click() }; $('demo').append(x, ' ') }
  $('stage').hidden = false; files(); const old = $('app'), f = el('iframe'); f.id = 'app'; f.title = old.title; f.setAttribute('sandbox', 'allow-scripts'); f.srcdoc = V.closed(o.app || ''); f.hidden = !o.app; old.replaceWith(f)
}
$('ub').onclick = async () => { if (!now) return; try { const n = await V.unlock(now, $('k').value), l = now.parts.filter(p => p.locked).length; say('s2', n ? `${n} ${n === 1 ? 'part' : 'parts'} opened${l ? `, and ${l} still locked` : ''}.` : 'This key does not open any more parts.', n ? 'good' : ''); files(); send() } catch (e) { say('s2', e.message, 'bad') } }
const example = async () => show(new Uint8Array(await (await fetch('example.png')).arrayBuffer()), true)
const read = async f => new Uint8Array(await f.arrayBuffer()), zone = (z, b, i, go) => { $(b).onclick = () => $(i).click(); $(i).onchange = () => { go([...$(i).files]); $(i).value = '' }; if (!z) return; for (const t of ['dragover', 'dragleave', 'drop']) $(z).addEventListener(t, e => { e.preventDefault(); $(z).classList.toggle('over', t === 'dragover'); if (t === 'drop') go([...e.dataTransfer.files]) }) }
zone('zone', 'rb', 'rf', async f => f[0] && show(await read(f[0])))
$('try').onclick = example
example()
