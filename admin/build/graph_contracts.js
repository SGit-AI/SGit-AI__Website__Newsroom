// Contracts over every article graph, admin/content/articles/graphs/*.json (validate.js, check 16).
// What a program can say about a graph: its shape, its links and its quotes. It cannot say that an edge or a
// summary is true: with one fault planted in each graph, a turned-round edge, a changed relation and two swapped
// summaries were never caught (articles/rattle-debriefed.html, 22 December 2026).
// Eight stop the release. Two only warn, because a graph in two pieces can be a choice.
'use strict';
const fs = require('fs');
const path = require('path');

const plain = t => t.replace(/[*_`]|\[([^\]]*)\]\([^)]*\)/g, (_, text) => text || '');

function circle(edges) {
  const next = new Map();
  for (const e of edges) { if (!next.has(e.from)) next.set(e.from, []); next.get(e.from).push(e.to); }
  const state = new Map();   // 1 on the way, 2 done
  const visit = n => {
    if (state.get(n) === 1) return true;
    if (state.get(n) === 2) return false;
    state.set(n, 1);
    const found = (next.get(n) || []).some(visit);
    state.set(n, 2);
    return found;
  };
  return [...next.keys()].some(visit);
}

function pieces(ids, edges) {
  const near = new Map(ids.map(i => [i, []]));
  for (const e of edges) if (near.has(e.from) && near.has(e.to)) { near.get(e.from).push(e.to); near.get(e.to).push(e.from); }
  const seen = new Set();
  let count = 0;
  for (const start of ids) {
    if (seen.has(start)) continue;
    count++;
    const todo = [start];
    while (todo.length) { const n = todo.pop(); if (!seen.has(n)) { seen.add(n); todo.push(...near.get(n)); } }
  }
  return count;
}

// one graph: name is the file's name, text the article's markdown or null, exists(slug) whether an article is there
function graphFaults(name, g, text, exists) {
  const stop = [], warn = [];
  const nodes = g.nodes || [], edges = g.edges || [], ids = nodes.map(n => n.id), known = new Set(ids);
  const show = e => `${e.from} ${e.rel} ${e.to}`;
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) stop.push(`two nodes are called "${id}"`);
  const seen = new Set();
  for (const e of edges) {
    if (!known.has(e.from) || !known.has(e.to)) stop.push(`the edge "${show(e)}" has an end that is not a node`);
    if (e.from === e.to) stop.push(`the edge "${show(e)}" goes from a node to itself`);
    if (seen.has(show(e))) stop.push(`the edge "${show(e)}" is there twice`);
    seen.add(show(e));
  }
  if (circle(edges.filter(e => e.rel === 'depends-on'))) stop.push('its depends-on edges go in a circle');
  for (const a of (g.links || {}).articles || []) if (!exists(a)) stop.push(`it links to the article "${a}", which does not exist`);
  if (text === null || g.slug !== name) stop.push(`it belongs to no article (its slug is "${g.slug}")`);
  else {
    const read = plain(text);
    for (const q of g.quotes || []) if (!text.includes(q.text) && !read.includes(q.text))
      stop.push(`this quote is not in the article, word for word: "${q.text}". Copy the sentence as the article has it now`);
  }
  const joined = new Set(edges.flatMap(e => [e.from, e.to]));
  for (const id of ids) if (!joined.has(id)) warn.push(`the node "${id}" is on no edge`);
  const n = pieces(ids, edges);
  if (n > 1) warn.push(`it is in ${n} pieces`);
  return { stop, warn };
}

function check(ROOT, errors, warnings) {
  const articles = path.join(ROOT, 'admin/content/articles'), dir = path.join(articles, 'graphs');
  if (!fs.existsSync(dir)) return 0;
  const source = slug => path.join(articles, `${slug}.md`);
  const exists = slug => fs.existsSync(source(slug)) || fs.existsSync(path.join(ROOT, 'articles', `${slug}.html`));
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
  for (const f of files) {
    const name = f.slice(0, -5), where = `admin/content/articles/graphs/${f}`;
    let g;
    try { g = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); }
    catch (e) { errors.push(`${where}: not JSON: ${e.message}`); continue; }
    const text = fs.existsSync(source(name)) ? fs.readFileSync(source(name), 'utf8') : null;
    const { stop, warn } = graphFaults(name, g, text, exists);
    for (const s of stop) errors.push(`${where}: ${s}`);
    for (const w of warn) warnings.push(`${where}: ${w}`);
  }
  return files.length;
}

module.exports = { check, graphFaults };
