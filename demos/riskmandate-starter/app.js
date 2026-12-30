// app.js: shows the interview in a closed frame, over the page. Copyright 2026 Dinis Cruz. Apache 2.0.
const id = x => document.getElementById(x)
id('go').addEventListener('click', async () => { if (!id('fr').srcdoc) id('fr').srcdoc = await (await fetch('interview.html.txt')).text(); id('full').hidden = false; document.documentElement.style.overflow = 'hidden'; id('shut').focus() })
id('shut').addEventListener('click', () => { id('full').hidden = true; document.documentElement.style.overflow = ''; id('go').focus() })
