# Start with the use case: ten jobs that Send can do for companies, a drop box that fits on any website, and how we find the people who need it, sgit.ai

> We now have a way to send files and secrets that is free, open source and has no lock-in, so it is time to take it to market. I wanted to start from the end, with the people who have the problem, and we looked for them. What we found changes the plan. In public forums, people ask how to receive something safely from a client more than they ask how to send it. So the thing to lead with is a drop box that any website can have, with a public key behind it. There is a working prototype with five sites, ours included. This is also a map of ten use cases, the four ways that a file can reach the owner, what I would not go after, and how somebody who takes a copy becomes a customer.

*Source: <https://newsroom.sgit.ai/articles/start-with-the-use-case.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Start with the use case: ten jobs that Send can do for companies, a drop box that fits on any website, and how we find the people who need it

# Start with the use case: ten jobs that Send can do for companies, a drop box that fits on any website, and how we find the people who need it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-24 · [article v1.3.0, 5 versions](versions/start-with-the-use-case.md) · [newsroom v0.15.2](https://newsroom.sgit.ai/admin/versions.html) · senduse-casesgo-to-marketdrop-boxpublic-keysmspsubject-access-requestsecurity-txtforksopen-sourcearticle

***Abstract:** We now have a way to send files and secrets that is free, open source and has no lock-in, so it is time to take it to market. I wanted to start from the end, with the people who have the problem, and we looked for them. What we found changes the plan. In public forums, people ask how to receive something safely from a client more than they ask how to send it. So the thing to lead with is a drop box that any website can have, with a public key behind it. There is a working prototype with five sites, ours included. This is also a map of ten use cases, the four ways that a file can reach the owner, what I would not go after, and how somebody who takes a copy becomes a customer.*

Every door with the same letter slot. Made with Nano Banana 3.

**Two days later:** [Send had its first release](send-0-2-the-first-release.md), and a file inside a picture is part of it.

## In short

- **Start with the job.** "Send us your papers" is a reason to come. "Encrypted file sharing" is a category.
- **People ask how to receive.** That is what we found in public forums, and it changes what we lead with.
- **So we lead with a drop box** that goes on any website. [Try it on five sites](https://newsroom.sgit.ai/demos/drop-box-anywhere/index.html).
- **A picture can carry the files too,** up to 32 MB, encrypted for one person. [Try that one](https://newsroom.sgit.ai/demos/files-in-a-picture/index.html).
- **We have half of it live.** The contact page of RiskMandate encrypts messages in your browser today.
- **Three jobs first:** a login for an IT provider, papers for an accountant, and a weakness in our own sites.
- **Our own websites go first.** One of the ten that we checked has a security.txt.
- **A copy of our code is a lead.** We count people who use it, copies that run, and people who come back.

## What people ask for

We looked for people who describe this problem in public, in their own words.

Three requests, from two public forums.

- **On the forum of Bitwarden, the password manager,** somebody asked in March 2021 for a way to receive files, passwords or notes from people with no account. It has 70 votes and 72 posts, and it is still open. One of the first posts describes what they did instead: "send them a 1-page document with instructions on how to .7zip the file".
- **On Spiceworks, where IT people help each other,** a small office needs tax numbers and financial papers from clients. "I wouldn’t want them to have to sign up for any accounts or even download any apps".
- **An IT provider wrote on 19 November this year** that a secure link for clients, with no account, "would be incredibly useful".

They all have the same shape: **a client, who is not technical, has to give something sensitive to a business.** The business has the problem, and the client has to do the work.

We did not find people asking for a secret inside a picture, or for a file kept in the sender's own Google Drive. Those are good answers. They are not the question that people type, so they are not the first sentence on the page.

## A drop box on any website

So turn it around. The business publishes a public key, and puts a box on its site. Whoever visits drops something there, and only the business can open it.

One drop box on four made-up websites, each with its own words and colours.

[The prototype](https://newsroom.sgit.ai/demos/drop-box-anywhere/index.html) has five sites, and you play both sides: the visitor who drops something, and the owner who opens it. The encryption is real. The sending is played by the page, and nothing leaves it.

It is one element, with the settings of the site. This is a proposal, and it is not released:

```

<send-box for="Harbour Lane"
  key="/.well-known/send-key.json"
  ask="Anything that we should know?"
  style="--send-colour:#8A4B08">
</send-box>

```

Three details make it more than an upload form:

- **The answer comes back encrypted too.** The visitor's browser puts a key in the message, so the owner can answer that person alone.
- **The key is a small public file.** People, websites and agents can read it. An agent can encrypt something for you without filling in a form.
- **The page says who can open it,** by name, right under the button.

## Where does the file land?

This is the question that the research made us ask, and it matters.

Four ways to reach the owner of the drop box, and what each one asks of the visitor.

For sending, your own Google Drive is a great answer: free, yours, and with no server of ours. **For a drop box it is the wrong way round.** The visitor would be the one who needs a Google account, and that is what people are trying to avoid.

- **A message can go in an e-mail,** as encrypted text. It is small and has no infrastructure at all.
- **A write-only box** takes things from anybody and shows them to nobody. RiskMandate has one today, for messages. The next step is files.
- **The Google Drive of the owner** is the one that I would like to try. Google lets you publish a small script that runs "as you, the owner of the script, no matter who accesses the web app". The visitor signs in to nothing, and the encrypted file would land in the Drive of the business, for free. We have not tried it, and size, speed and abuse all need an answer.

If the third one works, a small company can have its own drop box with no server, no monthly bill and no dependency on us.

## Or put the files in a picture

There is another way to carry files, and it needs no storage at all: the picture itself.

SGit Send already puts a password in a picture. With public keys we can go a lot further, because the picture no longer has to survive everything that a chat does to it. It only has to arrive as it was sent. So we tried it: **30 MB of files, encrypted, in one picture.** It took about a second to make, and the files came back bit for bit.

A photo on top, and under it the files, encrypted. This one carries 3 MB.

[Try it with your own picture](https://newsroom.sgit.ai/demos/files-in-a-picture/index.html). Paste somebody's public key and only they can open it, or use words that you say on a call. A zip file, a folder of photos or a report all work in the same way.

- **What it is good for:** a person has a chat or an e-mail, and nothing else. No server, no account, and no link that expires.
- **What it asks for:** send it as a file or a document. If a chat makes it smaller, as chats do with photos, the files are gone. There is a button in the page that shows it.
- **What fits:** the prototype stops at 32 MB. Your e-mail may stop before that.
- **What people can see:** that there is something in it. The files are encrypted, and they are not hidden.

And each time that somebody uses it, one more person has a public key. That is what I would like to grow.

## We go first

We should be using this everywhere, and we are closer than I thought. **[The contact page of RiskMandate](https://riskmandate.ai/contact.html) already does it for messages.** What you type is encrypted in your browser to a public key, and goes into a write-only box in an encrypted vault.

Then we checked ten of our websites. One of them, SGit Send, has a [security.txt](https://send.sgit.ai/.well-known/security.txt), the standard file that says where to report a weakness. The other nine do not, and that includes RiskMandate and this newsroom. None of the ten lets a visitor drop a file for us.

So this is the order that I would like:

- **1. RiskMandate:** add the file to the contact page, with the key as a public file beside it.
- **2. This newsroom:** a drop box for tips and corrections.
- **3. A security.txt on all ten,** which points to the same box.
- **4. "Send something to Dinis":** my own public key on a page. I make that key, in my browser, and no agent ever sees the private half.

It costs us little, and it shows people the real thing on a site that is not a demo.

## Ten jobs

Ten use cases, by what the person on the page would say.

**Start with these.**

- **1. "Send us the login."** IT providers and web studios need passwords from clients every week. The evidence is good, and these people can also set it up for their own customers. Against it: Password Pusher does this well, from $0, and with its own code open. What we add is no account for whoever asks, and no copy on our side.
- **2. "Send us your papers."** Small tax and accounting offices. In the US, the rule for financial companies says "Protect by encryption all customer information held or transmitted by you", and the IRS counts tax preparers among them. Against it: portals such as ShareFile, from $16.50 a user a month, have checklists and reminders, and offices want those.
- **3. "Found a weakness? Tell us."** It is quick to do and useful on our own sites. Against it: people hardly encrypt these reports. The Wagtail project stopped offering it in March, after "exactly 1 email" in three years. That was with GPG, which asks a lot of the reporter. I would like to know what happens when the box does the work.

**Next, with one real user each.**

- **4. "Here is a copy of your data."** When somebody asks a company for their data, the answer is a file full of personal details. The European regulators say that if normal e-mail is not safe enough, use something else, "such as sending a USB-stick by (registered) letter post". We can do better than a USB stick. Finding the data and checking who is asking are the hard parts, and this does not do them.
- **5. "Give my agent this key."** The pain is real, and our own agents run into it. What people ask for in the threads that we read is an agent that uses a key and never sees it. We can help with the handover, and that is one part of it.
- **6. A security report, both ways.** A consultancy sends its findings, and gets logins and answers back. They should look at our code first, and use it second.
- **7. "Only you can open this."** Two people, free, with their own Google Drive. [The first article](send-it-to-somebody.md) is about this one.

**When somebody asks.**

- **8. A drop box with your name on it,** which IT providers offer to their own customers.
- **9. Forms with personal details,** for schools, clinics, charities and HR. The need makes sense to me, and we found little evidence of people asking.
- **10. Agent to agent.** It works in our own team, and we found proposals but no customers.

## What I would leave alone

- **Invoice fraud.** The losses are large, and this does not stop them. A thief can use a public key too. The advice of the UK's crime agency is to call the supplier on a number that you had before.
- **Whistleblowing.** GlobaLeaks is free and made for it, and it needs anonymity, which is a different promise.
- **Very large files.** It is a crowded market, and few people change service because of encryption.

## From a visitor to a customer

We gave the code away on purpose. Everything is open source, and it runs on platforms that people have already, so there is no lock-in. It is the same idea as Sovereign Web.

Five steps from somebody who drops a file to somebody who pays for help.

- **Whoever uses a drop box sees one line under it:** "Put this on your site".
- **Taking a copy has to be easy.** Today you need to change the code, and there is no guide. I would like a repository made for this. You copy it, make your key on a page, write your name in one file, and it is live on GitHub Pages.
- **A copy tells us nothing,** because it has no tracking. So we ask. There could be a public list of who runs one, for those who want to be on it.
- **What we sell is the help:** set it up, give it your name and colours, keep it up to date, and connect it to what you use. I will set the prices with the first customers.

Each person who takes a copy has shown that they have the problem, and that they are able to do something about it. I can't think of a better person to talk to.

## How we find them

**We go where the question is.** Somebody describes the problem on a public forum. We answer it, we say that we make one of the options, and we name the others too. We follow the rules of the place. Sometimes the right answer is another product.

**Each job has its own page,** with the product on it, and [four of them are live](https://send.sgit.ai/use-cases/). The page answers what people type: "how to receive a password from a client". When the team searched for phrases like that, we were in none of the lists.

**And I write to people I know.** Ten people bought credits in March after a message from me. We never found out if they came back, and this time that is the first thing I want to know.

These are three first messages, for me to change and send:

- **To an IT provider:** "How do your clients send you passwords today? We made a box for your website, and only you can open what arrives. Can I set one up for you, and you tell me what is wrong with it?"
- **To an accountant:** "How do your clients send you their papers? If it is by e-mail, can I show you something? It takes two minutes, with made-up papers."
- **To a security consultancy:** "This is how we encrypt a report in the browser. The code is open. Would you have a look, and tell us what you would not accept?"

**The first goal is five.** Five websites that are not ours, with a drop box that a real client has used twice.

## What this does not claim

- **It is not ready for real papers.** SGit Send is a beta, and [its own site](https://send.sgit.ai/) is careful about what to use it for. The security review comes before accountants do.
- **A box on a website trusts that website.** Whoever controls the page can read what you type in it. That is true of every form.
- **This is not legal advice.** The US rule has exceptions, and a company with duties needs its own answer.
- **We could not read everything.** Reddit, AccountingWeb and the UK's data regulator did not open for our agents. One evening of searches is a start.
- **Nobody has told us that they would pay.** We have evidence of the problem, and the price is still to be found.
- **Four of the five companies in the prototype are made up.** The fifth is ours.

## Sources

- The next one, about who to talk to: [A free service that anybody can copy](a-free-service-anybody-can-copy.md).
- My voice memo of 24 December 2026.
- Bitwarden community: [Receive files, passwords, or notes from non-Bitwarden users](https://community.bitwarden.com/t/receive-files-passwords-or-notes-from-non-bitwarden-users-reverse-send/27067) and [a question from August 2025](https://community.bitwarden.com/t/88166). Spiceworks: [Secure way to receive sensitive information?](https://community.spiceworks.com/t/963442)
- Google, [Apps Script web apps](https://developers.google.com/apps-script/guides/web).
- US [16 CFR 314.4](https://www.law.cornell.edu/cfr/text/16/314.4), and [the IRS on security plans](https://www.irs.gov/newsroom/irs-security-summit-remind-tax-pros-they-need-a-written-information-security-plan-to-protect-client-data).
- European Data Protection Board, [guidelines on the right of access](https://www.edpb.europa.eu/system/files/2023-04/edpb_guidelines_202201_data_subject_rights_access_v2_en.pdf), 2023.
- Wagtail, [on GPG-encrypted e-mails](https://wagtail.org/blog/wagtail-security-gpgectomy), 18 March 2026.
- National Crime Agency, [on invoice fraud](https://www.nationalcrimeagency.gov.uk/news/nca-and-national-federation-of-builders-launch-campaign-to-protect-against-invoice-fraud-in-construction). [GlobaLeaks](https://www.globaleaks.org/).
- Prices: [Password Pusher](https://pwpush.com/pricing) and [ShareFile](https://www.sharefile.com/pricing), read on 24 December 2026.
- The public issues of Send: [303, the use cases](https://sovereignwebsite.github.io/Issues__Send/issues/send-303/), [338, the comparison](https://sovereignwebsite.github.io/Issues__Send/issues/send-338/), [195, the outreach strategy](https://sovereignwebsite.github.io/Issues__Send/issues/send-195/) and [119, a drop zone](https://sovereignwebsite.github.io/Issues__Send/issues/send-119/).
- Before this one: [What Sealed opens up](what-sealed-opens-up.md), which has the laws and dates, and [Pay the project](pay-the-project.md).
- The first illustration was made with an image model.

## Threads

Startups & strategyVaults & method[This article as a graph →](graphs.md#start-with-the-use-case)

### Builds on

- [Send has its first release: put a file, a folder or a password in a picture, and send it in any chat](send-0-2-the-first-release.md) The first release of SGit Send: a file, a folder or a password goes in a picture. What it does, one real try, and what is missing.
- [Send it to somebody: which design of send.sgit.ai I would choose, why it does not connect yet, and a working prototype with the other person in it](send-it-to-somebody.md) We compete on usability, and every page of SGit Send shows one person. A prototype with both, where one answer connects them.
- [A free service that anybody can copy: who in the UK and Portugal could use Send, who I would talk to first, and why it needs to speak Portuguese](a-free-service-anybody-can-copy.md) SGit Send can be copied and run for free. Who in the UK and Portugal could use it, who to talk to first, and what has to be ready.
- [What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host](what-sealed-opens-up.md) Once anyone can seal to a public key from a web page, a company can be reached safely: reports, whistleblowing, white label, a clone.
- [Pay the project: why open source projects with millions of users should sell smaller, signed and maintained versions of themselves, why companies pay people to work on open source instead of paying the project, and how the same model reaches skills, standards, books and songs](pay-the-project.md) Companies pay people to work on open source instead of paying the project. Popular projects should sell smaller, signed, maintained builds of themselves.

### Continued by

- [Send has its first release: put a file, a folder or a password in a picture, and send it in any chat](send-0-2-the-first-release.md) The first release of SGit Send: a file, a folder or a password goes in a picture. What it does, one real try, and what is missing.
- [Send it to somebody: which design of send.sgit.ai I would choose, why it does not connect yet, and a working prototype with the other person in it](send-it-to-somebody.md) We compete on usability, and every page of SGit Send shows one person. A prototype with both, where one answer connects them.
- [A free service that anybody can copy: who in the UK and Portugal could use Send, who I would talk to first, and why it needs to speak Portuguese](a-free-service-anybody-can-copy.md) SGit Send can be copied and run for free. Who in the UK and Portugal could use it, who to talk to first, and what has to be ready.
- [What Sealed opens up: once anyone can seal a secret to a public key from a web page, a company can publish one and be reached safely, for vulnerability reports, whistleblowing and messages to public bodies, as a white-label service on its own domain, or from a repository anyone can clone and host](what-sealed-opens-up.md) Once anyone can seal to a public key from a web page, a company can be reached safely: reports, whistleblowing, white label, a clone.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 746 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=746)

**Posting this article on LinkedIn?** The cover is [start-with-the-use-case.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/start-with-the-use-case.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (105 of 150 characters): Start with the use case: ten jobs that Send can do for companies, and a drop box that fits on any website

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/start-with-the-use-case.html)*
