// The writer register (admin/writer/register.json; the rule is in admin/build/writer_register.js).
//   node admin/writer/tools/register.cjs open  --id writer-NN --session <claude session url> --approved <path to the editor's words> [--account <letter> --agent <name>]
//   node admin/writer/tools/register.cjs close --id writer-NN [--reason "..."]
//   node admin/writer/tools/register.cjs rotate --id writer-NN --reason "..."
// open makes a new ed25519 key; the private half goes to ~/.newsroom-writer/<id>.pem and never into the
// repository. close marks the registration closed and deletes the private half: the key is never used again.
// rotate keeps an open registration open with a new key, when its private half is lost (a container reset): the old key
// moves to retired_keys and is never used again. Running out of tokens is a pause, not a reason to close: the same
// session resumes as the same writer (the editor's word of 2 December 2026, admin/notes/2026-12-02__writer-15/memo-01.md).
// Only open a registration at the editor's word, while fewer than max_open are open (null: no cap), on an account with no open writer.
// A writer does not close itself: the editor closes it, or the commit that opens the next writer does. CI checks every
// writer commit against its PARENT's register, so open, close and rotate each land in a commit of their own, under a
// subject that is not "@newsroom.writer:", with the editor's word in the body; the writer's own commits come after.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { fingerprint, REL } = require('../../build/writer_register');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const FILE = path.join(ROOT, REL), KEYS = path.join(os.homedir(), '.newsroom-writer');
const args = process.argv.slice(2), cmd = args[0];
const opt = k => { const i = args.indexOf('--' + k); return i > 0 ? args[i + 1] : undefined; };
const reg = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const id = opt('id');
if (!id) { console.error('--id is required'); process.exit(2); }

if (cmd === 'open') {
  const open = reg.registrations.filter(r => !r.closed);
  const max = reg.max_open === null ? Infinity : Number.isInteger(reg.max_open) ? reg.max_open : 1;
  if (open.length >= max) { console.error(`refused: ${open.map(r => r.id).join(', ')} open, at most ${max}; the editor closes one first`); process.exit(1); }
  if (open.length && !opt('account')) { console.error('refused: another writer is open; a twin names its --account (the letter in its agent name)'); process.exit(1); }
  if (open.length && open.some(r => r.account === opt('account'))) { console.error(`refused: account ${opt('account')} already has an open writer; twins run on different accounts`); process.exit(1); }
  if (reg.registrations.some(r => r.id === id)) { console.error(`refused: ${id} exists; a registration is never reopened, take a new id`); process.exit(1); }
  const approved = opt('approved');
  if (!approved || !fs.existsSync(path.join(ROOT, approved))) { console.error('refused: --approved must point at the editor\'s words in the repository'); process.exit(1); }
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const pub = publicKey.export({ format: 'der', type: 'spki' }).toString('base64');
  fs.mkdirSync(KEYS, { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(KEYS, id + '.pem'), privateKey.export({ format: 'pem', type: 'pkcs8' }), { mode: 0o600 });
  const entry = { id, session: opt('session') || null, opened: now, closed: null,
    key: { alg: 'ed25519', public: pub, fingerprint: fingerprint(pub) }, approved };
  if (opt('account')) entry.account = opt('account');
  if (opt('agent')) entry.agent = opt('agent');
  reg.registrations.push(entry);
  console.log(`opened ${id}, key ${fingerprint(pub)}; private half in ${path.join(KEYS, id + '.pem')}`);
  console.log(`next: commit ${REL} ALONE, under a subject that is not "@newsroom.writer:", with the editor's word in the body, and push it before ${id}'s first commit`);
} else if (cmd === 'close') {
  const r = reg.registrations.find(x => x.id === id);
  if (!r || r.closed) { console.error(`refused: ${id} is not open`); process.exit(1); }
  r.closed = now; if (opt('reason')) r.closed_because = opt('reason');
  fs.rmSync(path.join(KEYS, id + '.pem'), { force: true });
  console.log(`closed ${id}; its key is never used again`);
} else if (cmd === 'rotate') {
  const r = reg.registrations.find(x => x.id === id);
  if (!r || r.closed) { console.error(`refused: ${id} is not open; a closed registration is never reopened`); process.exit(1); }
  if (!opt('reason')) { console.error('refused: --reason is required (why the old key is retired)'); process.exit(1); }
  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const pub = publicKey.export({ format: 'der', type: 'spki' }).toString('base64');
  (r.retired_keys = r.retired_keys || []).push(Object.assign({}, r.key, { retired: now, because: opt('reason') }));
  r.key = { alg: 'ed25519', public: pub, fingerprint: fingerprint(pub) };
  if (r.git_signing) {
    const raw = Buffer.from(publicKey.export({ format: 'jwk' }).x, 'base64url');
    const s = b => { const l = Buffer.alloc(4); l.writeUInt32BE(b.length); return Buffer.concat([l, b]); };
    r.git_signing.ssh = 'ssh-ed25519 ' + Buffer.concat([s(Buffer.from('ssh-ed25519')), s(raw)]).toString('base64');
    r.git_signing.rotated = now;
  }
  fs.mkdirSync(KEYS, { recursive: true, mode: 0o700 });
  fs.writeFileSync(path.join(KEYS, id + '.pem'), privateKey.export({ format: 'pem', type: 'pkcs8' }), { mode: 0o600 });
  console.log(`rotated ${id}: new key ${fingerprint(pub)}; the old key is retired and never used again`);
  // CI checks each writer commit against its PARENT's register (writer_register.js checkSignatures), so a writer commit
  // that carries its own rotation is "signed by another key" and the release is refused (13 December 2026).
  console.log(`next: commit ${REL} ALONE, under a subject that is not "@newsroom.writer:" ` +
    `(e.g. "@newsroom.editor: rotate ${id}'s key, on the editor's word of <date>"), with the editor's word in the body, ` +
    `and push it before any writer commit; then stage your work, sign and commit as usual`);
} else { console.error('usage: register.cjs open|close|rotate --id ...'); process.exit(2); }
fs.writeFileSync(FILE, JSON.stringify(reg, null, 1) + '\n');
