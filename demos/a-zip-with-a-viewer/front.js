// front.js: draws the front of a picture that has files in it. Copyright 2026 Dinis Cruz. Apache 2.0.
const F = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', W = 1080, P = 60
function wrap (g, t, w, max) {
  const out = []; for (const par of String(t).split('\n')) { let l = ''; for (let x of par.split(/\s+/)) { while (x.length > 1 && g.measureText(x).width > w) { let k = x.length; while (k > 1 && g.measureText(x.slice(0, k)).width > w) k--; if (l) { out.push(l); l = '' } out.push(x.slice(0, k)); x = x.slice(k) } if (l && g.measureText(l + ' ' + x).width > w) { out.push(l); l = x } else l = l ? l + ' ' + x : x } out.push(l) }
  if (out.length > max) { out.length = max; out[max - 1] = out[max - 1].slice(0, -1) + '…' } return out
}
// front({ band, side, color, title, meta, say, boxes: [{ title, color, lines }], foot: [first, second, address] }) gives the bytes of a PNG
export async function front (o) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), A = []; let y = 0
  const text = (t, x, font, col, lh, w, max) => { g.font = font; for (const l of wrap(g, t, w, max)) { const Y = y; A.push(() => { g.font = font; g.fillStyle = col; g.fillText(l, x, Y) }); y += lh } }
  A.push(() => { g.fillStyle = o.color; g.fillRect(0, 0, W, 92); g.fillStyle = '#fff'; g.font = `800 32px ${F}`; g.fillText(o.band, P, 30); g.font = `700 28px ${F}`; g.textAlign = 'right'; g.fillText(o.side || '', W - P, 33); g.textAlign = 'left' }); y = 132
  text(o.title, P, `800 62px ${F}`, '#14212B', 70, W - 2 * P, 3); y += 8; text(o.meta, P, `27px ${F}`, '#57534B', 38, W - 2 * P, 2); y += 14; if (o.say) { text(o.say, P, `34px ${F}`, '#14212B', 46, W - 2 * P, 6); y += 18 }
  for (const b of o.boxes) { const top = y; y += 22; text(b.title, P + 28, `800 28px ${F}`, b.color, 42, W - 2 * P - 56, 1); for (const l of b.lines) text(l, P + 28, `29px ${F}`, '#14212B', 40, W - 2 * P - 56, 2); y += 14; const h = y - top; A.unshift(() => { g.beginPath(); g.roundRect(P, top, W - 2 * P, h, 16); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 3; g.strokeStyle = b.color; g.stroke() }); y += 20 }
  y += 12; const f = y; y += 156; c.width = W; c.height = y; g.textBaseline = 'top'; g.fillStyle = '#FFFDF7'; g.fillRect(0, 0, W, y); A.forEach(d => d())
  g.fillStyle = '#13242E'; g.fillRect(0, f, W, 156); g.fillStyle = '#fff'; g.font = `700 29px ${F}`; g.fillText(o.foot[0], P, f + 26); g.font = `25px ${F}`; g.fillStyle = '#CFE3DF'; g.fillText(o.foot[1], P, f + 66); g.fillStyle = '#fff'; g.fillText(o.foot[2], P, f + 100)
  return new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/png'))).arrayBuffer())
}
