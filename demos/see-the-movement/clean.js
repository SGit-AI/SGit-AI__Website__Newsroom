/* What a tool saves is looked at before it is kept. The label is only a claim, so we read the bytes. Apache 2.0.
   A web page is built again from a short list of parts, and gets a rule that lets it call nobody. A picture is drawn again. */
const TAGS = new Set('MAIN SECTION ARTICLE HEADER FOOTER DIV SPAN H1 H2 H3 H4 P UL OL LI B STRONG I EM SMALL CODE PRE BLOCKQUOTE BR HR FIGURE FIGCAPTION IMG TABLE THEAD TBODY TR TH TD'.split(' '))
const PIC = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/, RULE = "default-src 'none'; img-src data:; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'"
const bad = why => { throw Error(why) }
const starts = (b, s, at = 0) => [...s].every((c, i) => b[at + i] === c.charCodeAt(0))
const KIND = {
  'image/jpeg': b => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  'image/png': b => starts(b, '\x89PNG\r\n\x1a\n'),
  'image/webp': b => starts(b, 'RIFF') && starts(b, 'WEBP', 8),
  'audio/wav': b => starts(b, 'RIFF') && starts(b, 'WAVE', 8),
  'video/webm': b => starts(b, '\x1a\x45\xdf\xa3'),
  'video/mp4': b => starts(b, 'ftyp', 4)
}
const text = bytes => { let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(bytes) } catch { bad('it isn\'t text') } if (t.includes('\0')) bad('it isn\'t text'); return t }
const utf8 = t => new TextEncoder().encode(t).buffer
function page (bytes) {
  const from = new DOMParser().parseFromString(text(bytes), 'text/html'), to = document.implementation.createHTMLDocument('')     // neither of the two runs code or loads files
  const css = [...from.querySelectorAll('style')].map(s => s.textContent).join('\n')
  if (/url|@import|image-set|src\s*\(|\\|</i.test(css)) bad('its style asks for a file')
  const copy = (a, b) => { for (const n of a.childNodes) {
    if (n.nodeType === 3) b.append(n.data)
    if (n.nodeType !== 1 || n.localName === 'style' || n.localName === 'title' || n.localName === 'meta') continue
    if (n.namespaceURI !== 'http://www.w3.org/1999/xhtml' || !TAGS.has(n.tagName)) bad('it has a part that a saved page may not have: ' + n.localName.slice(0, 20))
    const e = to.createElement(n.localName); if (/^[\w -]+$/.test(n.className)) e.className = n.className
    if (n.localName === 'img') { const s = n.getAttribute('src') || ''; if (!PIC.test(s)) bad('it has a picture that isn\'t inside the page'); e.setAttribute('src', s); e.setAttribute('alt', n.getAttribute('alt') || '') }
    copy(n, e); b.append(e)
  } }
  copy(from.head, to.body); copy(from.body, to.body); to.title = from.title.slice(0, 200)
  return utf8('<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + RULE + '"><meta name="viewport" content="width=device-width"><title>' + to.querySelector('title').innerHTML + '</title><style>' + css + '</style></head><body>' + to.body.innerHTML + '</body></html>')
}
async function picture (bytes, type) {
  const i = await createImageBitmap(new Blob([bytes], { type })).catch(() => bad('the picture can\'t be read')), c = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }); c.getContext('2d').drawImage(i, 0, 0)
  const b = await new Promise(y => c.toBlob(y, type, .92)); return b?.type === type ? b.arrayBuffer() : bad('the picture can\'t be drawn again')
}
/* gives back the bytes to keep, or says why not */
export async function clean (type, bytes) {
  if (type === 'text/html') return page(bytes)
  if (type === 'application/json') { try { return utf8(JSON.stringify(JSON.parse(text(bytes)), null, 1)) } catch { bad('it isn\'t JSON') } }
  if (type.startsWith('text/')) return utf8(text(bytes))
  if (!KIND[type] || !KIND[type](new Uint8Array(bytes))) bad('the file isn\'t what its label says')
  return type.startsWith('image/') ? picture(bytes, type) : bytes
}
