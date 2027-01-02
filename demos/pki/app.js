/* app.js: the page as web components. Each one works alone, with person="me" or any other name:
 *   <pki-key person>      your key as a picture and as a link       <pki-write person>   a message for one contact, as a picture
 *   <pki-open person>     the place where a picture goes in         <pki-people person>  who you have, and the number to compare
 *   <pki-desk person>     the four of them                          <pki-refresher person>   how two keys work, with your own keys */
import { person, send, hex, from64 } from './person.js'
import { dragOut } from './vendor/drag.mjs'
import { given, filesIn, mayHold } from './vendor/given.mjs'
import { randomWords } from './vendor/send-friendly.js'

const h = (tag, p = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(p)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v != null && e.setAttribute(k, v); e.append(...kids.filter(k => k != null && k !== false)); return e }
const button = (text, press, cls = '') => h('button', { type: 'button', class: cls, onclick: press }, text)
const say = (el, text, bad) => { el.textContent = text; el.className = `say${bad ? ' bad' : text ? ' good' : ''}` }
const saveAs = f => { const u = URL.createObjectURL(f), a = h('a', { href: u, download: f.name }); a.click(); setTimeout(() => URL.revokeObjectURL(u), 60000) }
const copy = async text => { try { await navigator.clipboard.writeText(text); return true } catch { return false } }

/** A picture that you can drag out, share, copy or save. */
async function shown(file, alt, says) {
    const bytes = new Uint8Array(await file.arrayBuffer()), img = h('img', { src: URL.createObjectURL(file), alt })
    dragOut(img, () => file, { more: () => ({ bytes }) })
    return h('div', { class: 'pic' }, img, h('div', { class: 'row' },
        navigator.canShare?.({ files: [file] }) && button('Share', async () => { try { await navigator.share({ files: [file] }) } catch {} }),
        globalThis.ClipboardItem && navigator.clipboard?.write && button('Copy picture', async () => { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say(says, 'Copied. Paste it in a chat, or on the other page.') } catch { say(says, 'Not copied. Save it.', true) } }),
        button('Save', () => { saveAs(file); say(says, 'Saved.') })))
}

class Part extends HTMLElement {
    connectedCallback() { if (this.on) return; this.on = true; this.who = person(this.getAttribute('person') || 'me'); this.says = h('p', { class: 'say', role: 'status' }); this.wait(); this.who.ready.then(() => { this.build(); this.who.addEventListener('change', () => this.update?.()); this.update?.() }, () => { this.replaceChildren(h('p', { class: 'bad' }, 'This browser could not make a key. Try another browser.')) }) }
    wait() {}
}

customElements.define('pki-key', class extends Part {
    wait() { this.replaceChildren(h('h3', {}, 'Your key'), h('p', { class: 'small' }, 'Making two keys for you. It takes some seconds.')) }
    build() {
        const w = this.who; this.pic = h('div'); this.keep = h('div')
        this.name = h('input', { type: 'text', maxlength: 40, value: w.name, 'aria-label': 'The name on your key', autocomplete: 'off' })
        this.name.addEventListener('change', async () => { try { await w.call(this.name.value); say(this.says, 'Your key has this name now. It is the same key.') } catch (e) { say(this.says, e.message, true) } })
        this.replaceChildren(h('h3', {}, 'Your key'), h('p', { class: 'small' }, 'The open padlock. Give it to everybody: it only locks.'), this.pic, h('label', { class: 'q' }, 'The name on it', this.name),
            h('div', { class: 'row' }, button('Copy a link with my key', async () => say(this.says, await copy(w.link()) ? 'Copied. Whoever opens it can write to you at once.' : 'Not copied. Use the picture.', false), 'go')), this.says, this.keep)
    }
    async update() {
        const w = this.who; if (this.drew !== w.name) { this.drew = w.name; this.pic.replaceChildren(await shown(await w.keyPicture(), `The key of ${w.name}, as a picture of an open padlock`, this.says)) }
        this.keep.replaceChildren(w.kept ? h('p', { class: 'small' }, 'This browser keeps your keys. ', h('button', { type: 'button', class: 'lk', onclick: () => w.forget() }, 'Delete them')) : h('p', { class: 'keep' }, 'Your private key is only in this page now. If you close it, answers to you can\'t be opened. ', button('Keep my keys in this browser', async () => { try { await w.keep() } catch (e) { say(this.says, e.message, true) } })))
    }
})

customElements.define('pki-write', class extends Part {
    build() {
        const w = this.who; this.to = h('select', { 'aria-label': 'Who is it for?' }); this.text = h('textarea', { rows: 3, maxlength: 800, 'aria-label': 'Your message', placeholder: 'Write something' }); this.out = h('div')
        this.make = button('Lock it, and make the picture', async () => {
            if (!this.to.value) return say(this.says, 'You need their key first. Drop it on "Open a picture".', true)
            if (!this.text.value.trim()) return say(this.says, 'Write something first.', true)
            this.make.disabled = true
            try { const to = w.contacts.get(this.to.value), { file, bytes } = await w.write(to.id, this.text.value); this.out.replaceChildren(await shown(file, `A letter for ${to.name}, as a picture of an envelope`, this.says)); say(this.says, `Only ${to.name} can open it: you can't either. ${bytes.toLocaleString('en-GB')} locked bytes, whatever you write. Drag it to them.`) } catch (e) { say(this.says, e.message, true) }
            this.make.disabled = false
        }, 'go')
        this.replaceChildren(h('h3', {}, 'Write to somebody'), this.to, this.text, h('div', { class: 'row' }, button('A made-up password', () => { this.text.value = `The password is ${randomWords(4).join('-')}` }), this.make), this.says, this.out)
    }
    update() { const was = this.to.value, all = [...this.who.contacts.values()]; this.to.replaceChildren(...all.length ? all.map(c => h('option', { value: c.id }, `To ${c.name}${c.compared ? '' : ' (not compared yet)'}`)) : [h('option', { value: '' }, 'Nobody yet. Get a key first')]); const fresh = this.who.last !== this.saw && !(was && this.text.value.trim()) && this.who.last          // never another reader under a message that is written
        this.to.value = fresh || was || all[0]?.id || ''; this.saw = this.who.last }
})

customElements.define('pki-open', class extends Part {
    build() {
        const pick = h('input', { type: 'file', accept: 'image/*' }), zone = h('div', { class: 'zone' }, h('p', {}, 'Drop a key or a letter anywhere on this side'), button('Choose a picture', () => pick.click()), h('p', { class: 'small' }, 'You can paste it here too.'), pick); this.out = h('div', { class: 'got' }); zone.tabIndex = 0
        pick.addEventListener('change', () => { this.take([...pick.files]); pick.value = '' })
        // The whole side of a person takes the picture, and not only the box: on a full page the box can be below the screen.
        const side = this.closest('pki-desk') ?? this, off = () => { side.classList.remove('over'); zone.classList.remove('over') }
        side.addEventListener('dragover', e => { if (mayHold(e.dataTransfer)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; side.classList.add('over'); zone.classList.add('over') } }); side.addEventListener('dragleave', e => { if (!side.contains(e.relatedTarget)) off() })
        side.addEventListener('drop', async e => { e.preventDefault(); off(); this.take(await filesIn(given(e.dataTransfer))) })
        zone.addEventListener('paste', async e => { e.preventDefault(); this.take(await filesIn(given(e.clipboardData))) })
        this.replaceChildren(h('h3', {}, 'Open a picture'), zone, this.says, this.out)
    }
    async take(files) {
        if (!files.length) return say(this.says, 'That was not a picture. Save it, and choose it here.', true)
        say(this.says, 'Looking …'); this.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
        try {
            const r = await this.who.open(files[0])
            if (r.mine) return say(this.says, r.kind === 'key' ? 'This is your own key. Give it to somebody else.' : 'You wrote this to yourself.')
            if (r.kind === 'key') return say(this.says, `You have the key of ${r.name}. Now you can write to them.`)
            say(this.says, `Opened with your private key. You have the key of ${r.name} too, so you can answer.`)
            this.out.prepend(h('div', { class: 'msg' }, h('b', {}, `From ${r.name}`), h('p', {}, r.text), h('p', { class: 'small' }, `Signed with their key, and for you. ${this.who.contacts.get(r.id)?.compared ? 'You compared this key with them.' : 'The name is what they call themselves, until you compare.'}`)))
        } catch (e) { say(this.says, e.message, true) }
    }
})

customElements.define('pki-people', class extends Part {
    build() { this.list = h('div'); this.replaceChildren(h('h3', {}, 'People you can write to'), this.list) }
    async update() {
        const w = this.who, all = await Promise.all([...w.contacts.values()].map(async c => { const n = await w.numbers(c.id), d = h('details', {}, h('summary', {}, `${c.name}: ${c.compared ? 'compared' : 'not compared yet'}`), h('p', { class: 'small' }, `From ${c.how}. Call them, and read this number to each other. It is the same on their page when nobody changed a key on the way.`), h('p', { class: 'num' }, n.join(' ')), button(c.compared ? 'We have not compared it' : 'It is the same', () => w.compared(c.id, !c.compared))); d.open = this.opened === c.id; d.addEventListener('toggle', () => { if (d.open) this.opened = c.id; else if (this.opened === c.id) this.opened = null }); return d }))
        this.list.replaceChildren(...all.length ? all : [h('p', { class: 'small' }, 'Nobody yet.')])
    }
})

customElements.define('pki-desk', class extends HTMLElement {
    connectedCallback() { if (this.on) return; this.on = true; const p = this.getAttribute('person') || 'me', part = t => h('section', { class: 'panel' }, ...t.map(t => h(t, { person: p }))), title = this.getAttribute('label'); this.append(...[title && h('h2', {}, title)].filter(Boolean), h('div', { class: 'desk' }, part(['pki-key']), part(['pki-write']), part(['pki-open', 'pki-people']))) }
})

customElements.define('pki-refresher', class extends Part {
    wait() { this.replaceChildren(h('p', { class: 'small' }, 'Waiting for your keys …')) }
    build() {
        const w = this.who, text = h('input', { type: 'text', maxlength: 120, value: 'The meeting is at 15:00', 'aria-label': 'A text to try' }), see = h('pre', { class: 'see' }, 'Nothing is locked yet.'); let locked, signed, other
        const lock = async () => { locked = await send.wrapBytes(w.enc.publicKey, text.value.slice(0, 120)); see.textContent = hex(locked).slice(0, 180) + ' …'; say(this.says, 'Locked with your public key. Everybody has that key, and it can\'t open this.') }
        const open = async () => { if (!locked) await lock(); see.textContent = new TextDecoder().decode(await send.unwrapBytes(w.enc.privateKey, locked)); say(this.says, 'Opened with your private key. It never left this page.') }
        const wrong = async e => { if (!locked) await lock(); const b = e.target; b.disabled = true; say(this.says, 'Making another private key …'); other ??= await crypto.subtle.generateKey({ name: 'RSA-OAEP', hash: 'SHA-256', modulusLength: 4096, publicExponent: Uint8Array.of(1, 0, 1) }, false, ['encrypt', 'decrypt']); b.disabled = false; try { await send.unwrapBytes(other.privateKey, locked); say(this.says, 'It opened, and it should not.', true) } catch { say(this.says, 'Another private key can\'t open it. The text stays locked.', true) } }
        const A = { name: 'ECDSA', hash: 'SHA-256' }, enc = s => new TextEncoder().encode(s)
        const sign = async () => { signed = await crypto.subtle.sign(A, w.signing.privateKey, enc(text.value)); see.textContent = `${text.value}\n\nsignature: ${hex(new Uint8Array(signed)).slice(0, 64)} …`; say(this.says, 'Signed with your private key. The text is not hidden: a signature says who, and not secret.') }
        const check = async () => { if (!signed) await sign(); const ok = await crypto.subtle.verify(A, w.signing.publicKey, signed, enc(text.value)); say(this.says, ok ? 'The signature fits this text and your public key. Now change one letter, and check again.' : 'The text was changed after you signed it, so the signature doesn\'t fit.', !ok) }
        text.addEventListener('input', () => { locked = null })
        this.replaceChildren(h('label', { class: 'q' }, 'Any text', text), h('div', { class: 'two' }, h('div', {}, h('h3', {}, 'To hide it'), h('div', { class: 'row' }, button('Lock with the public key', lock), button('Open with the private key', open), button('Try with another key', wrong))), h('div', {}, h('h3', {}, 'To show that it was you'), h('div', { class: 'row' }, button('Sign with the private key', sign), button('Check with the public key', check)))), see, this.says)
    }
})

// ------------------------------------------------------------------ the page: a key in the link, and a second person
const q = s => document.querySelector(s), slot = new URLSearchParams(location.search).get('as') === 'second' ? 'second' : 'me'
q('#desks').replaceChildren(h('pki-desk', { person: slot })); q('#refresher').replaceChildren(h('pki-refresher', { person: slot })); const me = person(slot)
async function invited() {
    const m = /^#key=([\w-]{100,2000})$/.exec(location.hash); if (!m) return
    try { await me.ready; const r = await me.add(from64(m[1]), { how: 'the link' }); if (r.mine) return; q('#desks').classList.add('invited'); const box = q('#invite'); box.hidden = false; box.replaceChildren(h('h2', {}, `This link has the key of ${r.name}`), h('p', {}, `Write something to them below. Only they can open it, and your key goes inside, so they can answer.`)) } catch { const box = q('#invite'); box.hidden = false; box.replaceChildren(h('p', { class: 'bad' }, 'The key in this link is not complete. Ask for the link again.')) }
}
const first = invited(); addEventListener('hashchange', invited)
q('#beside').addEventListener('click', e => { if (q('#desks').children.length > 1) return; q('#desks').classList.add('pair'); q('#desks').firstChild.prepend(h('h2', {}, 'You')); q('#desks').append(h('pki-desk', { person: 'beside', label: 'Somebody else' })); e.target.disabled = true; q('#desks').scrollIntoView({ behavior: 'smooth' }) })
q('#window').addEventListener('click', async () => { const w = open('', '_blank', 'popup,width=620,height=900'); await me.ready; const u = new URL(me.link()); if (slot === 'me') u.searchParams.set('as', 'second'); if (w) { w.opener = null; w.location = u.href } })
// The keys that the page has already: people.json, a list of { card, says, then }. Each one is checked like any other.
fetch('people.json').then(r => r.ok ? r.json() : []).then(async list => {
    await me.ready; await first; const was = me.last; let one          // the key in the link goes before these
    for (const p of list) { const r = await me.add(from64(p.card), { how: 'this page' }).catch(() => null); if (r && !r.mine) one ??= { ...r, ...p } }
    if (was) { me.last = was; me.changed() }
    if (one && q('#invite').hidden) { const box = q('#invite'); box.hidden = false; box.replaceChildren(h('h2', {}, one.says), h('p', {}, one.then)) }
}).catch(() => {})
