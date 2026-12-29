import * as S from './sign.js'
import * as P from './parcel.js'
import { front } from './front.js'
const $ = i => document.getElementById(i), el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e }, TE = new TextEncoder(), TD = new TextDecoder('utf-8', { fatal: true })
const say = (i, t, c = '') => { $(i).textContent = t; $(i).className = 'say ' + c }, btn = (t, f, c) => { const b = el('button', t, c); b.type = 'button'; b.onclick = f; return b }, day = s => s.slice(0, 10), iso = d => d.toISOString().slice(0, 19) + 'Z'
const save = (data, name, text) => { const a = el('a', text, 'btn'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream' })); a.download = name.split(/[\\/]/).pop(); return a }
const db = f => new Promise((ok, no) => { const r = indexedDB.open('sign-a-document', 1); r.onupgradeneeded = () => { r.result.createObjectStore('ids', { autoIncrement: true }) }; r.onerror = () => no(r.error); r.onsuccess = () => { const t = r.result.transaction('ids', 'readwrite'), q = f(t.objectStore('ids')); t.oncomplete = () => { r.result.close(); ok(q?.result) }; t.onerror = () => no(t.error) } })
let ids = [], doc = null, seen = null
const COMPARED = 'sign-a-document-compared', compared = () => { try { return JSON.parse(localStorage.getItem(COMPARED)) || [] } catch { return [] } }
const line = id => [...id.chain.map(c => JSON.parse(c.body).by.name), id.name].join(' → ')
async function keep (id) { id.n = await db(s => { const { n, ...x } = id; return n ? s.put(x, n) : s.add(x) }) || id.n; return id }
async function list () {
  ids = []; await db(s => { const c = s.openCursor(); c.onsuccess = () => { const r = c.result; if (r) { ids.push({ ...r.value, n: r.key }); r.continue() } } }); const rows = []
  for (const id of ids) { const d = el('div', null, 'f'), t = el('span'), last = id.chain.at(-1) && JSON.parse(id.chain.at(-1).body); t.append(el('b', id.name), el('br'), el('small', last ? `${last.by.name} vouches for it, until ${day(last.until)}` : 'Nobody vouches for it'), el('br'), el('code', await S.fingerprint(id.pub)))
    const copy = btn('Copy the card', () => navigator.clipboard.writeText(JSON.stringify(S.card(id))).then(() => { copy.textContent = 'Copied' })), del = btn('Forget', async () => { if (del.textContent === 'Forget') { del.textContent = 'Really forget?'; return } await db(s => s.delete(id.n)); list() }), r = el('span', null, 'row'); r.append(copy, del); d.append(t, r); rows.push(d) }
  $('ids').replaceChildren(...rows); for (const s of ['as', 'vb']) { const was = $(s).value; $(s).replaceChildren(...(s === 'vb' ? ids.filter(i => !i.chain.length || JSON.parse(i.chain.at(-1).body).can_vouch) : ids).map(i => { const o = el('option', line(i)); o.value = i.n; return o })); if (was) $(s).value = was }
  $('ex').hidden = ids.length > 0
}
const end = (n) => { const d = new Date(); d.setUTCDate(d.getUTCDate() + n); return day(iso(d)) + 'T23:59:59Z' }
$('nb').onclick = async () => { try { await keep(await S.newIdentity($('nn').value)); $('nn').value = ''; await list() } catch (e) { alert(e.message) } }
$('ex').onclick = async () => { const c = await S.newIdentity('Harbour Works (made up)'), a = await S.newIdentity('Ana (made up)'), t = await S.newIdentity('Ana, only today'), from = iso(new Date()); const A = S.take(a, await S.vouch(c, S.card(a), { from, until: end(365), vouch: true })), D = S.take(t, await S.vouch(A, S.card(t), { from, until: end(0) })); for (const x of [c, A, D]) await keep(x); await list(); $('as').value = ids.at(-1).n }
$('vg').onclick = async () => { try { const by = ids.find(i => i.n == $('vb').value); if (!by) throw Error('Make an identity first.'); let c; try { c = JSON.parse($('vc').value) } catch { throw Error('This is not a card.') } if (!$('vu').value) throw Error('Say until when.'); const r = await S.vouch(by, c, { until: $('vu').value + 'T23:59:59Z', vouch: $('vv').checked }); $('vo').hidden = false; $('vo').value = JSON.stringify(r); say('s4', `${by.name} vouches for ${c.name}, with the number ${await S.fingerprint(c.key)}. Send them this:`, 'good') } catch (e) { say('s4', e.message, 'bad') } }
$('tb').onclick = async () => { try { let c; try { c = JSON.parse($('ti').value); if (!Array.isArray(c)) throw 0 } catch { throw Error('This can not be read.') } const k = JSON.parse(c.at(-1).body).for.key, id = ids.find(i => i.pub.x === k.x && i.pub.y === k.y); if (!id) throw Error('This is for a key that is not in this browser.'); await keep(S.take(id, c)); await list(); say('s5', 'Added to ' + id.name + '.', 'good') } catch (e) { say('s5', e.message, 'bad') } }
// The document, as this page can show it. For other kinds it says that you have to read it somewhere else.
function look (name, data) {
  const d = el('div', null, 'docu'), x = name.split('.').pop().toLowerCase(); d.append(el('b', name)); let t = null
  if (/^(png|jpe?g|webp)$/.test(x)) { const i = el('img'); i.alt = name; i.src = URL.createObjectURL(new Blob([data])); d.append(i); return d }
  if (/^(md|txt|csv|json|html)$/.test(x)) try { t = TD.decode(data) } catch {} if (t !== null) { d.append(el('pre', t)); return d }
  if (x === 'pdf') { const a = el('a', 'Open the PDF in a new tab'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/pdf' })); a.target = '_blank'; a.rel = 'noopener'; const p = el('p'); p.append(a); d.append(p) }
  d.append(el('p', 'This page can not show the whole file. Read it first, in a program that you trust.', 'small')); return d
}
const pick = (name, data) => { doc = { name, data }; $('doc').replaceChildren(look(name, data)); $('out').replaceChildren(); say('s1', '') }
const read = async f => new Uint8Array(await f.arrayBuffer()), zone = (z, b, i, go) => { $(b).onclick = () => $(i).click(); $(i).onchange = () => { go([...$(i).files]); $(i).value = '' }; for (const t of ['dragover', 'dragleave', 'drop']) $(z).addEventListener(t, e => { e.preventDefault(); $(z).classList.toggle('over', t === 'dragover'); if (t === 'drop') go([...e.dataTransfer.files]) }) }
zone('z1', 'db', 'df', async f => f[0] && pick(f[0].name, await read(f[0]))); zone('z2', 'rb', 'rf', async f => f[0] && show(await read(f[0])))
$('td').onclick = async () => pick('licence-to-operate.md', new Uint8Array(await (await fetch('licence-to-operate.md')).arrayBuffer()))
export async function draw (a, r) {
  const o = JSON.parse(a.body), boxes = [{ title: 'WHO STANDS BEHIND IT', color: '#1F4E79', lines: r.steps.length ? r.steps.map(s => `${s.by} vouches for ${s.for}, until ${day(s.until)}`) : ['Nobody vouches for this key'] }, { title: 'ASK THEM FOR THIS NUMBER, AND COMPARE', color: '#8A3F05', lines: [`${r.root.name}: ${r.root.print}`] }]
  return front({ band: 'SIGNED', side: day(o.at), color: '#1F4E79', title: o.document.name, meta: `With the key of ${o.as.name}, ${o.at.slice(0, 16).replace('T', ' ')} UTC`, say: '“' + o.says + '”', boxes, foot: ['The document and the signature are in this picture.', 'Send it as a file, and check it at', 'newsroom.sgit.ai/demos/sign-a-document'] })
}
export async function make (id, doc, says, at) {
  const a = await S.agree(id, { ...doc, says, at }), r = await S.check(a, doc.data); if (!r.ok) throw Error(r.wrong.join(' '))
  return P.pack({ title: 'Signed: ' + doc.name, message: says, by: id.name, at: JSON.parse(a.body).at, files: [{ name: doc.name, data: doc.data }, { name: 'agreement.json', data: TE.encode(JSON.stringify(a, null, 1) + '\n') }] }, () => draw(a, r), id.key)
}
$('sb').onclick = async () => {
  const id = ids.find(i => i.n == $('as').value); if (!doc) return say('s1', 'Choose a document first.', 'bad'); if (!id) return say('s1', 'Make an identity first.', 'bad'); if (doc.name === 'agreement.json') return say('s1', 'Give the document another name first.', 'bad'); say('s1', 'Working'); $('out').replaceChildren()
  try { const b = await make(id, doc, $('sy').value), i = el('img'); i.alt = 'The front of the signed picture'; i.src = URL.createObjectURL(new Blob([b], { type: 'image/png' })); say('s1', `Signed with the key of ${id.name}.`, 'good'); $('out').append(save(b, 'signed-' + doc.name.replace(/\.\w+$/, '') + '.png', 'Save the picture'), i) } catch (e) { say('s1', e.message, 'bad') }
}
async function show (b) {
  seen = b; $('got').replaceChildren(); say('s2', 'Looking'); let p, a, f; try { p = await P.open(b) } catch {} if (!p) return say('s2', 'There is no signed document in this picture. If it came through a chat, ask for it again as a file.', 'bad'); if (!p.whole) return say('s2', 'Something is not as it was signed. ' + p.problems.slice(0, 3).join(' '), 'bad')
  try { a = JSON.parse(TD.decode(await p.files.find(f => f.name === 'agreement.json').take())); f = p.files.filter(f => f.name !== 'agreement.json'); if (f.length !== 1) throw 0 } catch { return say('s2', 'This is a picture parcel, and there is no agreement in it.', 'bad') }
  const data = await f[0].take(), r = await S.check(a, data, compared()); if (!r.ok) return say('s2', 'Do not trust this. ' + r.wrong.join(' '), 'bad')
  say('s2', r.compared ? `The key of ${r.as.name} agreed to this document, and you compared the number of ${r.root.name}.` : 'The document and the signatures fit together. Now compare the number.', r.compared ? 'good' : ''); const g = $('got')
  g.append(el('p', '“' + r.says + '”', 'says'), el('p', `Signed with the key of ${r.as.name}. The clock of that computer said ${r.at.slice(0, 16).replace('T', ' ')} UTC.`)); const u = el('ol'); for (const s of r.steps) u.append(el('li', `${s.by} vouches for ${s.for}, until ${day(s.until)}${s.can_vouch ? ', who can vouch for others' : ''}.`)); if (r.steps.length) g.append(el('h3', 'Who stands behind it'), u)
  const c = el('div', null, 'cmp'); c.append(el('b', r.root.name), el('br'), el('code', r.root.print), el('p', 'Anybody can type a name. Ask them for this number in another way, for example by phone or on the site of the company.', 'small'), r.compared ? btn('I did not compare it', () => { localStorage.setItem(COMPARED, JSON.stringify(compared().filter(x => x !== r.root.print))); show(seen) }) : btn('I compared it, and it is the same', () => { localStorage.setItem(COMPARED, JSON.stringify([...compared(), r.root.print])); show(seen) }, 'go')); g.append(c, el('h3', 'The document'), look(f[0].name, data), save(data, f[0].name, 'Save the document'))
}
$('try').onclick = async () => show(new Uint8Array(await (await fetch('example.png')).arrayBuffer()))
list()
