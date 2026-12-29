// label.js: draws the label of a parcel on a canvas. Copyright 2026 Dinis Cruz. Apache 2.0.
const W = 1200, P = 70, F = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', INK = '#14212B', TEAL = '#0F766E', SOFT = '#5F5B53', COL = { made: '#1F4E79', approved: TEAL, 'not approved': '#A33B20', note: '#7A5B12' }
const size = n => n < 1e3 ? n + ' bytes' : n < 1e6 ? Math.round(n / 1e3) + ' KB' : (n / 1e6).toFixed(1) + ' MB', WORD = { made: 'Made', approved: 'Approved', 'not approved': 'Not approved', note: 'Note' }
function wrap (g, t, w, max) {
  const out = []; for (const par of t.split('\n')) { let l = ''; for (let x of par.split(/\s+/)) { while (g.measureText(x).width > w) { let k = x.length; while (k > 1 && g.measureText(x.slice(0, k)).width > w) k--; if (l) { out.push(l); l = '' } out.push(x.slice(0, k)); x = x.slice(k) } if (l && g.measureText(l + ' ' + x).width > w) { out.push(l); l = x } else l = l ? l + ' ' + x : x } out.push(l) }
  if (out.length > max) { out.length = max; out[max - 1] = out[max - 1].replace(/.{0,2}$/, '') + '…' } return out
}
const clip = (g, t, w) => { if (g.measureText(t).width <= w) return t; while (t && g.measureText(t + '…').width > w) t = t.slice(0, -1); return t + '…' }
export async function drawLabel (steps, coverBytes, prints) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), one = steps[0], A = [], w = W - 2 * P; let y = 0, cover = null
  if (coverBytes) cover = await createImageBitmap(new Blob([coverBytes], { type: 'image/jpeg' }))
  const text = (t, x, font, col, lh, ww = w, max = 9) => { g.font = font; for (const l of wrap(g, t, ww, max)) { const Y = y; A.push(() => { g.font = font; g.fillStyle = col; g.textBaseline = 'top'; g.fillText(l, x, Y) }); y += lh } }
  if (cover) { const h = Math.min(560, Math.round(W * cover.height / cover.width)); A.push(() => { const s = Math.max(W / cover.width, h / cover.height); g.save(); g.beginPath(); g.rect(0, 0, W, h); g.clip(); g.drawImage(cover, (W - cover.width * s) / 2, (h - cover.height * s) / 2, cover.width * s, cover.height * s); g.restore() }); y = h + 46 } else { A.push(() => { g.fillStyle = TEAL; g.fillRect(0, 0, W, 18) }); y = 70 }
  text(one.title, P, `800 64px ${F}`, INK, 74, w, 3); y += 12; if (one.message) { text(one.message, P, `34px ${F}`, INK, 46, w, 8); y += 14 }
  const n = one.files.length, total = one.files.reduce((s, f) => s + f.size, 0), top = y; y += 26
  text(`Inside: ${n} ${n === 1 ? 'file' : 'files'}, ${size(total)}`, P + 30, `700 32px ${F}`, TEAL, 46, w - 60, 1)
  for (const f of one.files.slice(0, 6)) { const Y = y; A.push(() => { g.textBaseline = 'top'; g.font = `30px ${F}`; g.fillStyle = INK; g.fillText(clip(g, f.name, w - 260), P + 30, Y); g.fillStyle = SOFT; g.textAlign = 'right'; g.fillText(size(f.size), W - P - 30, Y); g.textAlign = 'left' }); y += 42 }
  if (n > 6) text(`and ${n - 6} more`, P + 30, `30px ${F}`, SOFT, 42); y += 18; const bh = y - top; A.unshift(() => { g.fillStyle = '#E6F2EF'; g.beginPath(); g.roundRect(P, top, w, bh, 18); g.fill() }); y += 34
  const shown = steps.length > 7 ? [steps[0], null, ...steps.slice(-5)] : steps
  for (const s of shown) {
    if (!s) { text(`${steps.length - 6} more steps`, P, `28px ${F}`, SOFT, 50); continue }
    const Y = y, col = COL[s.kind]; A.push(() => { g.textBaseline = 'top'; g.font = `800 26px ${F}`; const t = WORD[s.kind].toUpperCase(), tw = g.measureText(t).width; g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.roundRect(P + 2, Y, tw + 40, 50, 10); g.stroke(); g.fillStyle = col; g.fillText(t, P + 22, Y + 12); g.font = `600 30px ${F}`; g.fillStyle = INK; g.fillText(clip(g, `${s.by || 'No name'}, ${s.at.slice(0, 10)}`, w - tw - 70), P + tw + 62, Y + 9) }); y += 60
    if (s.step > 1 && s.message) text(s.message, P, `28px ${F}`, INK, 38, w, 3); text('Key ' + prints[s.step - 1], P, `24px ui-monospace, Menlo, Consolas, monospace`, SOFT, 48, w, 1)
  }
  y += 14; const foot = y; y += 30; const ft = y; y += 122
  c.width = W; c.height = y; g.fillStyle = '#FFFDF8'; g.fillRect(0, 0, W, y); A.forEach(f => f())
  g.fillStyle = INK; g.fillRect(0, foot, W, y - foot); g.textBaseline = 'top'; g.fillStyle = '#fff'; g.font = `700 32px ${F}`; g.fillText('The files are in this picture. It is also a ZIP.', P, ft); g.font = `28px ${F}`; g.fillStyle = '#CFE3DF'; g.fillText('Send it as a file. Open it with any ZIP program, or check it at', P, ft + 42); g.fillStyle = '#fff'; g.fillText('newsroom.sgit.ai/demos/picture-parcel', P, ft + 76)
  return new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/png'))).arrayBuffer())
}
