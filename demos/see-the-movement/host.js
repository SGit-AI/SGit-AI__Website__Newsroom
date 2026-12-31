/* The page brings the model, checks its fingerprint, and gives it to a tool that has no connection. Apache 2.0.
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
addEventListener('message',e=>{if(port||!e.ports[0])return;port=e.ports[0];port.onmessage=m=>{if(m.data.model){const x={wasm:m.data.wasm,model:m.data.model};return model?model(x):mwait=x}const files=m.data.files.map(f=>({name:f.name,type:f.type,blob:new Blob([f.bytes],{type:f.type})}));open?open(files):wait.push(files)};port.postMessage({say:'ready'})});
parent.postMessage('loaded','*')})()`
const TOOL = 'bae86c2531515f0b68886343e8d1a1eb040bce0977338a59e0e2057c80f83aa6'          // the licence of the tool is for this file only
const SAVES = ['text/html', 'application/json'], MAX = 200 * 1048576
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
  const f = el('iframe', { title: 'Movement', srcdoc: outer }); f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('allow', ''); f.referrerPolicy = 'no-referrer'
  await new Promise(y => { const go = e => { if (e.source !== f.contentWindow || e.data !== 'loaded') return; removeEventListener('message', go); const c = new MessageChannel(); port = c.port1; port.onmessage = m => hear(m.data); f.contentWindow.postMessage('port', '*', [c.port2]); port.postMessage({ model: got.model, wasm: got.wasm }, [got.model, got.wasm]); y() }; addEventListener('message', go); $('#stage').replaceChildren(f) })
  ready = true; $('#load').hidden = true
}
const begin = () => starting ??= start().catch(e => { starting = null; say(e.message, 'bad'); throw e })
async function hear (d) {
  if (!d || typeof d !== 'object') return
  if (d.say === 'note') return say(String(d.text).slice(0, 200))
  if (d.say !== 'save') return
  if (!SAVES.includes(d.type) || !(d.bytes instanceof ArrayBuffer) || d.bytes.byteLength > MAX) return say('The tool tried to save something that its policy doesn\'t allow, so it was refused.', 'bad')
  let bytes; try { bytes = await clean(d.type, d.bytes) } catch (e) { return say('The tool tried to save a file that we don\'t keep: ' + e.message + '.', 'bad') }
  const name = d.type === 'text/html' ? 'movement-report.html' : 'movement-numbers.json', url = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' }))
  $('#files').prepend(el('div', { className: 'f' }, el('span', { textContent: name + ', ' + size(bytes.byteLength) }), el('a', { className: 'btn', href: url, download: name, textContent: 'Download' }))); $('#saved').hidden = false; say('Saved below, in this page.', 'good')
}
async function give (name, type, bytes) {
  if (!/^(image|video)\//.test(type)) return say('It opens a video or a picture.', 'bad')
  if (bytes.byteLength > MAX) return say('This page stops at 200 MB. Cut the video, or use a smaller one.', 'bad')
  try { await begin() } catch { return } port.postMessage({ files: [{ name, type, bytes }] })
}
$('#load').onclick = () => begin().catch(() => {}); $('#pick').onclick = () => $('#file').click()
$('#file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) give(f.name, f.type, await f.arrayBuffer()) }
document.querySelectorAll('[data-ex]').forEach(b => { b.onclick = async () => { const n = b.dataset.ex; give(n, n.endsWith('.webm') ? 'video/webm' : 'image/webp', await (await fetch(n)).arrayBuffer()) } })
