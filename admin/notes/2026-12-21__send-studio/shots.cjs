const {chromium}=require('playwright');
const U='file:///tmp/claude-0/s/286747600636/scratchpad/gpt/x/SGit-Send-Studio.html';
(async()=>{
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1400,height:1000},deviceScaleFactor:1});
 await p.goto(U); await p.waitForTimeout(2500);
 const opts=await p.evaluate(()=>Object.fromEntries(['purpose','design','palette','size','dest'].map(id=>[id,[...document.getElementById(id).options].map(o=>o.value+'='+o.text)])));
 console.log(JSON.stringify(opts));
 await p.selectOption('#purpose',{label:'Encrypted message'}).catch(e=>console.log('p',e.message));
 await p.selectOption('#design',{label:'Saturn'}).catch(e=>console.log('d',e.message));
 await p.waitForTimeout(1200); await p.screenshot({path:'a-studio.png'});
 await p.selectOption('#dest',{index:1}); await p.waitForTimeout(1000); await p.screenshot({path:'b-website.png'});
 await p.selectOption('#dest',{index:0});
 await p.click('#try'); await p.waitForTimeout(2500); await p.screenshot({path:'c-try.png'});
 const btns=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent).map(e=>(e.id||'')+'|'+e.textContent.trim().slice(0,40)));
 console.log('AFTER TRY',btns.join(' ; '));
 await p.keyboard.press('Escape'); await p.waitForTimeout(500);
 await p.goto(U); await p.waitForTimeout(2000);
 await p.click('#compare'); await p.waitForTimeout(2000); await p.screenshot({path:'d-compare.png'}); await p.keyboard.press('Escape');
 for (const t of ['gallery','open','lab']) { await p.goto(U); await p.waitForTimeout(1500); await p.click(`[data-tab="${t}"]`); await p.waitForTimeout(2000); await p.screenshot({path:`e-${t}.png`,fullPage:true});
   const c=await p.evaluate(()=>[...document.querySelectorAll('button,select,input')].filter(e=>e.offsetParent).map(e=>e.tagName+'|'+(e.id||'')+'|'+(e.textContent||'').trim().slice(0,30)).join(' ; ')); console.log(t,c.slice(0,1500)); }
 await p.goto(U); await p.waitForTimeout(1500); await p.click('#help'); await p.waitForTimeout(1500); await p.screenshot({path:'f-help.png'});
 await b.close();})();
