const host = document.getElementById('proto'), root = host.attachShadow({ mode: 'open' })
const logo = document.getElementById('logo').innerHTML
root.innerHTML = (await (await fetch('site.html.txt')).text()).replace('LOGO', logo).replaceAll('IMG/', '')
const all = s => [...root.querySelectorAll(s)], one = s => root.querySelector(s), bar = document.getElementById('addr')
const NAMES = { home: '', open: 'open/', people: 'people/', agents: 'agents/', prices: 'prices/' }
const go = n => { n = NAMES[n] === undefined ? 'home' : n; all('.pagex').forEach(p => p.classList.toggle('on', p.dataset.p === n)); all('nav button').forEach(b => b.classList.toggle('on', b.dataset.go === n)); bar.textContent = 'send.sgit.ai/' + NAMES[n]; host.scrollTop = 0; host.dataset.page = n }
// four things to send, and what is added to each one. k: one person, s: signed, x: it explains itself, a: ask for a yes
const E = [
  { t: 'Photos of the boat', on: '', img: 'photo.webp', d: ['Drop files or a folder here', '3 photos, 4 MB'], from: 'Ana', x: ['Three photos, from Sunday', 'Press one to see it large. You can save all of them.'], q: ['Can we print the second one?', 'Yes', 'No'] },
  { t: 'The door code for Friday', on: 'k', img: 'secret.webp', d: ['Type a password or a code', 'It is encrypted before it is drawn'], from: 'Ana', x: ['A code for one door', 'It works on Friday, from 18:00.'], q: ['Did it work?', 'Yes', 'No'] },
  { t: 'Quote for the new sails', on: 'ksa', img: 'quote.webp', d: ['Drop the document here', 'quote.pdf, 180 KB'], from: 'Ana, at work', x: ['Two sails, ready in March', 'The quote and the drawings are inside.'], q: ['Do you agree with this quote?', 'I agree', 'Not yet'] },
  { t: 'Harbour festival, version 7', on: 'sxa', img: 'photo.webp', d: ['Your agent sends this one', '8 files and a summary'], from: 'The festival agent', x: ['We are on time. Three of four permits are here.', 'Slides, notes and photos are inside.'], q: ['If it rains, where do we go?', 'The tent', 'The fish hall'] }]
let now = 0, on = new Set()
const mk = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e }
const draw = () => {
  const e = E[now], has = k => on.has(k); all('.try button').forEach((b, i) => b.classList.toggle('on', i === now)); all('.add button').forEach(b => b.setAttribute('aria-pressed', has(b.dataset.o)))
  one('.drop b').textContent = e.d[0]; one('.drop span').textContent = e.d[1]; one('.pf').textContent = has('k') ? 'Only for Rui' : 'For whoever has it'; one('.ph').textContent = e.t; one('.pa').style.backgroundImage = `url(${e.img})`
  one('.px').replaceChildren(...has('x') ? [mk('b', e.x[0]), e.x[1]] : []); one('.pq').replaceChildren(...has('a') ? [mk('b', e.q[0]), mk('span', e.q[1], 'pill'), mk('span', e.q[2], 'pill')] : []); one('.ps').replaceChildren(...has('s') ? [mk('b', 'Signed: ' + e.from), 'Ask for this number: 4f2a 91c0 77de'] : [])
  const A = [['Who is it from?', has('s'), `${e.from}. You compared the number on 3 December.`, 'It does not say. Ask the person who sent it.'], ['Was it changed?', has('s'), 'No, it is as it was signed.', 'Nobody signed it, so we can not tell you.'], ['Who can open it?', has('k'), 'Only you, with your key.', 'Whoever has the picture.'], ['What do I do with it?', has('x') || has('a'), has('a') ? `It asks you something: “${e.q[0]}”` : e.x[0] + '.', 'Look at it, or save it.']]
  one('.ans').replaceChildren(...A.map(([q, y, a, n]) => { const d = mk('div', '', y ? 'y' : ''); d.append(mk('b', q), y ? a.replace(/\.\.$/, '.') : n); return d }))
}
const pick = i => { now = i; on = new Set(E[i].on); draw() }
const C = [
  ['Harbour festival, version 7', [['', '✓', 'From the festival agent', 'You swapped keys on 3 December, and you compared the number.'], ['', '✓', 'Not changed', 'It is as it was when the agent signed it.'], ['', '✓', 'For whoever has it', 'It is not locked for one person.'], ['w', '2', 'It needs two answers from you', 'The first: if it rains, where do we go?']], 'Open it', 'Send my answers back'],
  ['Harbour festival, version 7', [['w', '?', 'From a key that we do not know', 'It says "the festival agent". Everybody can write a name. Ask for the number: 4f2a 91c0 77de.'], ['', '✓', 'Not changed', 'It is as it was when that key signed it.'], ['', '✓', 'For whoever has it', 'It is not locked for one person.'], ['w', '!', 'It asks for two answers', 'Compare the number first, and then answer.']], 'Look at it, in a closed frame', 'I compared the number'],
  ['This one is not as it was signed', [['n', '×', 'Something was changed', 'The slides are not the ones that were signed.'], ['w', '?', 'We can not say who changed it', 'It can be a chat that made it smaller, or somebody.'], ['n', '×', 'We did not open it', 'Nothing in it has run.'], ['w', '→', 'What to do', 'Ask for it again, as a file, from the person that you know.']], '', 'Copy a message to ask for it']]
const show = i => { all('.cases button').forEach((b, k) => b.classList.toggle('on', k === i)); const [t, l, o, b] = C[i], w = mk('div', '', 'who'); if (o) w.append(mk('button', o, 'b')); w.append(mk('button', b, 'b o')); one('.vw').replaceChildren(mk('h3', t), ...l.map(([c, s, h, p]) => { const d = mk('div', '', 'l ' + c), r = mk('div'); r.append(mk('b', h), mk('p', p)); d.append(mk('i', s), r); return d }), w) }
root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.go) go(d.go); else if (d.e) pick(+d.e); else if (d.c) show(+d.c); else if (d.o) { on.has(d.o) ? on.delete(d.o) : on.add(d.o); draw() } })
document.querySelectorAll('[data-size]').forEach(b => b.addEventListener('click', () => { host.classList.toggle('phone', b.dataset.size === 'phone'); document.querySelectorAll('[data-size]').forEach(x => x.setAttribute('aria-pressed', x === b)) }))
pick(2); show(0); go(location.hash.slice(1) || 'home')
