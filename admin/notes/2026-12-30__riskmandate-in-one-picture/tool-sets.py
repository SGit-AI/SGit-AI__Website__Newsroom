import json
# id, can, abp, what could happen, undo, what stops it
R=lambda *a:dict(zip(('id','can','abp','could_happen','undo','to_stop_it'),a))
S=[
('chat','💬','The chat itself','always on',[
 R('chat.read','Read what I write and the files that I give it','read.file.project','What I paste is on the computers of the company that runs it.','can not be unread','Do not paste it. Look at the data settings of your account.')]),
('memory','🧠','Memory and old chats','settings of your account',[
 R('memory.read','Remember me, and read my old chats','read.record.history','Something that I said for one reason comes back in another place.','can not be unread','Turn memory off, or use a temporary chat.'),
 R('memory.write','Keep new things about me',None,'It keeps something that is wrong, or private.','can be deleted by hand','Turn memory off, and look at what it has.')]),
('web','🌍','The web','tools of the chat',[
 R('web.reach','Search, and open pages','send.endpoint.world','The words of a search leave the chat. A page can have text that tries to give it orders.','can not be unsent','Turn web search off for this chat.')]),
('code','⚙️','Running code in its own box','tools of the chat',[
 R('code.self','Run programs in a closed box, and make files','execute.process.self','A result is wrong, and it looks exact.','can be done again','Turn code execution off.')]),
('mail','✉️','My mail','connectors',[
 R('mail.read','Read my mail','read.message.tenant','It sees letters from my bank, my doctor, and links to reset my passwords.','can not be unread','Disconnect the mail connector.'),
 R('mail.draft','Write drafts',None,'A draft is wrong, and I send it without reading it.','can be deleted','Turn the draft tool off in the connector.'),
 R('mail.send','Send mail in my name','send.message.world','Somebody gets a message that I never read.','can not be unsent','Block the send tool. In Claude, to be asked each time, set it to Always ask: with Needs approval it can send without asking.'),
 R('mail.delete','Move or delete mail',None,'A message is not there when I need it.','with some work','Turn those tools off in the connector.')]),
('calendar','📅','My calendar','connectors',[
 R('calendar.read','See where I am, and with whom',None,'It knows when the house is empty.','can not be unread','Disconnect the calendar.'),
 R('calendar.write','Make or change meetings, and invite people',None,'Other people get an invitation in my name.','with some work','Block the writing tools. In Claude, to be asked each time, set them to Always ask.')]),
('files','🗂️','My files in the cloud','connectors',[
 R('files.read','Read all the files of my cloud account','read.file.host','It reads the folder of the family, or of a client, and not only the one I was thinking of.','can not be unread','Disconnect it, or connect an account that has only what it needs.'),
 R('files.write','Change or make files in the cloud','write.file.host','A shared file changes, and other people work from it.','with some work','Give it read access only.'),
 R('files.delete','Delete files in the cloud','delete.file.host','Other people lose a file that they need.','for some days, in the bin','Give it read access only.'),
 R('files.share','Share a cloud file with other people',None,'A private file is open to somebody else.','can not be unread','Turn the sharing tool off.')]),
('browser','🧭','My browser, signed in as me','extension or app',[
 R('browser.see','See the pages that I have open','read.record.browsing','It sees a page that I forgot was open.','can not be unread','Use a separate browser profile for it.'),
 R('browser.act','Click and fill in forms as me','authenticate-as.credential.tenant','It buys, accepts or posts something, because the site thinks that it is me.','it depends on the site','Allow only the sites that it needs, and never the bank.')]),
('computer','💻','The computer where it works','apps and command lines',[
 R('computer.read','Read the files on that computer','read.file.host','It finds passwords and keys in files that I forgot.','can not be unread','Run it in a container, or in an account of its own.'),
 R('computer.change','Change or delete files on that computer','delete.file.host','Work is gone that had no copy.','only with a copy','Keep a copy, and let it work in one folder.'),
 R('computer.run','Run any program as me','execute.process.host','One command does more than the words around it say.','it depends on the program','Let it ask for each command, or run it in a container.'),
 R('computer.keys','Read the keys and passwords on that computer','read.credential.host','Who has the key can do all that the key can do.','only with a new key','Do not keep keys where it runs.'),
 R('computer.self','Change its own settings and permissions','grant.credential.self','It gives itself something that I said no to.','with some work','Keep the settings in a place where it can not write.')]),
('publish','📣','Publishing and code','connectors and keys',[
 R('publish.code','Change my code where it is kept','write.repository.tenant','A change goes to a project that I did not mean.','with some work','Take its access away, or give it a key for one project only.'),
 R('publish.world','Put something on the internet in my name','create.record.world','People read it before I do.','copies stay','Take away its key for publishing, and do the last step yourself.')]),
('money','💳','Money and paid services','connectors and keys',[
 R('money.spend','Use services that cost money','write.budget.tenant','It does the same thing a hundred times, and each one has a price.','money is gone','Take its key away. If it needs one, set a limit at the service.')]),
('later','⏰','Working when I am not there','tools and settings',[
 R('later.schedule','Start again by itself, at a time','create.schedule.tenant','It is still working on something that I forgot.','can be stopped','Turn scheduled tasks off, and delete the ones that are there.'),
 R('later.agents','Start other agents',None,'They have what it has, and I never spoke to them.','with some work','Turn that tool off.')]),
]
U=[('write','Write and think with me',{'chat.read':'yes','memory.read':'ask','web.reach':'ask','code.self':'yes'}),
('research','Find things out',{'chat.read':'yes','web.reach':'yes','code.self':'yes','memory.read':'ask','files.read':'ask'}),
('mail','Help with my mail and my days',{'chat.read':'yes','code.self':'yes','mail.read':'yes','mail.draft':'yes','mail.send':'ask','mail.delete':'ask','calendar.read':'yes','calendar.write':'ask','web.reach':'ask'}),
('code','Write code with me',{'chat.read':'yes','code.self':'yes','web.reach':'yes','computer.read':'ask','computer.change':'ask','computer.run':'ask','publish.code':'ask'}),
('shop','Help me run something small',{'chat.read':'yes','files.read':'ask','files.write':'ask','mail.read':'yes','mail.draft':'yes','mail.send':'ask','web.reach':'yes','publish.world':'ask','money.spend':'ask'})]
d={'format':'riskmandate-starter tool sets, trial 1','what':'Building blocks. Take the sets that are on for this agent, and leave the others. Words here are examples: change them to what is true for this person.','abp':'The identifier in the vocabulary of the Agent Behaviour Policy, v0.3.0. null means that there is no identifier for it yet.','sets':[dict(id=a,icon=b,name=c,where=w,rows=r) for a,b,c,w,r in S],'uses':[dict(id=a,name=b,start=c,rest='never') for a,b,c in U],'note':'start and rest are only a first proposal for the things that the agent has. The person says yes to each one.'}
json.dump(d,open('templates/tool-sets.json','w'),indent=1,ensure_ascii=False);print(sum(len(x[4]) for x in S),len(S))
ids={r['abp'] for x in S for r in x[4] if r['abp']};v={c['id'] for c in json.load(open('../../p16/v/claude-code-web/data/vocabulary/capabilities.json'))['capabilities']};print('unknown:',ids-v)
def ex(f,name,product,use,on,notknown,until,chg={}):
    s=dict(next(u[2] for u in U if u[0]==use));s.update(chg);rows=[]
    for a,_,c,w,rr in S:
        for r in rr:
            has='yes' if a in on or r['id'] in on else 'not known' if r['id'] in notknown else 'no'
            rows.append(dict(id=r['id'],can=r['can'],abp=r['abp'],has=has,known_by={'yes':'the agent sees the tool','no':'the agent does not see it','not known':'nobody could tell'}[has],wanted=s.get(r['id'],'never') if has!='no' else 'yes' if s.get(r['id'])=='yes' else 'not said',to_stop_it=r['to_stop_it']))
    json.dump(dict(format='riskmandate-starter my agent, trial 1',example='made up: this person and this agent do not exist',agent=dict(name=name,product=product,**{'for':next(u[1] for u in U if u[0]==use)}),as_at='2026-12-29',rows=rows,licence=dict(accepted_by='',until=until,note='A draft. It is a licence when the person has read it and said yes.')),open('examples/'+f,'w'),indent=1,ensure_ascii=False)
ex('ana-mail-helper.json','Mail helper of Ana','a chat assistant with a mail, a calendar and a files connector','mail',{'chat','memory','web','code','mail','calendar','files'},{'later.schedule'},'2027-03-29')
ex('rui-code-helper.json','Code helper of Rui','a coding agent in a cloud environment with keys for other services','code',{'chat','web','code','computer','publish','files','money','later'},{'memory.read'},'2027-03-29')
ex('empty-chat.json','A chat with nothing connected','a chat assistant, no connectors','write',{'chat','code'},{'memory.read','memory.write','web.reach'},'2027-03-29')
