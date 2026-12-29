const host = document.getElementById('proto'), root = host.attachShadow({ mode: 'open' })
const logo = document.getElementById('logo').innerHTML
root.innerHTML = (await (await fetch('site.html.txt')).text()).replace('LOGO', logo).replaceAll('IMG/', '')
const all = s => [...root.querySelectorAll(s)], bar = document.getElementById('addr')
const NAMES = { home: '', open: 'open/', people: 'people/', agents: 'agents/', prices: 'prices/' }
const T = [['Drop files or a folder here', 'or choose them, or paste'], ['Type a password or a code', 'It is drawn in the picture. Nothing goes to us'], ['Write a letter to one person', 'Choose somebody from People first'], ['Drop your slides, pictures and notes', 'We make the front, and you can change it'], ['Drop the document that you agree to', 'You choose which identity signs it']]
const go = n => { n = NAMES[n] === undefined ? 'home' : n; all('.pagex').forEach(p => p.classList.toggle('on', p.dataset.p === n)); all('nav button').forEach(b => b.classList.toggle('on', b.dataset.go === n)); bar.textContent = 'send.sgit.ai/' + NAMES[n]; host.scrollTop = 0; host.dataset.page = n }
const tab = i => { all('.tabs button').forEach((b, k) => b.classList.toggle('on', k === i)); const d = root.querySelector('.drop'); d.children[0].textContent = T[i][0]; d.children[1].textContent = T[i][1] }
root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.go) go(b.dataset.go); else if (b.dataset.t) tab(+b.dataset.t) })
document.querySelectorAll('[data-size]').forEach(b => b.addEventListener('click', () => { host.classList.toggle('phone', b.dataset.size === 'phone'); document.querySelectorAll('[data-size]').forEach(x => x.setAttribute('aria-pressed', x === b)) }))
tab(0); go(location.hash.slice(1) || 'home')
