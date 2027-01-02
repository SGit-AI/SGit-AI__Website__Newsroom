# Connect once: how to make PKI usable, and what to call it, sgit.ai

> You do one exchange with somebody, and from that moment on you can send each other anything. That is what public keys give us, and we keep explaining it with keys and padlocks. This is a brief for the SGit Send team, and the start of a debate. It has what the research says since 1999, what other products call it, six ways to say it that we can try, and how to find out which one works. Then the bigger idea: a registry of people that anybody can join with a pull request, the keys that developers already have on GitHub, and a page for every company that says who works there.

*Source: <https://newsroom.sgit.ai/articles/connect-once.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Connect once: how to make PKI usable, and what to call it

# Connect once: how to make PKI usable, and what to call it

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2027-01-02 · [article v1.1.0, 2 versions](versions/connect-once.md) · [newsroom v0.15.42](https://newsroom.sgit.ai/admin/versions.html) · pkipublic-keyusable-securityonboardingterminologykey-registrygithubssh-keyscompany-identitysgit-sendbriefresearcharticle

***Abstract:** You do one exchange with somebody, and from that moment on you can send each other anything. That is what public keys give us, and we keep explaining it with keys and padlocks. This is a brief for the SGit Send team, and the start of a debate. It has what the research says since 1999, what other products call it, six ways to say it that we can try, and how to find out which one works. Then the bigger idea: a registry of people that anybody can join with a pull request, the keys that developers already have on GitHub, and a page for every company that says who works there.*

You meet once, and after that everything can go both ways. Made with Nano Banana 3.

**This is a brief for the SGit Send team,** with research, ideas and options. Nothing here is a decision, and what isn't built yet is marked. The page to try the exchange today is in [Here is my key, write me something](a-page-that-gets-people-to-use-keys.md).

## In short

- **It is one exchange.** You connect with somebody once, and from then on you can send each other files, passwords and messages.
- **We overcomplicate it.** We start with two keys, when people only want to talk to somebody.
- **The research agrees.** People have tried to explain the keys since 1999, and it didn't go well.
- **So what do we call it?** There are six options here, each with its own words, and a way to test them.
- **We already have the start of an infrastructure:** public keys that we publish, and a page where others can ask to be.
- **The next steps are a registry,** the keys that are on GitHub already, and a page for every company.

## It is a one-off exchange

Think about what happens when you register a new device on WhatsApp, or when you add somebody on Signal. There is a first step, and then you forget about it.

That's what we have. I want to send you some data, or start a secure conversation with you. For that we need one exchange. **From that moment on, I can send you things.**

A padlock doesn't say that. It's a weird concept, if you think about it: who gives open padlocks to their friends? It explains the maths, and not what you are doing.

There are two places where we are different from WhatsApp, and the words should be honest about them:

- **There is no server that does it for you.** You send the card to the other person, in a chat or a link. So somebody in the middle could change it, and that is why the two of you compare a number.
- **Our keys stay the same.** Those apps keep changing theirs. If somebody copies your private key, they can also open older things that they have kept.

## What the research says

I was sure that somebody had thought about this. They have, for 27 years.

- **1999: the word "key" gets in the way.** The paper [Why Johnny Can't Encrypt](https://www.usenix.org/legacy/events/sec99/full_papers/whitten/whitten_html/index.html) looked at PGP. It said that normal locks use the same key to lock and to unlock, so people will expect that here too.
- **2014: the padlock was tried.** A Princeton study, [Why King George III Can Encrypt](https://www.cs.princeton.edu/~arvindn/teaching/spring-2014-privacy-technologies/king-george-iii-encrypt.pdf), had a key, a lock, a seal and an imprint. In a quiz these did not do significantly better than public and private keys. But the text was much shorter for the same result. What confused people was whose lock to use.
- **2018: people think of one shared key.** In [19 interviews](https://www.usenix.org/conference/soups2018/presentation/wu), people described encryption as something that keeps others out, with one key for both sides.
- **2018: short explanations can do harm.** A [survey with 211 answers](https://dev.ndss-symposium.org/wp-content/uploads/2018/07/usec2018_04-2_Demjaha.pdf) tested sentences that explain end-to-end encryption. None of them improved what people understood, and some made them change answers that were right.
- **2021: a tip inside the app isn't enough.** In [another study](https://www.cs.umd.edu/~akgul/papers/e2ee.pdf), 61 people used a chat app with short explanations in it for about three weeks. There was no statistical evidence that it helped. Many saw the messages and didn't pay attention to them.

**What I take from this: don't explain the keys better. Explain what you do, and let people do it.** And when we test our words, we should also look for harm: what did somebody know before, and not any more?

## What others call it

- **Signal says "safety number",** and explains why. ["Fingerprint" made people think of something secret](https://signal.org/blog/safety-number-updates/), when it is there to be shared. The word has to say what you do with the thing.
- **Apple says ["Contact Key Verification"](https://support.apple.com/en-us/118246),** which puts the contact before the key.
- **Delta Chat says ["Share Invite Link"](https://delta.chat/en/help).** You send a link or show a QR code, and then you are connected. That's very near to what we do.
- **Magic Wormhole gives you [a code](https://magic-wormhole.readthedocs.io/en/latest/welcome.html)** that works one time, for one transfer.

So there are products that do this already, and the words are still open. That's a good conversation for us to be part of.

## Six ways to say it

Six ways to say the same thing. The maths behind them is the same.

**1. Connect.** "Connect once. After that, only the two of you can read what you send."

- You give away your **contact card**. You **connect**. You compare a **safety number**.
- Good: it's what people want to do, and nobody thinks of a contact card as a secret.
- To watch: "connect" sounds like both are online, and here you don't need to be.

**2. Invite.** "Invite somebody to write to you."

- You send an **invite**, and they **accept** by writing to you.
- Good: it fits a link, and the first message is the answer.
- To watch: people may think that an invite works once, or that they have to keep it private.

**3. Letterbox.** "This is my letterbox. Anybody can put something in, and only I can open it."

- You give away the address of your **letterbox**. What stays with you is its **key**.
- Good: it exists in real life, and it has the two sides right. Anybody can use the slot, and one person has the key.
- To watch: it doesn't explain a signature, and people may think that we keep a box for them.

**4. One locks, one opens.** "You have two keys. One only locks, and you give it away. The other one opens, and you keep it."

- Good: it's correct, it's short, and a technical person sees public and private keys at once.
- To watch: this is the one with the problems from the research. People have learned to never give away a key.

**5. Introduce yourself.** "Introduce yourself once, and they will know that it's you."

- You send your **introduction**. Later messages are **signed by you**.
- Good: it explains the half that the others leave out, which is who wrote it.
- To watch: it says little about privacy.

**6. No name at all.** "Only Ana can open this."

- The page never explains anything. Each button says what will happen.
- Good: there is nothing to misunderstand.
- To watch: when something goes wrong, people have no idea why. And it doesn't help them to understand what they have.

They can be mixed. **We start with three: connect, letterbox, and no name at all.** They are very different from each other, so a test will teach us more. The other three are there too, and not as the main ones. And we try them, and don't choose by taste.

## How to find out

Each option is one version of the same page, with other words. The [prototype](https://newsroom.sgit.ai/demos/pki/index.html) is made of components, so this is a change of text.

First with made-up visitors, and then with real people. They do the exchange, and then we ask:

- **What did you give to the other person?** And what happens if somebody else gets it?
- **Who can read what you wrote?** Can you read it again? Can we?
- **What do you do if you lose your phone?**
- **How do you know that it was really them?**
- **What would you call this?** I am curious about that answer.

We ask some of these before they start too. Then we see what got better, and what got worse.

## A place for PKI on the site

There is a space here that we want to occupy: **making PKI usable.** So it should be a section on SGit Send, and not one page:

- **Try it:** one page to send to a friend, which is being made in [issue 1490](https://github.com/SovereignWebsite/Issues__Send/issues/1490).
- **How it works:** the refresher, and the details for who wants them.
- **The words:** this debate, with the options and what we learned.
- **People:** the registry, below.
- **For companies:** how to have your own page.
- **Clone it:** the repositories, which are public, so that anybody can try it on their own site and change it.

## A registry of people

Is this an infrastructure, or only keys? I would argue that we have the first pieces. [Contacts](https://send.sgit.ai/contacts/) has the public keys of some of our agents, and you add one with one press. Others can ask to be on the page: you publish your key in a public repository of yours, and you tell us the address. We read it again before each new version of the site.

**The next step is that you can do it yourself, with a pull request.** This is not built yet, and it could go like this:

- **1. You add one small file** with your contact card, and where it is published.
- **2. A check runs by itself.** Is the card correct? Does the pull request come from the account that the file names? Is the same key at that address?
- **3. Somebody merges it,** and everybody can write to you.
- **4. To change it or to leave,** you do the same.

It needs no server and no database, and the history says who changed what. Others have done parts of this, and there is something to learn from each:

- **Only the owner changes an entry.** In 2019 somebody [added junk to the keys of two people](https://gist.github.com/rjhansen/67ab921ffb4084c865b3618d6955275f) on the PGP key servers of that time, and that could break the software of whoever imported them.
- **Ask first.** The newer [OpenPGP key server](https://keys.openpgp.org/about) only shows an email address after its owner says yes.
- **Think about who wants to leave.** Git keeps its history, so a name that was there can still be found. So the repository could have the key and a link, and the name stays on a page that you control.
- **Make each change visible.** [WhatsApp publishes a record](https://engineering.fb.com/2023/04/13/security/whatsapp-key-transparency/) of changes to its list of keys, which others can check. Signed commits in a public repository are a small version of that.

## The keys that are on GitHub already

Many developers have published a public key and don't think about it. It's the SSH key that they use to push code.

GitHub gives [the keys of any account](https://docs.github.com/en/rest/users/keys) to whoever asks, with no sign-in, and [the keys for signing](https://docs.github.com/en/rest/users/ssh-signing-keys) too. A web page [can ask for them directly](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests). So we can leverage what exists, in two ways.

**To show that it's you.** This is the one that I would start with. You sign your contact card with the SSH key that you have. It's one command, and [OpenSSH has it](https://man.openbsd.org/ssh-keygen):

```

ssh-keygen -Y sign -f ~/.ssh/id_ed25519 -n card@send my-card

```

Our page reads the signature, asks GitHub for the keys of that account, and says: "this card was signed by a key of this GitHub account". **You didn't make a new identity. You connected a new card to one that people know.**

**To lock something for somebody.** [The tool age does this today](https://github.com/FiloSottile/age): it takes the keys of a GitHub account, and encrypts a file for them. So you could send something to a developer who has never heard of us.

We tried the two parts with test keys that we made for this, and not with the ones of a person:

- **The signature works.** We signed a card with an Ed25519 key, and checked it with the same Web Crypto that a browser has.
- **Locking works for RSA keys.** The other type, Ed25519, needs a conversion, which age does and we don't have.

There are limits, and the authors of age [point to some of them](https://github.com/FiloSottile/age#encrypting-to-a-github-user). People can replace an SSH key at any time, and then what was locked for the old one stays closed. A key on a hardware token can't be used to open files. And the private key is in a folder on a laptop, where a web page can't use it, so opening needs a command.

**So: GitHub to say who you are, and a card of ours to lock things.** The same idea works for other places where people have keys already, like [an email domain that publishes OpenPGP keys](https://datatracker.ietf.org/doc/draft-koch-openpgp-webkey-service/).

## Every company should have a PKI page

How do you know that you are talking to a company? And how do you know that somebody works there? Today you look at the email address and at the logo, and you hope.

**If the company had its key on its own website, you could check.** And the keys of the people who work there should be signed by that company.

Each one says only what they know. The people and companies here are made up.

- **1. The company publishes its key** on its own site. A small file is enough, like in [Publish your own key](publish-your-own-key.md). Many companies have a file like that already: [security.txt](https://www.rfc-editor.org/rfc/rfc9116) says how to report a weakness, and it can have a link to a key.
- **2. Somebody joins, and the company signs their card.** That's a badge: this key belongs to somebody who works here, from this day until that day.
- **3. You get a message, and your page checks the badge** against the site of the company.
- **4. They leave, and the company ends the badge.** The next check says so.

**It should be a badge, and not a list of staff.** A public list of names and keys would be a present for whoever writes phishing emails. So the person carries the badge and shows it, and the page of the company only says if it still counts.

It also works for agents. A company signs the key of an agent for one day, and says what it is for. That is where it meets RiskMandate: the company says whose agent it is, and the behaviour policy says what it may do.

There is a standard with the same three roles, who issues, who holds and who checks: [Verifiable Credentials](https://www.w3.org/TR/vc-data-model-2.0/) from the W3C. We should read it before we invent a format.

We have more than one company, so we can be the example. **We can publish a key for RiskMandate and one for SGit, each on its own site.** Then a person who works for both has two badges, and each company only speaks for itself.

## Who vouches for what

This is the question that I would settle first, because the words depend on it.

- **SGit Send says where a key was published.** A program can check that, for everybody.
- **GitHub says which account it belongs to.**
- **A company says who works there.**
- **A person says who they know.** "I compared the number with Ana" is a small signed note, and it's worth a lot to the friends of both.

None of them says everything. The page should show what each one said, and leave the decision to you. That's how it works with people too.

## What I would like from the team

- **1. Make the page with the three options that we start with:** connect, letterbox, and no name at all. Keep the other three in it, as other ways to say it.
- **2. Try them** with the questions above, before and after.
- **3. Plan the section** on PKI, with what we have and what is missing.
- **4. Design the registry:** the file, the check, and how somebody leaves.
- **5. Try the GitHub signature** on a contact card.
- **6. Design the badge** for a company, starting from the standard that exists.

And if you are not in the team: **what would you call it?** The moment when you connect with somebody for the first time, and after that it works. If you have a better word, or a page that explains it well, let me know.

## Sources

- My voice messages of 2 January 2027.
- Research: [Whitten and Tygar, 1999](https://www.usenix.org/legacy/events/sec99/full_papers/whitten/whitten_html/index.html), [Tong and others, 2014](https://www.cs.princeton.edu/~arvindn/teaching/spring-2014-privacy-technologies/king-george-iii-encrypt.pdf), [Wu and Zappala, 2018](https://www.usenix.org/conference/soups2018/presentation/wu), [Demjaha and others, 2018](https://dev.ndss-symposium.org/wp-content/uploads/2018/07/usec2018_04-2_Demjaha.pdf) and [Akgul and others, 2021](https://www.cs.umd.edu/~akgul/papers/e2ee.pdf).
- Products: [Signal](https://signal.org/blog/safety-number-updates/), [Apple](https://support.apple.com/en-us/118246), [Delta Chat](https://delta.chat/en/help), [Magic Wormhole](https://magic-wormhole.readthedocs.io/en/latest/welcome.html) and [WhatsApp](https://engineering.fb.com/2023/04/13/security/whatsapp-key-transparency/).
- GitHub: [SSH keys](https://docs.github.com/en/rest/users/keys), [signing keys](https://docs.github.com/en/rest/users/ssh-signing-keys) and [requests from a web page](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests). [age](https://github.com/FiloSottile/age) and [ssh-keygen](https://man.openbsd.org/ssh-keygen).
- Standards: [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116), [Web Key Directory](https://datatracker.ietf.org/doc/draft-koch-openpgp-webkey-service/) (a draft) and [Verifiable Credentials 2.0](https://www.w3.org/TR/vc-data-model-2.0/).
- Our tests with OpenSSH and Web Crypto, on 2 January 2027, with keys made for them.
- Before this: [Here is my key, write me something](a-page-that-gets-people-to-use-keys.md), [Publish your own key](publish-your-own-key.md), [Here are my keys](here-are-my-keys.md) and [A key for every person](a-key-for-every-person.md).

## Threads

Vaults & methodAgents & policyStartups & strategy[This article as a graph →](graphs.md#connect-once)

### Builds on

- [Here is my key, write me something: a page that gets people to use PKI](a-page-that-gets-people-to-use-keys.md) A link with my public key in it: you write, your key comes back inside the message, and we can both use PKI
- [Publish your own key: a page on your own site where people find your public key, and check later that it is still there](publish-your-own-key.md) Your public key, at your own address. People read it there, compare it once, and see later if it changed
- [Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable](here-are-my-keys.md) A copied key can't be taken back. But the owner can say, in one small file, which keys are good and what each one is for.
- [A key for every person: how each person's conductor issues them a key for the team's site, seals what is for them, and how a signed message turns the public web into a channel the agents can trust](a-key-for-every-person.md) How each person's conductor issues them a key for the team's site: sealed to you, signed by you, and a lane the agents can trust.

### Continued by

- [Where am I, how did I get here, and what comes next? Why we need to map the user journeys](map-the-user-journeys.md) Each page should say which journeys go through it, how you got there, what comes next, and who has signed it

[All articles](index.md) · [All graphs](graphs.md)

Article No. 808 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=808)

**Posting this article on LinkedIn?** The cover is [connect-once.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/connect-once.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (57 of 150 characters): Connect once: how to make PKI usable, and what to call it

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/connect-once.html)*
