#!/usr/bin/env node
/* test_poppy.mjs: /.well-known/poppy.json, this site in the Personal Agent Protocol 1.0 (admin/build/gen_poppy.py).
 *
 *   node admin/build/test_poppy.mjs
 *
 * In Node only: the file exists and parses; it is exactly what gen_poppy.py writes (so a hand edit, or a change to
 * the generator without a rebuild, fails here); protocol_version is "1.0"; organization has a name and its domain
 * is CNAME (spec 3.1: the host that serves the file); at least one of agent, apis or web is present; there is no auth
 * block, because this site has no sign-in or issuer (3.2); every URL anywhere in it is https and on this host
 * (section 3, HTTPS); release_stamp.py runs the generator after every stamp, so the file cannot fall behind.
 */
import fs from 'fs'
import path from 'path'
import { execFileSync } from 'child_process'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..')
let failed = 0
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++ }
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8')

const host = read('CNAME').trim()
let text = '', doc = null
try { text = read('.well-known/poppy.json'); doc = JSON.parse(text) } catch {}
check(doc && typeof doc === 'object', 'the file exists and parses')
const expected = execFileSync('python3', ['-c',
  'import sys; sys.path.insert(0, "admin/build"); import gen_poppy; sys.stdout.write(gen_poppy.render())'],
  { cwd: ROOT, encoding: 'utf8' })
check(text === expected, 'the file is exactly what gen_poppy.py writes')
check(doc?.protocol_version === '1.0', 'protocol_version is 1.0')
check(typeof doc?.organization?.name === 'string' && doc.organization.name.length > 0, 'organization has a name')
check(doc?.organization?.domain === host, `organization.domain is the host that serves it (${host})`)
check(!!(doc && (doc.agent || doc.apis || doc.web)), 'at least one of agent, apis or web')
check(doc && !('auth' in doc), 'no auth block: no sign-in, no issuer')
const urls = []
const walk = v => { if (typeof v === 'string' && /^[a-z]+:\/\//i.test(v)) urls.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk) }
walk(doc)
check(urls.every(u => { try { const x = new URL(u); return x.protocol === 'https:' && x.host === host } catch { return false } }), `every URL is https on ${host} (${urls.length})`)
check(/"gen_poppy"/.test(read('admin/build/release_stamp.py')), 'release_stamp.py runs gen_poppy after every stamp')

console.log(failed ? `test_poppy: ${failed} failed` : 'test_poppy: all passed')
process.exit(failed ? 1 : 0)
