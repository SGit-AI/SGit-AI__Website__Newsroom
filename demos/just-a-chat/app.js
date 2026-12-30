// Apache-2.0. Copies a picture or some words. Sends nothing.
const say = (b, t) => { const p = b.closest('.row').nextElementSibling; p.textContent = t }
for (const b of document.querySelectorAll('.cp')) b.addEventListener('click', async () => {
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': fetch(b.dataset.src).then(r => { if (!r.ok) throw new Error('no file'); return r.blob() }) })])
    say(b, 'Copied. Paste it in a new chat.')
  } catch { say(b, 'Your browser did not let us copy it. Save the file, and add it with the + of the app.') }
})
for (const b of document.querySelectorAll('.ct')) b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(document.getElementById(b.dataset.from).textContent); say(b, 'Copied.') } catch { say(b, 'Your browser did not let us copy. Please select the words.') }
})
