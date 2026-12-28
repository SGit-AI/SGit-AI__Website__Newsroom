// nr-loop: the newsroom loop
{let b='';const St=[['1. A thought',TEAL,['A voice memo,','a question, a','meeting coming up']],['2. Research',BLUE,['Sources found,','numbers checked,','claims corrected']],['3. An article',PURPLE,['In my voice,','linked to what','came before']],['4. Used',ORANGE,['A link to a friend,','a brief for an','agent, a reply']],['5. Evolves',GREEN,['Challenged, then','the next article','links forward']]];
St.forEach(([t,c,l],i)=>{const x=50+i*264;b+=col(x,130,244,200,t,c,l,30);if(i<4)b+=arr(x+244,230,x+264,230,INK);});
b+=bar(360,80,'Low overhead for the person with the ideas: say it, and it becomes researched, linked knowledge.','Each article is a report, a snapshot of where we are, and a link in how the idea evolved.');
run('nr-loop',1400,490,'The newsroom loop','Why this is the first time I have felt this productive',b,'newsroom.sgit.ai');}
// nr-copy: if someone copies the idea
{let b='';const O=[['They do it all',TEAL,['Great: we learn','from it']],['We collaborate',BLUE,['Two teams on','one problem']],['The market is big',PURPLE,['Room for','more than one']],['They get stuck',ORANGE,['At a part I solved,','so they need help']]];
b+=`<rect x="520" y="130" width="360" height="80" rx="16" fill="${INK}"/>`+T(700,178,'Someone copies an idea',22,'#fff','text-anchor="middle" font-weight="700"');
O.forEach(([t,c,l],i)=>{const x=50+i*335;b+=box(x,290,305,110,t,l,c);b+=arr(700,210,x+152,290,c);});
b+=bar(440,80,'Copying is not the risk. The risk is that nobody moves.','Acting on an idea needs the right place, timing, skills and resources: the Venn of a follow-up.');
run('nr-copy',1400,570,'If someone copies the idea','Four outcomes, none of them bad for me',b,'newsroom.sgit.ai');}
