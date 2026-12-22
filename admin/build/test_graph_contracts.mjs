// The contracts on article graphs can fail: one fault planted for each, and one graph that has none.
// Run: node admin/build/test_graph_contracts.mjs
import { createRequire } from 'node:module';
const { graphFaults } = createRequire(import.meta.url)('./graph_contracts.js');
const text = 'A person reads the **contract**. See [the proof](/articles/other.html) for the rest.';
const good = () => ({ slug: 'one', nodes: [{ id: 'a' }, { id: 'b' }, { id: 'c' }],
  edges: [{ from: 'a', to: 'b', rel: 'depends-on' }, { from: 'b', to: 'c', rel: 'extends' }],
  links: { articles: ['other'] }, quotes: [{ text: 'A person reads the contract. See the proof' }] });
const run = (change, t = text) => { const g = good(); change(g); return graphFaults('one', g, t, s => s === 'other'); };
let failed = 0;
const ok = (name, pass) => { console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}`); if (!pass) failed++; };
const stops = (name, change, words, t) => { const r = run(change, t); ok(`stops: ${name}`, r.stop.length > 0 && r.stop.some(s => s.includes(words))); };
const warns = (name, change, words) => { const r = run(change); ok(`warns only: ${name}`, r.stop.length === 0 && r.warn.some(s => s.includes(words))); };

const clean = run(() => {});
ok('a good graph has no fault and no warning', clean.stop.length === 0 && clean.warn.length === 0);
stops('two nodes with one id', g => g.nodes.push({ id: 'a' }), 'two nodes');
stops('an edge to a node that is not there', g => { g.edges[1].to = 'z'; }, 'not a node');
stops('an edge to itself', g => g.edges.push({ from: 'a', to: 'a', rel: 'extends' }), 'itself');
stops('an edge twice', g => g.edges.push({ ...g.edges[0] }), 'twice');
stops('a circle of dependencies', g => g.edges.push({ from: 'b', to: 'a', rel: 'depends-on' }), 'circle');
stops('a link to nowhere', g => g.links.articles.push('nowhere'), 'does not exist');
stops('a quote that lost a word', g => { g.quotes[0].text = 'A person the contract'; }, 'word for word');
stops('an article that was reworded', () => {}, 'word for word', 'A person checks the contract.');
stops('the slug of another article', g => { g.slug = 'two'; }, 'no article');
stops('no article', () => {}, 'no article', null);
warns('a node on no edge', g => g.nodes.push({ id: 'd' }), 'no edge');
warns('a graph in two pieces', g => { g.nodes.push({ id: 'd' }, { id: 'e' }); g.edges.push({ from: 'd', to: 'e', rel: 'extends' }); }, '2 pieces');
console.log(failed ? `${failed} failed` : 'graph contracts: all passed');
process.exit(failed ? 1 : 0);
