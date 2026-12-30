// app.js: looks inside a skill picture. Copyright 2026 Dinis Cruz. Apache 2.0.
import * as P from './parcel.js'
const E = (t, o = {}, ...k) => { const e = document.createElement(t); for (const [a, b] of Object.entries(o)) a.startsWith('on') ? e.addEventListener(a.slice(2), b) : b != null && e.setAttribute(a, b); e.append(...k.flat().filter(x => x != null)); return e }
const id = x => document.getElementById(x), TD = new TextDecoder(), say = t => { id('s1').textContent = t }
let KEY = ''
async function tree (files) { const n = files.slice().sort((a, b) => a.name < b.name ? -1 : 1); let s = ''; for (const f of n) s += `${await P.sha(f.data)}  ${f.name}\n`; return P.sha(new TextEncoder().encode(s)) }
export async function inside (bytes) {                       // gives { card, review, skill, step, key, problems }
  const p = await P.open(bytes); if (!p) return null; const problems = [...p.problems], get = async n => { const f = p.files.find(f => f.name === n); return f && f.state === 'same' ? f.take() : null }, json = async n => { try { return JSON.parse(TD.decode(await get(n))) } catch { return null } }
  const card = await json('card.json'); if (!card) return null; const review = await json('review.json'), skill = [], at = `skill/${card.name}/`
  for (const f of p.files) if (f.name.startsWith(at) && f.state === 'same') skill.push({ name: f.name.slice(at.length), data: await f.take() })
  if (await tree(skill) !== card.tree) problems.push('The files are not the ones on the card.')
  if (!review || review.tree !== card.tree || await P.sha(await get('review.json')) !== card.reviews?.[0]?.sha256) problems.push('The review is not the one on the card, or it is of other files.')
  return { card, review, skill, step: p.steps[0].step, key: p.steps[0].fingerprint, problems }
}
const S = x => String(x ?? '')
async function show (bytes) {
  id('out').replaceChildren(); let r; try { r = await inside(bytes) } catch (e) { return say(S(e.message)) }
  if (!r) return say('There is no skill in this picture. If somebody sent it as a photo, ask for it as a file.')
  const list = (t, a) => a?.length ? [E('h3', {}, t), E('ul', {}, a.map(x => E('li', {}, S(x.what), ' ', E('code', {}, S(x.where)), x.matters ? E('span', { class: 'small' }, ' ' + S(x.matters)) : null)))] : []
  say(r.problems.length ? `${S(r.card.name)}: do not install this one. It is not as it was signed.` : `${S(r.card.name)}: the files, the review and the front are as they were signed.`)
  id('out').append(r.problems.length ? E('ul', { class: 'cmp' }, r.problems.map(x => E('li', {}, x))) : '',
    E('dl', { class: 'facts' }, [['Version', r.card.version], ['From', r.card.source], ['Licence', r.card.licence], ['Packed by', `${S(r.step.by)}, ${S(r.step.at).slice(0, 10)}`], ['Key', r.key ? r.key + (r.key === KEY ? ', the one of this page' : ', and this page does not know it') : 'the signature is not right']].flatMap(([a, b]) => [E('dt', {}, a), E('dd', {}, S(b))])),
    ...(r.review ? [E('h3', {}, 'The review'), E('p', { class: 'small' }, `By ${S(r.review.reviewed_by)}, ${S(r.review.date)}. ${S(r.review.how)}.`), ...list('It uses', r.review.uses), ...list('It asks the agent', r.review.asks_the_agent), ...list('Found', r.review.findings), E('p', { class: 'small' }, S(r.review.limits))] : []),
    E('h3', {}, 'The files'), ...r.skill.map(f => E('details', {}, E('summary', {}, `${f.name}, ${f.data.length} bytes`), E('pre', { class: 'docu', tabindex: '0' }, TD.decode(f.data)))))
  id('two').scrollIntoView({ behavior: 'smooth' })
}
id('rf').addEventListener('change', async e => { const f = e.target.files[0]; if (f) await show(new Uint8Array(await f.arrayBuffer())); e.target.value = '' })
const J = await (await fetch('skills/index.json')).json(); KEY = J.key; id('key').textContent = KEY
id('grid').replaceChildren(...J.skills.map(s => E('article', { class: 'sk' }, E('a', { href: `skills/${s.name}.png`, download: '' }, E('img', { src: `thumbs/${s.name}.webp`, alt: `The front of the picture of ${s.name}`, width: 540, height: s.thumb, loading: 'lazy' })), E('b', {}, s.name), E('span', {}, `by ${s.by}. ${s.programs.length ? s.programs.length + (s.programs.length > 1 ? ' programs' : ' program') : 'No programs'}, ${Math.round(s.size / 1024)} KB`), E('p', { class: 'row' }, E('a', { class: 'btn', href: `skills/${s.name}.png`, download: '' }, 'Download'), E('button', { type: 'button', class: 'lk', onclick: async () => { say('Opening.'); await show(new Uint8Array(await (await fetch(`skills/${s.name}.png`)).arrayBuffer())) } }, 'Look inside')))))
