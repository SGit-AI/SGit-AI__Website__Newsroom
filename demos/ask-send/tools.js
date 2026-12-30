// The register: one entry for each thing the assistant can do. The page offers, the persona allows, the person switches on.
export const PAGES={home:'Send',vaults:'Vaults',learn:'How it works',area:'User area'};
const o=(p={},r=[])=>({type:'object',properties:p,required:r,additionalProperties:false}),s=(d,e)=>({type:'string',description:d,...(e?{enum:e}:{})}),n=(d,a,b)=>({type:'integer',description:d,minimum:a,maximum:b});
export const TOOLS=[
{name:'docs.search',title:'Search our own pages',group:'Documentation',pages:'open',effect:'read',output:'ours',leaves:'three titles and one line of each',uses:'/llms.txt and the Markdown copy of each page',input:o({words:s('What to look for')},['words'])},
{name:'docs.read',title:'Read one section',group:'Documentation',pages:'open',effect:'read',output:'ours',leaves:'the text of that section',uses:'the Markdown copy of the page',input:o({page:s('Page',['home','vaults','learn']),section:s('Heading')},['page'])},
{name:'page.look',title:'Look at this page',group:'This page',pages:'open',effect:'read',output:'ours',leaves:'the headings and the names of the buttons, never what you typed',uses:'new: a list of parts that each page publishes',input:o()},
{name:'page.show',title:'Show where it is',group:'This page',pages:'open',effect:'undo',output:'ours',leaves:'nothing new',uses:'new',input:o({part:s('A part from page.look')},['part'])},
{name:'page.go',title:'Open another page',group:'This page',pages:'open',effect:'undo',output:'ours',leaves:'the name of the page',uses:'new',input:o({page:s('Page',['home','vaults','learn'])},['page'])},
{name:'send.prepare',title:'Fill in the send form',group:'Send',pages:['home'],effect:'undo',output:'ours',leaves:'the choices, never the file or its name',uses:'new: the form of the page. The person presses Send',input:o({ends:n('Days until it ends',1,30),downloads:n('How many downloads',1,20)})},
{name:'vaults.list',title:'List my vaults',group:'Vaults',pages:['vaults'],effect:'read',output:'people',leaves:'the names of your vaults, never a key',uses:'the list of the vaults page',input:o()},
{name:'vaults.history',title:'Read the history of a vault',group:'Vaults',pages:['vaults'],effect:'read',output:'people',leaves:'the messages of the versions',uses:'vault.history',input:o({vault:s('The id in the list')},['vault'])},
{name:'vaults.stop_sharing',title:'Stop sharing a vault',group:'Vaults',pages:['vaults'],effect:'ask',output:'ours',leaves:'whether it worked',uses:'new',input:o({vault:s('The id in the list')},['vault'])},
{name:'feedback.list',title:'Read my messages and answers',group:'Messages',pages:'open',effect:'read',output:'people',leaves:'your messages and the answers to them',uses:'the answers that this browser can read',input:o()},
{name:'feedback.draft',title:'Write a message to the team',group:'Messages',pages:'open',effect:'draft',output:'ours',leaves:'nothing until you press Send',uses:'the form of Messages',input:o({text:s('The message')},['text'])},
{name:'debug.read',title:'Read the debug data',group:'Debug',pages:'open',effect:'read',output:'people',leaves:'addresses, times and faults, never a key or what you typed',uses:'the Timeline of this browser',input:o()}
];
export const EFFECT={read:['Reads','runs by itself'],undo:['Can be undone','runs, with Undo next to it'],draft:['Draft','you press Send'],ask:['Asks first','waits for your yes']};
export const PERSONAS={
visitor:{name:'A visitor',note:'No keys. Documentation and this page.',model:'a small model',tools:['docs.search','docs.read','page.look','page.show','page.go','send.prepare']},
ana:{name:'Ana',note:'Made up. This persona has vaults, so there are tools for them.',model:'a medium model',tools:['docs.search','docs.read','page.look','page.show','page.go','send.prepare','vaults.list','vaults.history','vaults.stop_sharing']},
builder:{name:'The builder',note:'Made up. This browser is set up for Messages.',model:'a large model',tools:TOOLS.map(t=>t.name)}};
export const onPage=(t,p)=>p!=='area'&&(t.pages==='open'||t.pages.includes(p));
// The one place where it is decided. Asked again before each call, and not only when the list is made.
export const offered=(page,persona,off)=>TOOLS.filter(t=>onPage(t,page)&&PERSONAS[persona].tools.includes(t.name)&&!off.has(t.name));
