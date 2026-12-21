const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1400,height:900}});
for (const d of ['01-Formats','02-Themes','03-Nature','04-Life-and-Space']){ await p.goto('file:///tmp/claude-0/s/286747600636/scratchpad/gpt/x/Demos/'+d+'.html'); await p.waitForTimeout(2500); await p.screenshot({path:'demo-'+d+'.png'});
 console.log(d, (await p.evaluate(()=>document.body.innerText)).slice(0,400).replace(/\n+/g,' / '));}
await b.close();})();
