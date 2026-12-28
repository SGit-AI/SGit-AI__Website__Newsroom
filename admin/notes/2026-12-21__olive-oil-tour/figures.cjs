const {chromium}=require('playwright');
const INK='#1A1917',TEAL='#0F766E',ORANGE='#C2410C',BLUE='#1F4FD1',GREY='#8A8780',BODY='#3C3A36',PURPLE='#6D28D9';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const T=(x,y,s,size,fill,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const box=(x,y,w,h,t,subs,c,fill='#fff')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${c}" stroke-width="2.5"/>`+T(x+16,y+30,t,17,c,'font-weight="700"')+(subs||[]).map((s,i)=>T(x+16,y+54+i*21,s,14,BODY)).join('');
const arr=(x1,y1,x2,y2,c=GREY)=>{const a=Math.atan2(y2-y1,x2-x1),h=12;const p1=[x2-h*Math.cos(a-0.45),y2-h*Math.sin(a-0.45)],p2=[x2-h*Math.cos(a+0.45),y2-h*Math.sin(a+0.45)];return `<line x1="${x1}" y1="${y1}" x2="${x2-8*Math.cos(a)}" y2="${y2-8*Math.sin(a)}" stroke="${c}" stroke-width="2.5"/><path d="M${x2},${y2} L${p1[0]},${p1[1]} L${p2[0]},${p2[1]} Z" fill="${c}"/>`;};
const svg=(w,h,title,sub,body,foot)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Inter,ui-sans-serif,system-ui,sans-serif"><rect width="${w}" height="${h}" fill="#F7F6F2"/>${T(48,62,title,34,INK,'font-family="Georgia,serif"')}${T(48,96,sub,17,BODY)}${body}${T(w-48,h-22,foot,13,GREY,'text-anchor="end"')}</svg>`;
const figs={};
const pill=(x,y,w,t,c)=>`<rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="${c}"/>`+T(x+w/2,y+20,t,14,"#fff",`text-anchor="middle" font-weight="700"`);
const RED='#B91C1C',GREEN='#15803D',AMBER='#B45309';
const col=(x,y,w,h,title,c,lines,gap=36)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="${c}" stroke-width="2.5"/>`+T(x+22,y+38,title,19,c,'font-weight="700"')+lines.map((l,i)=>T(x+22,y+78+i*gap,l,15,BODY)).join('');
const bar=(y,h,t1,t2)=>`<rect x="60" y="${y}" width="1280" height="${h}" rx="12" fill="${INK}"/>`+T(84,y+38,t1,18,'#fff','font-weight="700"')+(t2?T(84,y+66,t2,15,'#fff'):'');
const run=(n,W,H,title,sub,b,foot)=>{figs[n]=svg(W,H,title,sub,b,foot);};
const wrap=(x,y,s,max,size,fill,lh=20,extra='')=>{const w=s.split(' ');let l='',k=0,o='';w.forEach(z=>{if((l+' '+z).trim().length>max){o+=T(x,y+k*lh,l.trim(),size,fill,extra);k++;l=z}else l+=' '+z});return o+T(x,y+k*lh,l.trim(),size,fill,extra);};
{
const W=1400;let b='';
const n=(x,y,w,k,t,s,c)=>`<rect x="${x}" y="${y}" width="${w}" height="112" rx="12" fill="#fff" stroke="${c}" stroke-width="2.5"/><circle cx="${x+30}" cy="${y+32}" r="17" fill="${c}"/>`+T(x+30,y+38,k,16,'#fff','text-anchor="middle" font-weight="700"')+T(x+56,y+38,t,18,INK,'font-weight="700"')+s.map((l,i)=>T(x+18,y+70+i*22,l,15,BODY)).join('');
const lab=(x,y,t,c)=>T(x,y,t,14,c,'font-weight="700"');
const row=(y,t,c)=>T(48,y,t,17,c,'font-weight="700"');
b+=row(148,'THE CASE: one farmer, one can of oil',TEAL);
b+=n(48,164,390,'1','From the can to the table',['The law, the costs, the flow,','and a prototype shop.'],TEAL)+n(505,164,390,'2','The maker holds the customer',['Why the chain had control,','and why that can move.'],TEAL)+n(962,164,390,'3','What already exists',['Shipping from 1 customer to 100,','and what not to rebuild.'],TEAL);
b+=arr(440,220,501,220)+arr(897,220,958,220);
b+=arr(243,278,243,368,TEAL)+lab(258,328,'the oil becomes many products',TEAL)+arr(700,278,700,368,TEAL)+lab(715,328,'start with those who trust you',TEAL)+arr(1157,278,1157,368,TEAL)+lab(1172,328,'reuse, then connect',TEAL);
b+=row(358,'THE BUSINESS',ORANGE);
b+=n(48,372,390,'4','The product is the experiment',['Story, custom orders, open prices:','scale the workflow, not the volume.'],ORANGE)+n(505,372,390,'5','The shop that sells time',['Make one sale, fulfil it, and','hold no stock until orders say so.'],ORANGE)+n(962,372,390,'6','A factory for makers',['Sell the workflows to many makers,','and never be the next middleman.'],ORANGE);
b+=arr(440,428,501,428)+arr(897,428,958,428);
b+=arr(200,486,200,576,ORANGE)+lab(215,536,'custom orders need a team',ORANGE)+arr(700,486,540,576,ORANGE)+lab(650,536,'what you learn gets written down',ORANGE)+arr(1110,486,1110,576,ORANGE)+lab(1125,536,'each with their own keys',ORANGE);
b+=n(48,580,310,'7','One chat is one desk',['A small team of agents,','one job each.'],BLUE)+n(379,580,310,'8','Compression you control',['Short files, chosen by you,','instead of a long chat.'],BLUE)+n(710,580,310,'9','Memory is a lifecycle',['What gets written, trusted,','merged and forgotten.'],BLUE)+n(1041,580,311,'10','Claude, its own account',['Bound the damage before','anything goes wrong.'],BLUE);
b+=arr(359,636,377,636)+arr(690,636,708,636)+arr(1021,636,1039,636);
b+=row(724,'HOW IT RUNS: agents, short files and a memory you own',BLUE);
run('ot-map',W,770,'Ten articles, one argument','Read across for the order. The arrows down show what each idea hands to the next row.',b,'newsroom.sgit.ai');
}
{
let b='';const d=JSON.parse(require('fs').readFileSync('tokens.json'));const mx=d[0][1];const L=430,WW=780;
d.forEach(([t,v,s],i)=>{const y=140+i*78,w=Math.max(4,v/mx*WW);b+=T(48,y+22,t,17,INK,'font-weight="700"')+T(48,y+44,s,14,BODY)+`<path d="M${L},${y+6} h${w-Math.min(4,w/2)} a4,4 0 0 1 4,4 v24 a4,4 0 0 1 -4,4 h-${w-Math.min(4,w/2)} Z" fill="${TEAL}"/>`+T(L+w+16,y+28,v.toLocaleString('en-GB'),17,INK,'font-weight="700"');});
b+=`<line x1="${L}" y1="136" x2="${L}" y2="${140+d.length*78-20}" stroke="${GREY}" stroke-width="1"/>`;
run('ot-layers',1400,600,'The same ten articles, five sizes','Tokens an AI has to read at each layer, counted with an open tokenizer on 21 December 2026.',b,'o200k_base tokenizer; Claude counts differently, the ratios are what matter');
}
{
let b='';
const s=[['Short files','What we know today: articles,','summaries and sources, chosen','and maintained by people.',TEAL],['The prompt','One page: the idea, the status,','the links in order, and the','rules for the debate.',ORANGE],['A fresh chat','It reads the page and the links,','says what it could not open,','then takes one topic.',BLUE],['The wrap-up','One page back: what you agreed,','what is open, and what to','test next.',PURPLE]];
s.forEach((q,i)=>{const x=48+i*334;b+=box(x,150,300,140,q[0],q.slice(1,4),q[4]);if(i<3)b+=arr(x+302,220,x+332,220);});
b+=`<path d="M1200,292 V360 H198 V304" fill="none" stroke="${GREY}" stroke-width="2.5"/><path d="M198,292 l-6,13 h12 Z" fill="${GREY}"/>`+T(700,350,'you send it to me, and what holds up goes back into the files',15,BODY,'text-anchor="middle" font-weight="700"');
b+=`<rect x="48" y="392" width="1302" height="84" rx="12" fill="${INK}"/>`+T(72,428,'The chat can be thrown away. The files stay.',19,'#fff','font-weight="700"')+T(72,456,'The next conversation, yours or mine, in ChatGPT or Claude, starts from the updated page.',15,'#fff');
run('ot-loop',1400,530,'A memory made of files, not of chats','How a new conversation starts from where we are, and how it changes where we are.',b,'newsroom.sgit.ai');
}
(async()=>{const br=await chromium.launch();for(const [n,s] of Object.entries(figs)){const m=s.match(/width="(\d+)" height="(\d+)"/);const p=await br.newPage({viewport:{width:+m[1],height:+m[2]}});await p.setContent(`<html><body style="margin:0">${s}</body></html>`);await p.screenshot({path:n+'.png'});}await br.close();})();
