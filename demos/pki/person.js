/* person.js: one person with their keys and contacts, in this browser only. A page can have more than one: slot is the name of the place.
 * The keys are made when the page opens, and they are in the memory of the page. keep() puts them in this browser, when the person says so.
 * The private keys are made not extractable: this page can use them, and no script can read them out. */
import * as send from './vendor/send-crypto.js'
import * as kc from './vendor/key-card.mjs'
import * as L from './vendor/letter.mjs'
import { nameOk } from './vendor/name-rule.mjs'
import { drawKeyCard } from './vendor/key-card-paper.mjs'
import { drawCard } from './vendor/drawn/engine.mjs'
import { envelope } from './vendor/drawn/stamp.mjs'
import { loadPicture } from './vendor/picture.mjs'
import drawn from './vendor/kinds/drawn.mjs'

const RSA = { name: 'RSA-OAEP', hash: 'SHA-256', modulusLength: 4096, publicExponent: Uint8Array.of(1, 0, 1) }
const ONE = ['Amber', 'Blue', 'Calm', 'Green', 'Quiet', 'Silver', 'Sunny', 'Violet'], TWO = ['Heron', 'Maple', 'Otter', 'River', 'Swift', 'Tern', 'Willow', 'Wren']
const any = a => a[crypto.getRandomValues(new Uint32Array(1))[0] % a.length]
export const b64 = b => send.bytesToBase64url(b), from64 = s => send.base64urlToBytes(s)
export const hex = b => [...b].map(x => x.toString(16).padStart(2, '0')).join('')
const sendApi = { crypto: send }

// ------------------------------------------------------------------ a small store: one record for each slot
const db = () => new Promise((ok, no) => { const r = indexedDB.open('newsroom-pki-demo', 1); r.onupgradeneeded = () => r.result.createObjectStore('people'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error) })
async function store(mode, work) { const d = await db(); try { return await new Promise((ok, no) => { const t = d.transaction('people', mode), r = work(t.objectStore('people')); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error) }) } finally { d.close() } }

const people = new Map()
export function person(slot) { if (!people.has(slot)) people.set(slot, new Person(slot)); return people.get(slot) }

class Person extends EventTarget {
    constructor(slot) { super(); this.slot = slot; this.contacts = new Map(); this.kept = false; this.ready = this.start() }
    changed() { this.dispatchEvent(new Event('change')) }
    async start() {
        const was = await store('readonly', s => s.get(this.slot)).catch(() => null)
        if (was) { Object.assign(this, { enc: was.enc, signing: was.signing, card: was.card, name: was.name, kept: true }); for (const c of was.contacts) await this.add(c.card, c).catch(() => {}) }
        else {
            [this.enc, this.signing] = await Promise.all([crypto.subtle.generateKey(RSA, false, ['encrypt', 'decrypt']), kc.makeSigningKey({ extractable: false })])
            await this.call(`${any(ONE)} ${any(TWO)}`)
        }
        this.me = await kc.readCard(this.card); this.changed()
    }
    /** What people call them. The keys stay the same, and the card is made again. */
    async call(name) {
        name = name.trim().normalize('NFC'); if (!nameOk(name)) throw new Error('Use a name of 1 to 64 letters.')
        this.card = await kc.makeCard({ encryptKey: this.enc.publicKey, signing: this.signing, name }); this.name = name; this.me = await kc.readCard(this.card); await this.save(); this.changed()
    }
    async keep() { this.kept = true; try { await this.save() } catch { this.kept = false; throw new Error('This browser does not let the page keep anything. The key works until you close the page.') } this.changed() }
    async forget() { await store('readwrite', s => s.delete(this.slot)); this.kept = false; this.changed() }
    async save() { if (!this.kept) return; const { enc, signing, card, name } = this, contacts = [...this.contacts.values()].map(({ card, how, compared }) => ({ card, how, compared })); await store('readwrite', s => s.put({ enc, signing, card, name, contacts }, this.slot)) }
    /** A card of somebody else: every check of SGit Send, and then it is a contact that nobody has compared yet. */
    async add(card, { how = 'a picture', compared = false } = {}) {
        const c = await kc.readCard(card), id = hex(c.id); if (this.me && id === hex(this.me.id)) return { mine: true, id }
        const was = this.contacts.get(id); this.contacts.set(id, { id, card, read: c, name: c.name, how: was?.how ?? how, compared: was?.compared || compared }); this.last = id; await this.save(); this.changed(); return { id, known: !!was, name: c.name }
    }
    async compared(id, yes) { this.contacts.get(id).compared = yes; await this.save(); this.changed() }
    numbers(id) { return kc.pairCompare(this.me, this.contacts.get(id).read) }
    link() { return `${location.origin}${location.pathname}#key=${b64(this.card)}` }
    keyPicture() { return picture(c => drawKeyCard(c, { bytes: kc.toStrip(kc.CARD, this.card), name: this.name }), 'my-key.png') }
    async write(id, text) {
        const to = this.contacts.get(id), { bytes } = await L.writeLetter({ send: sendApi, kc, mine: { card: this.card, signingKey: this.signing.privateKey }, to: to.read, text })
        const d = envelope({ key: this.me.id }), words = { says: d.says, ...L.letterWords({ from: this.name, to: to.name }), how: 'Open it on the page where your key is' }
        return { file: await picture(c => drawCard(c, { bytes: L.toStrip(bytes), drawing: d, mood: 0, words }), 'a-letter.png'), bytes: bytes.length }
    }
    /** A picture that somebody gave: a key or a letter. Everything in it is from a stranger until the checks are done. */
    async open(file) {
        await this.ready; const p = await loadPicture(file, { longest: 3000 }); let found
        try { found = drawn.read(p); if (!found.length) found = drawn.softer(p) } finally { p.close() }
        if (!found.length) throw new Error('There is no key and no letter in this picture that this page can read. If it is small, ask for the original.')
        const bytes = found[0].bytes ?? found[0], strip = kc.fromStrip(bytes), card = strip?.kind === 'card' ? strip.bytes : null, letter = L.fromStrip(bytes)
        if (card) return { kind: 'key', ...await this.add(card) }
        if (!letter) throw new Error('This is another kind of picture. Open it at send.sgit.ai/open/.')
        const got = await L.readLetter({ send: sendApi, kc, bytes: letter, me: this.me, privateKey: this.enc.privateKey }), who = await this.add(got.cardBytes, { how: 'their letter' })
        return { kind: 'letter', text: got.text, ...who, name: got.card.name, time: got.record.time }
    }
}
async function picture(draw, name) { const c = document.createElement('canvas'); draw(c); const blob = await new Promise(ok => c.toBlob(ok, 'image/png')); c.width = c.height = 0; return new File([blob], name, { type: 'image/png' }) }
export { send, kc }
