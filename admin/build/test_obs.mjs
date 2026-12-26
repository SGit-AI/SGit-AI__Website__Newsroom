#!/usr/bin/env node
/* test_obs.mjs: page counting (sg-obs, assets/obs/) in a real browser, against the built site.
 *
 *   node admin/build/test_obs.mjs
 *
 * Two hosts. On a local server (127.0.0.1), as any preview or copy of the site: the config and the snippet load,
 * nothing goes to the vault host, and the meter page's switch says counting is off on this copy. Then the same
 * built files served as https://newsroom.sgit.ai/ (page.route), with the vault host's append endpoint answered
 * here with 200 and never reached: a view note after load and a read note when the page is hidden, each a POST
 * with an append token from the config and a base64 payload; nothing to any other host; nothing at all with Global
 * Privacy Control; and nothing on the next page after the reader presses Pause on the meter page.
 * Skips (exit 0) when Playwright or Chromium is not available, as the estate's tests do.
 */
import http from 'http'
import fs from 'fs'
import path from 'path'
import vm from 'vm'
import { execSync } from 'child_process'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..')
let chromium
try {
    ({ chromium } = await import('playwright'))
} catch (e) {
    try {
        const g = execSync('npm root -g').toString().trim()
        ;({ chromium } = await import(path.join(g, 'playwright', 'index.mjs')))
    } catch (e2) { console.log('SKIP: playwright is not installed'); process.exit(0) }
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
                '.tpl': 'text/plain', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
                '.md': 'text/markdown', '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2' }
const fileFor = (pathname) => {
    let p = path.join(ROOT, decodeURIComponent(pathname))
    if (p.startsWith(ROOT) && fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html')    // as GitHub Pages does
    return p.startsWith(ROOT) && fs.existsSync(p) && !fs.statSync(p).isDirectory() ? p : null
}
const server = http.createServer((req, res) => {
    const p = fileFor(new URL(req.url, 'http://x').pathname)
    if (!p) { res.writeHead(404); res.end(); return }
    res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' })
    fs.createReadStream(p).pipe(res)
})
await new Promise(r => server.listen(0, '127.0.0.1', r))
const B = `http://127.0.0.1:${server.address().port}/`

let browser
try { browser = await chromium.launch() } catch (e) {
    try { browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' }) }
    catch (e2) { console.log('SKIP: Chromium is not available'); server.close(); process.exit(0) }
}

let failed = 0
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++ }
const sleep = (ms) => new Promise(r => setTimeout(r, ms))
const box = { window: {} }
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/obs/config.js'), 'utf8'), box)
const CFG = box.window.SG_OBS_CONFIG
const APPEND = `${CFG.endpoint}/api/vault/append/write/${CFG.vault_id}`
const ARTICLE = 'articles/how-a-journalist-agent-publishes-here.html'
const METER = 'meter/index.html'
const hide = (pg) => pg.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
})

// ---- 1. a copy of the site: loads, sends nothing ----
{
    const ctx = await browser.newContext()
    const pg = await ctx.newPage()
    const seen = [], loaded = {}
    pg.on('request', r => seen.push(r.url()))
    pg.on('response', r => { if (/assets\/obs\/(config|sg-obs)\.js$/.test(r.url())) loaded[r.url().split('/').pop()] = r.status() })
    const errors = []
    pg.on('pageerror', e => errors.push(e.message))
    await pg.goto(B + ARTICLE, { waitUntil: 'load' })
    await sleep(500)
    check(loaded['config.js'] === 200 && loaded['sg-obs.js'] === 200, 'on a copy of the site: config.js and sg-obs.js load')
    check(await pg.evaluate(() => !!(window.SG_OBS_CONFIG && window.SG_OBS_CONFIG.enabled)), 'the config is on the page, enabled')
    await hide(pg)
    await sleep(800)
    await pg.goto(B + METER, { waitUntil: 'load' })
    await sleep(500)
    check(!seen.some(u => u.includes(new URL(CFG.endpoint).host)), 'on a copy of the site: no request to the vault host, because the host is not newsroom.sgit.ai')
    const sw = await pg.evaluate(() => { const s = document.querySelector('#what-this-site-counts ~ p [data-sg-obs-switch]') || document.querySelector('[data-sg-obs-switch]'); return s ? s.textContent : null })
    check(sw === 'Page counting is off on this copy of the site.', `the meter page's switch says counting is off on this copy (${JSON.stringify(sw)})`)
    check(await pg.evaluate(() => !!document.getElementById('what-this-site-counts')), 'the meter page has the section What this site counts')
    check(errors.length === 0, `no page errors (${errors.join('; ')})`)
    await ctx.close()
}

// ---- 2. the live host, with the vault host answered here ----
async function live(init) {
    const ctx = await browser.newContext({ timezoneId: 'Europe/Lisbon' })
    if (init) await ctx.addInitScript(init)
    const posts = [], foreign = []
    await ctx.route('**/*', async (route) => {
        const req = route.request(), u = new URL(req.url())
        if (u.host === 'newsroom.sgit.ai') {
            const p = fileFor(u.pathname)
            if (!p) return route.fulfill({ status: 404, body: '' })
            return route.fulfill({ status: 200, contentType: TYPES[path.extname(p)] || 'application/octet-stream', body: fs.readFileSync(p) })
        }
        if (req.url() === APPEND && req.method() === 'POST') {
            posts.push(req.postData())
            return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
        }
        foreign.push(req.method() + ' ' + req.url())
        return route.abort()
    })
    return { ctx, posts, foreign }
}
const notes = (posts) => posts.map(b => { try { return JSON.parse(b) } catch (e) { return null } })
const waitFor = async (fn, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await sleep(100) } return fn() }

{
    const { ctx, posts, foreign } = await live()
    const pg = await ctx.newPage()
    await pg.goto('https://newsroom.sgit.ai/' + ARTICLE, { waitUntil: 'load' })
    check(await waitFor(() => posts.length >= 1), `on newsroom.sgit.ai: a view note is sent after load (${posts.length})`)
    const afterView = posts.length
    await hide(pg)
    check(await waitFor(() => posts.length >= afterView + 1), `a read note is sent when the page is hidden (${posts.length} in all)`)
    const ns = notes(posts)
    const b64 = /^[A-Za-z0-9+/]+={0,2}$/
    check(ns.length >= 2 && ns.every(n => n && CFG.lanes.includes(n.append_token)), 'each note carries an append token from the config')
    check(ns.every(n => n && typeof n.payload === 'string' && b64.test(n.payload) && b64.test(Buffer.from(n.payload, 'base64').toString('latin1'))),
        'each payload is base64 text (of the sealed envelope, itself base64)')
    check(ns.every(n => n && Object.keys(n).sort().join() === 'append_token,payload'), 'the body is the token and the payload, nothing else')
    check(foreign.length === 0, `nothing goes to any other host (${foreign.slice(0, 3).join('; ')})`)
    // the visitor ID: random, kept in local storage, the same on the next page, in every note, and no name or e-mail
    const vid = () => pg.evaluate(() => JSON.parse(localStorage.getItem('sg.obs.vid') || 'null'))
    const first = await vid()
    check(first && /^[0-9a-f]{16}$/.test(first.id) && /^\d{4}-\d{2}-\d{2}$/.test(first.made), 'a random visitor ID is kept in local storage, with the day it was made')
    const firstNotes = await pg.evaluate(() => window.SGObs.sent().map(x => x.note))
    check(firstNotes.length >= 2 && firstNotes.every(n => n.vid === first.id && !('email' in n) && !('account' in n)), 'every note carries the visitor ID, and no e-mail or account')
    check(firstNotes.every(n => n.country === 'PT'), 'every note carries the two-letter country of the browser time zone')
    check(await pg.evaluate(() => window.SGObs.identity().mode) === 'off', 'sharing an e-mail or account is off')
    await pg.goto('https://newsroom.sgit.ai/' + METER, { waitUntil: 'load' })
    check((await vid()).id === first.id, 'the next page keeps the same visitor ID')
    check((await ctx.cookies()).length === 0, 'no cookies')
    const ageTo = (d) => pg.evaluate((d) => { const r = JSON.parse(localStorage.getItem('sg.obs.vid')); r.made = new Date(Date.now() - d * 86400000).toISOString().slice(0, 10); localStorage.setItem('sg.obs.vid', JSON.stringify(r)) }, d)
    await ageTo(300); await pg.reload({ waitUntil: 'load' }); await sleep(300)
    check((await vid()).id === first.id, 'after 300 days it is still the same')
    await ageTo(366); await pg.reload({ waitUntil: 'load' }); await sleep(300)
    check((await vid()).id !== first.id, 'after 366 days the browser makes a new one')
    check(/random visitor code kept in this browser for up to 365 days/.test(await pg.locator('[data-sg-obs-switch]').first().textContent()), 'the meter page says how long it is kept')
    await pg.locator('.sg-obs-panel-btn').first().click()
    check(/"vid"/.test(await pg.locator('aside[aria-label="What this page sent"]').textContent()), 'the panel shows the notes, with the visitor ID in them')
    await ctx.close()
}

{
    const { ctx, posts, foreign } = await live(() => Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true }))
    const pg = await ctx.newPage()
    await pg.goto('https://newsroom.sgit.ai/' + ARTICLE, { waitUntil: 'load' })
    await sleep(1200)
    await hide(pg)
    await sleep(1200)
    check(posts.length === 0 && foreign.length === 0, `with Global Privacy Control, nothing is sent (${posts.length})`)
    check(await pg.evaluate(() => localStorage.getItem('sg.obs.vid')) === null, 'with Global Privacy Control, no visitor ID is kept')
    await ctx.close()
}

{
    const { ctx, posts } = await live()
    const pg = await ctx.newPage()
    await pg.goto('https://newsroom.sgit.ai/' + METER, { waitUntil: 'load' })
    await waitFor(() => posts.length >= 1)
    const btn = pg.locator('[data-sg-obs-switch] .sg-obs-btn').first()
    check(await btn.count() === 1 && (await btn.textContent()) === 'Pause', 'on newsroom.sgit.ai the meter page offers Pause')
    await btn.click()
    check(await pg.evaluate(() => localStorage.getItem('sg.obs.off')) === '1', 'after Pause, localStorage sg.obs.off is "1"')
    check(await pg.evaluate(() => localStorage.getItem('sg.obs.vid')) === null, 'Pause deletes the visitor ID')
    const before = posts.length
    await hide(pg)
    await pg.goto('https://newsroom.sgit.ai/' + ARTICLE, { waitUntil: 'load' })
    await sleep(1500)
    await hide(pg)
    await sleep(1200)
    check(posts.length === before, `after Pause, nothing is sent, on this page or the next (${posts.length - before} sent)`)
    await ctx.close()
}

await browser.close()
server.close()
if (failed) { console.log(`\n${failed} check(s) failed`); process.exit(1) }
console.log('\nall checks passed')
