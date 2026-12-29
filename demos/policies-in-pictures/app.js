import * as V from './view.js'
const $ = i => document.getElementById(i), el = (t, x, c) => { const e = document.createElement(t); if (x != null) e.textContent = x; if (c) e.className = c; return e }
const say = (i, t, c = '') => { $(i).textContent = t; $(i).className = 'say ' + c }, size = n => n < 1e3 ? n + ' bytes' : Math.round(n / 1e3) + ' KB'
const save = (data, name, text) => { const a = el('a', text, 'btn'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/octet-stream' })); a.download = name.split(/[\\/]/).pop(); return a }
let now = null, list = null
const part = n => { const p = now.parts.find(p => p.name === n); return p ? JSON.parse(new TextDecoder().decode(p.data)) : null }
const send = () => { if (now) $('app').contentWindow.postMessage({ type: 'parts', title: now.parcel.steps[0].step.title, parts: now.parts.map(p => p.locked ? { locked: true, readers: p.readers } : { locked: false, name: p.name, data: p.data }) }, '*') }
addEventListener('message', e => { if (e.source === $('app').contentWindow && e.data?.type === 'ready') send() })
async function show (b, name) {
  now = null; $('stage').hidden = true; $('who').replaceChildren(); $('sv').replaceChildren(); say('s1', 'Looking'); say('s2', ''); $('two').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  let o; try { o = await V.open(b) } catch (e) { return say('s1', e.message, 'bad') }
  if (!o) return say('s1', 'There are no files of this kind in the picture. If it came through a chat, ask for it again as a file.', 'bad')
  if (!o.parcel.whole) return say('s1', 'Not opened, because something is not as it was signed. ' + o.parcel.problems.slice(0, 3).join(' '), 'bad')
  if (!o.view) return say('s1', 'This is a picture parcel without a viewer.', 'bad')
  now = o; const s = o.parcel.steps[0], ours = list && s.fingerprint === list.key; say('s1', `${s.step.title}: not changed since it was signed.`, 'good')
  $('who').append(el('p', ours ? `Key ${s.fingerprint}. It is the key of the sixteen pictures on this page.` : `Key ${s.fingerprint}. It is not the key of the pictures on this page. Compare it with the person who sent it.`, 'small'))
  $('sv').append(save(b, name, 'Save the picture')); $('cb').hidden = !part('SOURCE.json')
  $('files').replaceChildren(...o.parts.filter(p => !p.locked).map(p => { const d = el('div', null, 'f'); d.append(el('span', `${p.name}, ${size(p.data.length)}`), save(p.data, p.name, 'Save')); return d }))
  $('stage').hidden = false; const old = $('app'), f = el('iframe'); f.id = 'app'; f.title = old.title; f.setAttribute('sandbox', 'allow-scripts'); f.srcdoc = V.closed(o.app || ''); old.replaceWith(f)
}
const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort())
$('cb').onclick = async () => {
  const o = now, slug = String(part('vault.json')?.slug || ''); if (!/^[a-z0-9-]{1,60}$/.test(slug)) return say('s2', 'This picture does not say which policy it is.', 'bad'); say('s2', 'Asking riskmandate.ai')
  try {
    const get = async n => { const r = await fetch(`https://riskmandate.ai/vaults/${slug}/data/${n}.json`, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) throw Error(); return r.json() }
    const [m, d] = await Promise.all([get('mandate'), get('delta')]); if (o !== now) return
    const M = part('data/mandate.json'), D = part('data/delta.json'), out = []
    if (!same(m.want, M.want) || !same(m.do_not_want, M.do_not_want)) out.push('the mandate'); if (!same(d.excess, D.excess) || !same(d.aligned, D.aligned) || !same(d.unbounded_excess, D.unbounded_excess)) out.push('the delta'); if (d.grant_version !== D.grant_version) out.push(`the version of the grant (${d.grant_version} there, ${D.grant_version} here)`)
    say('s2', out.length ? `Different now on riskmandate.ai: ${out.join(', ')}. Get a new picture.` : 'Yes: the mandate, the delta and the version of the grant are the same there now.', out.length ? 'bad' : 'good')
  } catch { say('s2', 'riskmandate.ai did not answer, so this is not checked.', 'bad') }
}
$('rb').onclick = () => $('rf').click(); $('rf').onchange = async () => { const f = $('rf').files[0]; if (f) show(new Uint8Array(await f.arrayBuffer()), f.name); $('rf').value = '' }
list = await (await fetch('policies/index.json')).json()
$('grid').replaceChildren(...list.policies.map(p => { const b = el('button', null, 'pcard'), i = el('img'); b.type = 'button'; i.src = `thumbs/${p.slug}.webp`; i.loading = 'lazy'; i.width = 432; i.height = 440; i.alt = ''; b.append(i, el('b', p.name), el('span', `${p.can} it can do, ${p.not_asked} not asked for`)); b.onclick = async () => { try { const r = await fetch(`policies/${p.slug}.png`); if (!r.ok) throw Error(); show(new Uint8Array(await r.arrayBuffer()), p.slug + '.png') } catch { say('s1', 'The picture did not load. Try again.', 'bad') } }; return b }))
if (list.policies.some(p => p.slug === location.hash.slice(1))) $('grid').children[list.policies.findIndex(p => p.slug === location.hash.slice(1))].click()
