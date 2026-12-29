// sign.js: sign a document with one of your identities, with a chain of who vouches for whom.
// Copyright 2026 Dinis Cruz. Apache 2.0. No packages, for browsers and for Node 20 or later. An experiment, with no security review.
import { sha, fingerprint } from './parcel.js'
const C = globalThis.crypto.subtle, TE = new TextEncoder(), ALG = { name: 'ECDSA', namedCurve: 'P-256' }, SIG = { name: 'ECDSA', hash: 'SHA-256' }
export const VOUCH = 'vouch trial 1', AGREE = 'agreement trial 1', CARD = 'card trial 1'
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), now = () => new Date().toISOString().slice(0, 19) + 'Z', T = s => { if (typeof s !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(s) || isNaN(Date.parse(s))) throw Error('A date can not be read.'); return Date.parse(s) }
const pub = async k => { const j = await C.exportKey('jwk', k.publicKey); return { x: j.x, y: j.y } }, same = (a, b) => a?.x === b?.x && a?.y === b?.y && typeof a?.x === 'string', clean = (s, n) => String(s ?? '').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').trim().slice(0, n)
// The kind is in front of the bytes that are signed, so a voucher can never pass for an agreement.
const seal = async (kind, o, key) => { const body = JSON.stringify(o); return { body, sig: b64(await C.sign(SIG, key.privateKey, TE.encode(kind + '\n' + body))) } }
const right = async (kind, s, k) => { try { return await C.verify(SIG, await C.importKey('jwk', { kty: 'EC', crv: 'P-256', x: k.x, y: k.y }, ALG, false, ['verify']), un64(s.sig), TE.encode(kind + '\n' + s.body)) } catch { return false } }
export { fingerprint, sha }
export async function newIdentity (name) { name = clean(name, 60); if (!name) throw Error('Give the identity a name first.'); const key = await C.generateKey(ALG, false, ['sign', 'verify']); return { name, key, pub: await pub(key), chain: [] } }
export const card = id => ({ format: CARD, name: id.name, key: id.pub })
// by vouches for a card. The new key can sign documents until the date. It can vouch for others only when vouch is true.
export async function vouch (by, c, { from = now(), until, vouch = false }) {
  if (c?.format !== CARD || !clean(c.name, 60) || !c.key?.x) throw Error('This is not a card.'); if (T(until) <= T(from)) throw Error('The end is before the start.')
  const last = by.chain.at(-1) && JSON.parse(by.chain.at(-1).body); if (last && !last.can_vouch) throw Error(`${by.name} can sign, and can not vouch for others.`); if (last && T(until) > T(last.until)) throw Error(`${by.name} is good until ${last.until.slice(0, 10)}, so this can not be longer.`)
  return [...by.chain, await seal(VOUCH, { format: VOUCH, for: { name: clean(c.name, 60), key: { x: c.key.x, y: c.key.y } }, by: { name: by.name, key: by.pub }, may: 'sign documents', can_vouch: !!vouch, from, until }, by.key)]
}
export function take (id, chain) { const l = JSON.parse(chain.at(-1).body); if (!same(l.for.key, id.pub)) throw Error('This is for another key.'); if (l.for.name !== id.name) throw Error('This is for another name.'); return { ...id, chain } }
export async function agree (id, { name, data, says, at = now() }) {
  says = clean(says, 400); if (!says) throw Error('Write what you agree to.')
  return { ...await seal(AGREE, { format: AGREE, document: { name: clean(name, 180), size: data.length, sha256: await sha(data) }, says, as: { name: id.name, key: id.pub }, at, chain: await sha(TE.encode(JSON.stringify(id.chain))) }, id.key), chain: id.chain }
}
// check(agreement, data, compared): compared is a list of fingerprints that you compared yourself. It gives { ok, compared, what, steps, wrong }.
export async function check (a, data, compared = []) {
  const wrong = [], steps = []; let o; try { o = JSON.parse(a.body); if (o.format !== AGREE || !Array.isArray(a.chain) || a.chain.length > 8 || typeof o.says !== 'string' || typeof o.as.name !== 'string') throw 0; T(o.at) } catch { return { ok: false, wrong: ['This agreement can not be read.'], steps } }
  if (!await right(AGREE, a, o.as.key)) wrong.push('The signature of the agreement is not right.')
  if (!data) wrong.push('The document is missing.'); else if (data.length !== o.document.size || await sha(data) !== o.document.sha256) wrong.push('This is not the document that was signed.')
  if (await sha(TE.encode(JSON.stringify(a.chain))) !== o.chain) wrong.push('The chain is not the one that was signed.')
  let next = null; const L = []; try { for (const c of a.chain) { const v = JSON.parse(c.body); if (v.format !== VOUCH || typeof v.by.name !== 'string' || typeof v.for.name !== 'string') throw 0; T(v.from); T(v.until); L.push([c, v]) } } catch { wrong.push('The chain can not be read.'); L.length = 0 }
  for (const [i, [c, v]] of L.entries()) {
    const w = []; if (!await right(VOUCH, c, v.by.key)) w.push(`The signature of ${v.by.name} for ${v.for.name} is not right.`)
    if (i && !(same(v.by.key, next.for.key) && v.by.name === next.for.name)) w.push(`${v.by.name} is not the one before in the chain.`); if (i && !next.can_vouch) w.push(`${v.by.name} can not vouch for others.`); if (i && T(v.until) > T(next.until)) w.push(`${v.for.name} was given more time than ${v.by.name} has.`)
    if (v.may !== 'sign documents') w.push(`${v.for.name} was not given the right to sign documents.`); if (T(o.at) < T(v.from) || T(o.at) > T(v.until)) w.push(`${v.by.name} vouched for ${v.for.name} for another time.`)
    wrong.push(...w); steps.push({ by: v.by.name, for: v.for.name, until: v.until, can_vouch: v.can_vouch === true, print: await fingerprint(v.by.key) }); next = v
  }
  if (next && !(same(next.for.key, o.as.key) && next.for.name === o.as.name)) wrong.push('The chain ends at another identity.')
  const root = L.length ? L[0][1].by : o.as, rp = await fingerprint(root.key)
  return { ok: !wrong.length, wrong, steps, says: o.says, at: o.at, document: o.document, as: { name: o.as.name, print: await fingerprint(o.as.key) }, root: { name: root.name, print: rp }, compared: compared.includes(rp) }
}
