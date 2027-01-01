# GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token, sgit.ai

> I wanted a page that works with your GitHub repositories and issues, where you sign in and there is no server of ours, like we do with Google Drive. It can't be done today. GitHub's API answers a web page, but the last step of its sign-in needs a secret and refuses browsers. So the option that is left is a token that you make by hand and give to the page. This is what the documentation says, the two ways that work, what a page should do to deserve that token, and a plan of GitHub that would fix it, and is paused.

*Source: <https://newsroom.sgit.ai/articles/github-answers-the-browser-but-not-the-sign-in.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token

# GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-31 · [article v1.0.0](versions/github-answers-the-browser-but-not-the-sign-in.md) · [newsroom v0.15.29](https://newsroom.sgit.ai/admin/versions.html) · githuboauthpkcecorspersonal-access-tokensno-servergoogle-driveopenroutersecurityarticle

***Abstract:** I wanted a page that works with your GitHub repositories and issues, where you sign in and there is no server of ours, like we do with Google Drive. It can't be done today. GitHub's API answers a web page, but the last step of its sign-in needs a secret and refuses browsers. So the option that is left is a token that you make by hand and give to the page. This is what the documentation says, the two ways that work, what a page should do to deserve that token, and a plan of GitHub that would fix it, and is paused.*

Google and OpenRouter give a page its token. GitHub doesn't, today.

## In short

- **I wanted one sign-in button for GitHub,** on a page with no server, "like we do for the google GDrive".
- **GitHub's API is open to a web page.** With a token, the page can read and write issues and files.
- **Getting the token is closed.** The last step needs a secret, and doesn't answer browsers.
- **What works is a fine-grained token,** that you make at GitHub and paste into the page.
- **Or a small server of ours,** which holds the secret and sees each token go by.
- **GitHub has a public plan to fix this.** It describes what we need, and it is marked as paused.
- **So this is another request to GitHub:** take it off pause, and look at how OpenRouter did it.

## What I wanted

[SGit Send](https://send.sgit.ai/) can keep your files in your own Google Drive. You press a button, Google asks you, and the page gets a token. There is no server of ours, and [that is the whole architecture](google-as-the-data-store.md). Today I wrote about [the same thing with OpenRouter](sign-in-and-bring-your-own-model.md), where the page gets a key for a language model.

We run [our work on GitHub issues](six-days-of-github-issues.md), so GitHub is the next one. I want a page where you sign in, and then see your repositories and your issues, with our own views on top.

So we looked at how to do it, and the answer is no.

## Where it stops

The way through the sign-in, and the way around it. Made with Nano Banana 3.

And step by step:

Steps 1, 2 and 5 work in a page. Steps 3 and 4 don't.

**The short way isn't there.** Google can give the token directly to the page. This is called the implicit grant, and GitHub's page says ["The implicit grant type is not supported"](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps). That is fair, because it is an old way of doing it.

**The modern way needs a secret.** GitHub sends a code to the page, and the page has to swap it for a token. The swap has a required field, the client secret of the app. A secret inside a web page is not a secret, because everybody can open the page and read it.

There is a standard for this case, called PKCE. The page makes up a new secret number for each sign-in, so it needs no fixed secret. It is what OpenRouter uses. GitHub [added PKCE in July 2025](https://github.blog/changelog/2025-07-14-pkce-support-for-oauth-and-github-app-authentication/), on top of the client secret and not in place of it. The reason is in the announcement: GitHub "does not distinguish between public and confidential clients".

**And the browser isn't let in.** A page on one site can read an answer from another site if that site says so. The address for the swap doesn't say so.

There is a third way, the device flow, where you type a code at GitHub. It needs no secret. But GitHub made it for tools without a browser, and users report the same block there.

The odd part is step 5. The API of GitHub does answer web pages. Everything that the page has to do with your issues can happen in your browser. It is only the door that is closed.

## What works today

The pasted token needs no server, and you choose the repositories.

**1. A fine-grained token, that you paste.** You make it at GitHub. You choose the repositories, what it can do, and when it ends. For us this is the good one, because nothing goes through a server of ours.

It has a few limits. One token works for one owner, so your own repositories and those of a company need two. The company can ask to approve it first. And it doesn't work for a repository of a company where you are an outside collaborator.

**2. A GitHub App with a small server.** You get a real sign-in, and tokens that last eight hours. A small function holds the secret and does the swap. But then we have a server, a secret to look after, and your token goes through our hands. That is what we are trying not to have.

**An OAuth app** also needs that server, and its [`repo` permission](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps) gives read and write to all the repositories that you can reach. There is no version of it that only reads the private ones. So the friendly button gives away a lot more than the token that you make by hand.

## A link that fills in the form

There is one thing that makes the token easier. Since August 2025, [a link can fill in the form](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) for a fine-grained token. This one asks for seven days, to read the code and to write issues:

```

https://github.com/settings/personal-access-tokens/new?name=My+issues+page&description=Read+code%2C+write+issues&expires_in=7&contents=read&issues=write

```

The person still chooses the repositories, presses the button, and copies the token. It is four steps in place of one. But the page asks for exactly what it needs, and the person sees it on GitHub's own page.

## What a page should do to deserve it

There is a cost in this. Sign-in buttons exist so that people don't paste passwords into websites. When the button isn't possible, every tool with no server asks for a token, and people learn to paste them. A token pasted in the wrong page is a key to your code.

So if a page has to ask for one, this is a proposal for what it owes you:

Six things that a page can do before, during and after.

We have a page that is on its way there. [GitHub in the browser](https://github.tool.sovereignweb.site/) takes a fine-grained token, keeps it in the memory of the tab unless you tick a box, and has a content policy that lets it talk to itself and to api.github.com. It is in review, and it hasn't been tried with real GitHub accounts yet, so please don't use it with a token that matters. The link that fills in the form isn't there yet.

And whatever the page does, the limits that count are the ones on the token: few repositories, few rights, few days.

## GitHub knows

This is not news for GitHub. When PKCE came out, a person from the team wrote [in the discussion](https://github.com/orgs/community/discussions/40077) that they were "still working on getting CORS added as well", and that there was no movement then on removing the client secret. In October 2025 they wrote [about the client secret](https://github.com/orgs/community/discussions/15752) that they "want to move away from that".

And there is a plan. [Item 1153 of GitHub's public roadmap](https://github.com/github/roadmap/issues/1153) is called "Single page app support for GitHub Apps". It says that such an app must use PKCE, must not send a secret, and that the address for the swap will answer browsers. That is the whole list. It was opened in August 2025, and today it has the label "Paused", without a reason on the page.

## Dear GitHub, one more request

I already wrote [a letter to GitHub](dear-github-a-key-for-every-agent.md) about keys for agents. This is another request, for the same address: please take item 1153 off pause.

And if it is open again, have a look at [what OpenRouter did](sign-in-and-bring-your-own-model.md#five). The page suggests a limit and an end date, the person sees both filled in and says yes, and the page gets a key that ends by itself. For GitHub that would be:

- **1. A sign-in for a page with no secret,** with PKCE, as the plan says.
- **2. An address that answers browsers,** as the plan says too.
- **3. The person picks the repositories,** in the same step, like in the form for the fine-grained token.
- **4. The page can suggest few rights and a short life.** Read the code, write issues, for one day.

GitHub has the parts of this already, in the form for the fine-grained token and in GitHub Apps. With it, a lot of small tools would not need a server, and people would not have to paste tokens into them.

## What we checked

- The documentation of GitHub and Google, the two discussions and the roadmap item, on 31 December 2026.
- We looked for an announcement that this has shipped, and found none. If you know of one, tell us and we will correct this.
- We did not build an app to test the swap. The block on browsers comes from GitHub's own words and from reports of users.
- The link with the form follows GitHub's documentation. We have not made a token with it.
- The list of what a page owes you is a proposal, and the first draft of it came from one of my agents.

## Sources

- My question of 31 December about a page for GitHub repositories and issues, and the brief that one of my agents wrote about the answer.
- GitHub: [authorizing OAuth apps](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps), [a user token for a GitHub App](https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app), [scopes](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/scopes-for-oauth-apps), [personal access tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens), [PKCE](https://github.blog/changelog/2025-07-14-pkce-support-for-oauth-and-github-app-authentication/) and [links for tokens](https://github.blog/changelog/2025-08-26-template-urls-for-fine-grained-pats-and-updated-permissions-ui/).
- Google: [the token model](https://developers.google.com/identity/oauth2/web/guides/use-token-model). OpenRouter: [the sign-in](https://openrouter.ai/docs/guides/overview/auth/oauth).

## Threads

Site & engineeringAgents & policyVaults & method[This article as a graph →](graphs.md#github-answers-the-browser-but-not-the-sign-in)

### Builds on

- [Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now](google-as-the-data-store.md) Google as the data store: sign in with Google, keep data in the person's own Drive, run no backend, and state the limits plainly.
- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work
- [Six days of GitHub issues: 368 tasks, 146 pull requests and 799 comments, what works, and what does not](six-days-of-github-issues.md) Six days on a public list: 368 issues, 146 pull requests and a release. What works, what does not, and what waits for me.
- [Dear GitHub, my agents need an identity: a key that I sign, rights and a budget that I choose, and a signed path from the request to the live site](dear-github-a-key-for-every-agent.md) GitHub has tokens, rules, budgets and signed builds. The identity of an agent, signed by its owner, is what is missing.

### Continued by

- [You don't have a file to send today: why SGit Send should start with making something](make-something-and-send-it.md) People have no file to send when they find us. So the page should start with making something, and sending it is the last step
- [Sign in, and bring your own model: we don't hand out API keys any more, and we don't pay for the tokens](sign-in-and-bring-your-own-model.md) You sign in with your own OpenRouter account, so we hand out no API keys and pay for no tokens. Our pay per usage is for our work

[All articles](index.md) · [All graphs](graphs.md)

Article No. 790 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=790)

**Posting this article on LinkedIn?** The cover is [github-answers-the-browser-but-not-the-sign-in.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/github-answers-the-browser-but-not-the-sign-in.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (110 of 150 characters): GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/github-answers-the-browser-but-not-the-sign-in.html)*
