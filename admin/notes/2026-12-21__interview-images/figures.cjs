// iv-path: from text to a picture
{let b='';const St=[['1. Text on PKI',TEAL,['Encrypted to the','recipient, signed','by the sender']],['2. As an image',BLUE,['Pastes into any','chat, unlike 5 KB','of ciphertext']],['3. A QR code',PURPLE,['Friendly, and it','worked for a link','with a key']],['4. A URL + an image',ORANGE,['No key after the #,','the page could be','a company\u2019s own']],['5. Make it good',GREEN,['Branded, readable,','says what it is','and what to do']]];
St.forEach(([t,c,l],i)=>{const x=50+i*264;b+=col(x,130,244,200,t,c,l,30);if(i<4)b+=arr(x+244,230,x+264,230,INK);});
b+=bar(360,80,'The crypto does not change. Only the packaging does.','Each step came from the one before it, in two days: an idea, our strip, then ChatGPT\u2019s cards.');
run('ivw-path',1400,490,'From a secret to a picture','The path I walked on 20 and 21 December 2026',b,'newsroom.sgit.ai');}
// iv-first: the first swap
{let b='';
b+=box(60,140,380,130,'1. My public key, as an image',['I send it on WhatsApp','The card says, in clear text,','whose key it is and what it is for'],TEAL);
b+=box(510,140,380,130,'2. Check it another way',['Is it on pki.sgit.ai, signed?','Did it also come by email?','Do the channels agree?'],PURPLE);
b+=box(960,140,380,130,'3. A reply, encrypted to me',['Signed by the friend','Now both sides have keys','Everything after is sealed'],GREEN);
b+=arr(440,205,510,205,INK)+arr(890,205,960,205,INK);
b+=bar(310,80,'Trust on first use is the weak point of any PKI, so the first swap gets checked more than once.','The more independent ways a key can be verified, the more it can be trusted.');
run('ivw-first',1400,430,'The first swap','Where the scheme is weakest, and what covers it',b,'newsroom.sgit.ai');}
// iv-envelope: what the envelope says
{let b='';
b+=col(50,130,630,300,'The envelope can say',GREEN,['What this is: a key, a message, a password','What to do: open it here, reply, delete after','What to do after: change the password','How sensitive it is, as a colour','Which parts may be cached (like -imm)'],40);
b+=col(720,130,630,300,'The envelope never says',RED,['The secret itself','The key that opens it','Anything a stranger could use alone','Details the sender chose to hide (Discreet)'],40);
b+=bar(460,80,'Leak intent on purpose: a labelled secret gets handled well, an anonymous blob gets mishandled.','Decided per use case. The trade is usability against what an observer can learn.');
run('ivw-envelope',1400,590,'What the envelope may say','Metadata as a choice, not an accident',b,'newsroom.sgit.ai');}
// iv-chain: supply chain
{let b='';const P=[['Grower',TEAL],['Packer',BLUE],['Carrier',PURPLE],['Shop',ORANGE]];
b+=`<rect x="50" y="130" width="1300" height="110" rx="14" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`+T(74,166,'One image for the whole chain',19,INK,'font-weight="700"')+T(74,196,'Every player\u2019s public key, the steps,',15,BODY)+T(74,218,'and a sealed part for each step',15,BODY);
P.forEach(([t,c],i)=>{const x=560+i*190;b+=`<rect x="${x}" y="150" width="170" height="70" rx="10" fill="${c}"/>`+T(x+85,182,'Part '+(i+1),16,'#fff','text-anchor="middle" font-weight="700"')+T(x+85,204,'for the '+t.toLowerCase(),13,'#fff','text-anchor="middle"');});
P.forEach(([t,c],i)=>{const x=50+i*335;b+=box(x,290,305,110,t,['Opens part '+(i+1)+' only','Sees the steps, not','the others\u2019 data'],c);if(i<3)b+=arr(x+305,345,x+335,345,INK);});
b+=bar(430,80,'Each player opens only its own part. Swap a supplier, and the keys and the image change.','Today, data often travels whole through the chain and everyone along the way can read it.');
run('ivw-chain',1400,560,'A sealed supply chain','A use case I keep coming back to; illustrative',b,'Illustration \u2022 newsroom.sgit.ai');}
