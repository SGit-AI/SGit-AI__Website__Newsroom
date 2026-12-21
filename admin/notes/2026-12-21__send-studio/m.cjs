const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
await p.goto('file:///tmp/claude-0/s/286747600636/scratchpad/gpt/x/SGit-Send-Studio.html');await p.waitForTimeout(2500);
console.log('sw',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.screenshot({path:'m-studio.png'}); await p.click('[data-tab="open"]'); await p.waitForTimeout(1500); await p.screenshot({path:'m-open.png'});
await p.click('[data-tab="lab"]'); await p.waitForTimeout(1500); await p.screenshot({path:'m-lab.png'});await b.close();})();
