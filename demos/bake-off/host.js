/* The page brings three models, checks their fingerprints, and gives them to a tool that has no connection. Apache 2.0.
   The frame is the one of the toolbox (demos/tool-box), with two doors open for the model: WebAssembly, and blobs that the tool made itself. */
import { clean } from './clean.js'
const $ = s => document.querySelector(s), el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e }
const RULE = "default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'unsafe-inline'; img-src data: blob:; media-src blob:; connect-src blob:; frame-src 'none'; form-action 'none'; base-uri 'none'"
const META = '<meta http-equiv="Content-Security-Policy" content="' + RULE + '">', STRICT = META.replace('">', "; require-trusted-types-for 'script'; trusted-types 'none'\">")
const PRELUDE = String.raw`(()=>{const W=window,gone=(o,k)=>{try{Object.defineProperty(o,k,{value:undefined,writable:false,configurable:false})}catch(e){}}
for(const k of ['RTCPeerConnection','webkitRTCPeerConnection','RTCDataChannel','WebTransport','XSLTProcessor'])gone(W,k)
for(const k of ['setHTML','setHTMLUnsafe'])for(const o of [Element.prototype,ShadowRoot.prototype])gone(o,k)
for(const k of ['parseHTML','parseHTMLUnsafe'])gone(Document,k)
const no=/^(?:.*:)?(iframe|frame|frameset|object|embed|portal|fencedframe|link|meta|base)$/i,D=Document.prototype
for(const [k,n] of [['createElement',0],['createElementNS',1]]){const f=D[k],call=Function.prototype.call.bind(f),S=String,test=RegExp.prototype.exec.bind(no);Object.defineProperty(D,k,{writable:false,configurable:false,value:function(...a){a[n]=S(a[n]);if(test(a[n]))throw new TypeError('A tool can\'t make this element');return call(this,...a)}})}
})()
;(()=>{let port,open=null,model=null,wait=[],mwait=null;const T={onOpen(f){open=f;wait.splice(0).forEach(x=>f(x))},onModel(f){model=f;if(mwait)f(mwait)},async save(name,blob){port.postMessage({say:'save',name,type:blob.type,bytes:await blob.arrayBuffer()})},note(text){port.postMessage({say:'note',text:String(text)})}};
Object.defineProperty(window,'tool',{value:Object.freeze(T)});
addEventListener('message',e=>{if(port||!e.ports[0])return;port=e.ports[0];port.onmessage=m=>{if(m.data.models){const x={wasm:m.data.wasm,models:m.data.models};return model?model(x):mwait=x}const files=m.data.files.map(f=>({name:f.name,type:f.type,blob:new Blob([f.bytes],{type:f.type})}));open?open(files):wait.push(files)};port.postMessage({say:'ready'})});
parent.postMessage('loaded','*')})()`
const TOOL = '72a2a6f0df8a17277da2a8a83fcc4ab8675d96bdc48830bfbf9022d91119d24d'          // the licence of the tool is for this file only
const SAVES = ['application/json'], MAX = 30 * 1048576
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), sum = async b => hex(await crypto.subtle.digest('SHA-256', b))
const inJs = s => JSON.stringify(s).replace(/</g, '\\u003c'), say = (t, c = '') => { $('#say').textContent = t; $('#say').className = 'say ' + c }
const size = n => n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1) + ' MB'
let port = null, starting = null, ready = false
async function bring () {
  const list = (await (await fetch('model.json', { cache: 'no-store' })).json()).files, got = {}; let done = 0; const total = list.reduce((n, f) => n + f.bytes, 0)
  await Promise.all(list.map(async f => {
    const r = await fetch(f.url, { credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => null); if (!r?.ok) throw Error('The model didn\'t arrive. Are you online?')
    const b = await r.arrayBuffer(); if (await sum(b) !== f.sha256) throw Error('The file "' + f.role + '" is not the one that we checked, so we don\'t use it.')
    got[f.role] = b; done += f.bytes; say('Bringing the model: ' + size(done) + ' of ' + size(total))
  })); return got
}
async function start () {
  const [got, src] = await Promise.all([bring(), fetch('tool.html.txt', { cache: 'no-store' }).then(r => r.arrayBuffer())])
  if (await sum(src) !== TOOL) throw Error('This tool is not the file that has the licence, so it doesn\'t start.')
  const text = b => new TextDecoder().decode(b), script = s => '<script>' + s + '<\/script>'
  const inner = '<!doctype html><html lang="en"><head><meta charset="utf-8">' + STRICT + script(PRELUDE) + script('var exports={},module={exports};') + script(text(got.library)) + script(text(got.loader)) + '</head><body>' + text(src) + '</body></html>'
  const outer = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Our frame</title>' + META + '<style>html,body,iframe{margin:0;width:100%;height:100%;border:0;display:block}</style></head><body><script>const i=document.createElement("iframe");i.title="The tool";i.setAttribute("sandbox","allow-scripts");i.setAttribute("allow","");i.srcdoc=' + inJs(inner) + ';document.body.append(i);addEventListener("message",e=>{if(e.source===i.contentWindow&&e.data==="loaded")parent.postMessage("loaded","*");else if(e.source===parent&&e.data==="port")i.contentWindow.postMessage("port","*",e.ports)})<\/script></body></html>'
  const f = el('iframe', { title: 'Bake-off', srcdoc: outer }); f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('allow', ''); f.referrerPolicy = 'no-referrer'
  await new Promise(y => { const go = e => { if (e.source !== f.contentWindow || e.data !== 'loaded') return; removeEventListener('message', go); const c = new MessageChannel(); port = c.port1; port.onmessage = m => hear(m.data); f.contentWindow.postMessage('port', '*', [c.port2]); const models = { lite: got.lite, full: got.full, heavy: got.heavy }; port.postMessage({ models, wasm: got.wasm }, [got.wasm, ...Object.values(models)]); y() }; addEventListener('message', go); $('#stage').replaceChildren(f) })
  ready = true; $('#load').hidden = true
}
const begin = () => starting ??= start().catch(e => { starting = null; say(e.message, 'bad'); throw e })
async function hear (d) {
  if (!d || typeof d !== 'object') return
  if (d.say === 'note') return say(String(d.text).slice(0, 200))
  if (d.say !== 'save') return
  if (!SAVES.includes(d.type) || !(d.bytes instanceof ArrayBuffer) || d.bytes.byteLength > MAX) return say('The tool tried to save something that its policy doesn\'t allow, so it was refused.', 'bad')
  let bytes; try { bytes = await clean(d.type, d.bytes) } catch (e) { return say('The tool tried to save a file that we don\'t keep: ' + e.message + '.', 'bad') }
  const name = 'bake-off-results.json', url = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' }))
  $('#files').prepend(el('div', { className: 'f' }, el('span', { textContent: name + ', ' + size(bytes.byteLength) }), el('a', { className: 'btn', href: url, download: name, textContent: 'Download' }))); $('#saved').hidden = false; say('Saved below, in this page.', 'good')
}
async function give (list) {
  if (list.some(f => !/^image\//.test(f.type) && f.type !== 'application/json')) return say('It opens pictures, and results from this page.', 'bad')
  if (list.length > 40 || list.some(f => f.bytes.byteLength > MAX)) return say('This page stops at 40 files, and 30 MB for each.', 'bad')
  try { await begin() } catch { return } port.postMessage({ files: list })
}
$('#load').onclick = () => begin().catch(() => {}); $('#pick').onclick = () => $('#file').click()
$('#file').onchange = async e => { const l = [...e.target.files]; e.target.value = ''; if (l.length) give(await Promise.all(l.map(async f => ({ name: f.name, type: f.type, bytes: await f.arrayBuffer() })))) }
$('#ex').onclick = async () => give(await Promise.all(['chair.webp', 'padel.webp'].map(async n => ({ name: n, type: 'image/webp', bytes: await (await fetch(n)).arrayBuffer() }))))
