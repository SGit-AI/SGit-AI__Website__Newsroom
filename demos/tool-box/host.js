/* The host of the toolbox. A tool is one HTML file that knows nothing about this page. Apache 2.0.
   It runs in a frame with no origin, inside a second frame that is ours and refuses every address.
   Between the host and the tool there is one channel, with three words: open, save and note. */
import { clean } from './clean.js'
const $ = s => document.querySelector(s), el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e }
const size = n => n < 1024 ? n + ' bytes' : n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1) + ' MB'
const RULE = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; frame-src 'none'; connect-src 'none'; form-action 'none'; base-uri 'none'"
const META = '<meta http-equiv="Content-Security-Policy" content="' + RULE + '">'
/* the tool's own frame has one more rule: text can't become a page, so it can't make a new frame with a fresh WebRTC in it */
const STRICT = META.replace('">', "; require-trusted-types-for 'script'; trusted-types 'none'\">")
const BANNED = /<\s*(iframe|frame|frameset|object|embed|portal|fencedframe|link|meta|base)\b|speculationrules/i
const MAX = 40 * 1048576
/* what a tool gets from us, before its own code: some doors closed for good, and the three words */
const PRELUDE = String.raw`(()=>{const W=window,gone=(o,k)=>{try{Object.defineProperty(o,k,{value:undefined,writable:false,configurable:false})}catch(e){}}
for(const k of ['RTCPeerConnection','webkitRTCPeerConnection','RTCDataChannel','WebTransport','XSLTProcessor'])gone(W,k)
for(const k of ['setHTML','setHTMLUnsafe'])for(const o of [Element.prototype,ShadowRoot.prototype])gone(o,k)
for(const k of ['parseHTML','parseHTMLUnsafe'])gone(Document,k)
const no=/^(?:.*:)?(iframe|frame|frameset|object|embed|portal|fencedframe|link|meta|base)$/i,D=Document.prototype
for(const [k,n] of [['createElement',0],['createElementNS',1]]){const f=D[k],call=Function.prototype.call.bind(f),S=String,test=RegExp.prototype.exec.bind(no);Object.defineProperty(D,k,{writable:false,configurable:false,value:function(...a){a[n]=S(a[n]);if(test(a[n]))throw new TypeError('A tool can\'t make this element');return call(this,...a)}})}
})()
;(()=>{let port,open=null,wait=[];const T={onOpen(f){open=f;wait.splice(0).forEach(x=>f(x))},async save(name,blob){port.postMessage({say:'save',name,type:blob.type,bytes:await blob.arrayBuffer()})},note(text){port.postMessage({say:'note',text:String(text)})}};
Object.defineProperty(window,'tool',{value:Object.freeze(T)});
addEventListener('message',e=>{if(port||!e.ports[0])return;port=e.ports[0];port.onmessage=m=>{const files=m.data.files.map(f=>({name:f.name,type:f.type,blob:new Blob([f.bytes],{type:f.type})}));open?open(files):wait.push(files)};port.postMessage({say:'ready'})})})()`
const inJs = s => JSON.stringify(s).replace(/</g, '\\u003c')
const wrap = src => {
  const inner = '<!doctype html><html lang="en"><head><meta charset="utf-8">' + STRICT + '<script>' + PRELUDE + '<\/script></head><body>' + src + '</body></html>'
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Our frame</title>' + META + '<style>html,body,iframe{margin:0;width:100%;height:100%;border:0;display:block}</style></head><body><script>const i=document.createElement("iframe");i.title="The tool";i.setAttribute("sandbox","allow-scripts");i.srcdoc=' + inJs(inner) + ';i.onload=()=>parent.postMessage("loaded","*");addEventListener("message",e=>{if(e.source===parent&&e.ports[0])i.contentWindow.postMessage("port","*",[e.ports[0]])});document.body.append(i)<\/script></body></html>'
}
let tools = [], now = null, port = null, shelf = [], busy = 0
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('')
const fits = (type, list) => list.some(t => t === type || (t.endsWith('/*') && type.startsWith(t.slice(0, -1))))
const TYPES = { mid: 'audio/midi', midi: 'audio/midi', md: 'text/markdown', txt: 'text/plain' }
const typeOf = f => TYPES[f.name.split('.').pop().toLowerCase()] || f.type || 'application/octet-stream'
function say (t, c = '') { const e = $('#say'); e.textContent = t; e.className = 'say ' + c }

async function start (t, files = []) {
  now = t; port?.close(); port = null; $('#stage').replaceChildren(); paint()
  const src = await (await fetch('tools/' + t.file, { cache: 'no-store' })).text()
  const sum = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(src)))
  if (sum !== t.licence.sha256) return say('This tool is not the file that has the licence, so it doesn\'t start. Its fingerprint is ' + sum.slice(0, 12) + '…, and the licence is for ' + t.licence.sha256.slice(0, 12) + '….', 'bad')
  if (BANNED.test(src)) return say('This tool has something in it that no tool may have, such as a frame or a link to a file, so it doesn\'t start.', 'bad')
  const f = el('iframe', { title: t.name, srcdoc: wrap(src) }); f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('allow', ''); f.referrerPolicy = 'no-referrer'
  const go = e => {
    if (e.source !== f.contentWindow || e.data !== 'loaded') return
    removeEventListener('message', go); const c = new MessageChannel(); port = c.port1; const mine = port
    port.onmessage = m => mine === port && hear(m.data, t); f.contentWindow.postMessage('port', '*', [c.port2]); if (files.length) setTimeout(() => give(files), 60)
  }
  addEventListener('message', go); $('#stage').replaceChildren(f); say(t.first)
}
async function hear (d, t) {
  if (!d || typeof d !== 'object') return
  if (d.say === 'note') return say(t.name + ' says: ' + String(d.text).slice(0, 300))
  if (d.say !== 'save') return
  if (!(d.bytes instanceof ArrayBuffer) || d.bytes.byteLength > MAX || !fits(d.type, t.policy.saves)) return say('The tool tried to save something that its policy doesn\'t allow (' + String(d.type).slice(0, 60) + '), so it was refused.', 'bad')
  let bytes; try { bytes = await clean(d.type, d.bytes) } catch (e) { return say('The tool tried to save a file that we don\'t keep: ' + e.message + '.', 'bad') }
  add({ name: String(d.name).replace(/[^\p{L}\p{N} ._-]/gu, '_').slice(0, 80) || 'file', type: d.type, bytes, by: t.name }); say('Saved in My files, in this page.', 'good')
}
function give (files) {
  const ok = files.filter(f => fits(f.type, now.policy.opens)), no = files.length - ok.length
  if (no) say(no + ' file' + (no > 1 ? 's are' : ' is') + ' not of a kind that this tool may open.', 'bad')
  if (ok.length && port) port.postMessage({ files: ok.map(f => ({ name: f.name, type: f.type, bytes: f.bytes })) })
}
function add (f) { shelf.unshift({ ...f, id: ++busy }); files() }
function files () {
  $('#files').replaceChildren(...(shelf.length ? shelf.map(f => {
    const row = el('div', { className: 'row' }), b = (t, fn) => { const x = el('button', { textContent: t }); x.onclick = fn; row.append(x) }
    tools.filter(t => !t.hostile && fits(f.type, t.policy.opens)).forEach(t => b('Open in ' + t.name, () => now === t && port ? give([f]) : start(t, [f])))
    b('Download', () => { const a = el('a', { href: URL.createObjectURL(new Blob([f.bytes], { type: 'application/octet-stream' })), download: f.name }); a.click() })
    b('Remove', () => { shelf = shelf.filter(x => x !== f); files() })
    return el('div', { className: 'docu' }, el('b', { textContent: f.name }), el('p', { className: 'small', textContent: size(f.bytes.byteLength) + (f.by ? ', made with ' + f.by : '') }), row)
  }) : [el('p', { className: 'small', textContent: 'Nothing yet. What you open or save is kept in this page, until you close it.' })]))
}
function paint () {
  $('#tools').replaceChildren(...tools.map(t => { const b = el('button', { textContent: t.name }); b.setAttribute('aria-pressed', t === now); b.onclick = () => start(t); return b }))
  if (!now) return
  const row = (a, b) => el('div', { className: 'f' }, el('span', { textContent: a }), el('b', { textContent: b }))
  $('#policy').replaceChildren(el('p', { textContent: now.policy.purpose }), row('It may open', now.policy.opens_words), row('It may save', now.policy.saves_words), row('Connections', 'None'), row('Models', 'None'), row('It remembers', 'Nothing'), row('Version', now.version), row('Fingerprint', now.licence.sha256.slice(0, 16) + '…'), row('Licence', now.licence.words))
}
async function sample (k) {
  if (k === 'photos') for (const n of [3, 2, 1]) add({ name: 'porto-' + n + '.webp', type: 'image/webp', bytes: await (await fetch('../create-and-send/porto-' + n + '.webp')).arrayBuffer() })
  if (k === 'midi') add({ name: 'small-tune.mid', type: 'audio/midi', bytes: midi() })
  if (k === 'slides') add({ name: 'talk.md', type: 'text/markdown', bytes: new TextEncoder().encode('# Our weekend in Porto\n\nThree days, and one small bag\n\n---\n\n# Friday\n\n- Take the train at 17:30\n- Dinner near the river\n\n---\n\n# Saturday\n\n- Cross the bridge on foot\n- A boat, if it does not rain\n\n---\n\n# Who brings what?\n\nAna has the tickets. Rui has the map.').buffer })
}
function midi () {
  const n = [60, 64, 67, 72, 71, 67, 64, 62, 65, 69, 74, 72, 67, 64, 60], ev = [0, 0xff, 0x51, 3, 0x06, 0x1a, 0x80]
  n.forEach((k, i) => { ev.push(0, 0x90, k, 90); if (i % 4 === 0) ev.push(0, 0x90, k - 24, 70); ev.push(0x60, 0x80, k, 0); if (i % 4 === 0) ev.push(0, 0x80, k - 24, 0) }); ev.push(0, 0xff, 0x2f, 0)
  const L = ev.length; return new Uint8Array([77, 84, 104, 100, 0, 0, 0, 6, 0, 0, 0, 1, 0, 0xc0, 77, 84, 114, 107, L >> 24 & 255, L >> 16 & 255, L >> 8 & 255, L & 255, ...ev]).buffer
}
async function take (list) { for (const f of list) { if (f.size > MAX) { say('This page stops at 40 MB for each file.', 'bad'); continue } add({ name: f.name, type: typeOf(f), bytes: await f.arrayBuffer() }) } if (now && port) give(shelf.slice(0, list.length)) }
$('#file').onchange = e => { take([...e.target.files]); e.target.value = '' }; $('#pick').onclick = () => $('#file').click()
document.querySelectorAll('[data-sample]').forEach(b => { b.onclick = () => sample(b.dataset.sample) })
tools = (await (await fetch('tools.json', { cache: 'no-store' })).json()).tools; files(); start(tools[0])
