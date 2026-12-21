// gs-vs: two answers to one brief
{let b='';
b+=col(50,130,630,420,'Our secret strip (December 2026)',TEAL,['Goal: move the secret itself, safely','Data: real bytes, up to about 4 KB','Error correction: Reed-Solomon, CRC32','Looks like: a ribbon, noise, a skyline','Tested: 8 treatments incl. JPEG and resize','Survives: JPEG 50, resizing, WebP','Instructions for the recipient: none','A working decoder, in the browser'],40);
b+=col(720,130,630,420,'ChatGPT\u2019s SGit Send Studio',ORANGE,['Goal: make the image explain itself','Data: synthetic sample bytes only','Error correction: none, by design','Looks like: 23 illustrated designs','Tested: 370 drawing checks, 97 round trips','Survives: the original PNG; 4 KiB breaks','Tells the person what to do: every card','A design prototype, offline, no crypto'],40);
b+=bar(580,80,'Two halves of one product: a channel that survives the trip, and a picture that tells you what to do.','Neither is live. Both are beta experiments; none of the sample cards holds a real key or password.');
run('gs-vs',1400,710,'Two answers to one brief','What we built, and what ChatGPT built from our article',b,'newsroom.sgit.ai');}
// gs-strip: the identification strip
{let b='';const F=[['id','83'],['version','1'],['design','0-22'],['theme','0-3'],['palette','index'],['size','64 B-4 KiB'],['label','0 = Discreet'],['checksum','mod 251']];
const C=['#0F2A2E','#5B8A8F','#BFD9D6','#F4F1E8'];
F.forEach(([t,v],i)=>{const x=50+i*163;b+=`<rect x="${x}" y="140" width="153" height="150" rx="12" fill="#fff" stroke="${INK}" stroke-width="2"/>`+T(x+76,174,'byte '+(i+1),14,GREY,'text-anchor="middle" font-weight="700"')+T(x+76,204,t,18,INK,'text-anchor="middle" font-weight="700"')+T(x+76,232,v,14,BODY,'text-anchor="middle"');
 for(let k=0;k<4;k++)b+=`<rect x="${x+14+k*32}" y="250" width="28" height="26" fill="${C[(i*3+k*7)%4]}" stroke="#999" stroke-width="0.5"/>`;});
b+=T(50,330,'8 public bytes \u00d7 4 marks each = the 32 marks in the strip at the bottom of every card. Each mark is one of 4 colours, so it holds 2 bits.',16,BODY);
b+=T(50,358,'Checksum: start at 157, then value = (value \u00d7 17 + byte) mod 251 over the first 7 bytes. The website card adds 8 to the label code.',16,BODY);
b+=bar(390,80,'The strip says which card this is. It does not say who sent it, and it hides nothing.','The reader picks the nearest of the 4 colours and checks the result against the known sample. There is no error correction.');
run('gs-strip',1400,520,'The reading strip','Every card ends in 32 marks that identify it',b,'From the SGit Send guide \u2022 newsroom.sgit.ai');}
