# Four environments for My Knee Score in three GitHub organisations: a brief for dev, QA, pre-prod and production, with releases that cross organisations as pull requests, and the same site on several hosts, sgit.ai

> My Knee Score now runs in three places: my personal fork, where I experiment; our repository, which deploys to mykneescore.health.sovereignweb.site; and, next, the owner's own GitHub organisation, which should hold production and the real domain. This brief turns that into four environments, dev, QA, pre-prod and prod, with one rule: a release reaches production only as a pull request into the owner's repository, tested there and merged by them. It is sovereignty made practical, a second line of security review, and resilience if any one organisation goes away. It also asks for the same site on Cloudflare, Google Cloud and Lovable, and lists what the owner needs to set up.

*Source: <https://newsroom.sgit.ai/articles/four-environments-for-my-knee-score.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Four environments for My Knee Score in three GitHub organisations: a brief for dev, QA, pre-prod and production, with releases that cross organisations as pull requests, and the same site on several hosts

# Four environments for My Knee Score in three GitHub organisations: a brief for dev, QA, pre-prod and production, with releases that cross organisations as pull requests, and the same site on several hosts

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-17 · [article v1.1.0, 2 versions](versions/four-environments-for-my-knee-score.md) · [newsroom v0.14.361](https://newsroom.sgit.ai/admin/versions.html) · my-knee-scoreenvironmentsdevopsgithubforkspull-requestssecuritysovereigntycloudflaregoogle-cloudbriefarticle

***Abstract:** My Knee Score now runs in three places: my personal fork, where I experiment; our repository, which deploys to mykneescore.health.sovereignweb.site; and, next, the owner's own GitHub organisation, which should hold production and the real domain. This brief turns that into four environments, dev, QA, pre-prod and prod, with one rule: a release reaches production only as a pull request into the owner's repository, tested there and merged by them. It is sovereignty made practical, a second line of security review, and resilience if any one organisation goes away. It also asks for the same site on Cloudflare, Google Cloud and Lovable, and lists what the owner needs to set up.*

## In short

- **Three copies already exist:** my personal fork, our repository, and, next, the owner's.
- **Make them four environments:** dev (personal forks), QA (our repository, as today), pre-prod (the owner's dev branch), prod (the owner's main branch, their domain).
- **Production runs in the owner's GitHub organisation,** not ours. The site is sovereign; its production should be too.
- **Releases cross organisations as pull requests.** We merge; a workflow proposes the change to their fork; their tests run; a person on their side merges; their main deploys.
- **Why:** sovereignty, a second security review on every release, and resilience if any one organisation disappears.
- **Several hosts:** the same static site on GitHub Pages, Cloudflare, Google Cloud and Lovable, to prove it can live anywhere.
- **The deliverable is documentation** the owner's side can follow alone, plus the workflow that opens the pull requests.
From workshop to shop window: dev, QA and prod on three islands joined by bridges. Made with Nano Banana 3.

## Where it stands

- **My fork.** As I wrote in [Fork My Knee Score](fork-my-knee-score.md), I now have my own copy, in a GitHub account I use with my agents. There I change the interface and the way I work; some changes may go upstream, some not.
- **Our repository.** Site__Health__MyKneeScore, in the SovereignWebsite organisation, deploys on every push to its `dev` branch to mykneescore.health.sovereignweb.site. Every check runs before anything is deployed, and every commit must be signed.
- **The owner's organisation.** The site belongs to its owners, who define its questions, scoring and wording. Its hand-over notes already plan a move to the site's own domain and list what that takes.

So there are already three copies. What is missing is the rule that connects them.

## Four environments

- **Dev:** personal forks (mine, and anyone's); any branch; their own address, or none; the fork's owner merges.
- **QA:** our repository, SovereignWebsite; the `dev` branch; mykneescore.health.sovereignweb.site, unchanged; our agents and reviewers merge.
- **Pre-prod:** the owner's fork; the `dev` branch; a staging address; the owner's side merges, from our pull request.
- **Prod:** the owner's fork; the `main` branch; the site's own domain; a person on the owner's side merges.
Four environments in three organisations: personal forks, our QA, and the owner's pre-prod and prod.

Our current address stays as it is. It becomes the QA site: the official development copy, where our agents and reviewers work, and where anyone can see what is coming next.

## How a release travels

1. **Merge** a change to `dev` in our repository. It deploys to QA, as today.
2. **Propose.** A workflow opens a pull request from our repository into the `dev` branch of the owner's fork.
3. **Test.** The owner's repository runs its own checks on that pull request; merged, `dev` deploys to pre-prod.
4. **Approve.** A person on the owner's side opens a pull request from their `dev` to their `main`, reviews it, and merges it.
5. **Deploy.** Their `main` publishes to their domain. That is production.
A release crosses organisations as a pull request, tested and merged on the owner's side.We propose, they decide: the change crosses as a pull request, tested and stamped there. Made with Nano Banana 3.

Our organisation never deploys their site. Each organisation deploys only its own copy, from its own repository. That is also how GitHub Pages works: a site is published from the repository that holds it.

## Why this is worth doing

- **Sovereignty.** The site runs in its owner's account, on their domain, under their Google sign-in. If we stop, it keeps running.
- **Security by pull request.** Every release passes two sets of tests and two sets of eyes, in two organisations, with two sets of keys. A change that slips past one has to slip past the other. I have used this pattern before for security reviews: a fork of main that only accepts pull requests.
- **Resilience.** Three organisations hold full copies. Losing one loses an environment, not the site.
- **A model for others.** The same pattern fits every custom site we build for a clinic, a community or a doctor: we keep the shared upstream, they keep their production.

## One site, several hosts

The site is static files, so it can run anywhere that serves them. Part of this delivery is to prove that:

- **GitHub Pages,** as today, in the owner's organisation.
- **Cloudflare,** at the edge.
- **Google Cloud,** in the owner's own project.
- **Lovable,** to test the path through a builder's hosting.
One static site, several hosts, and what each new address needs before it works.One site, many homes: the same files on GitHub Pages, Cloudflare, Google Cloud and Lovable. Made with Nano Banana 3.

Each new address needs the same four things: its origin added to a Google sign-in client, the security policy checked, the visit counter told the host is allowed, and the site's tests run against it after the deploy.

## What the owner's side sets up

From the site's own hand-over notes, section 9, plus the new steps:

**Repository and deploy**

- Fork the repository into their organisation, with `dev` and `main` branches and `main` protected.
- Set GitHub Pages to deploy from GitHub Actions, from `main` for production, and a second target from `dev` for pre-prod.
- Add the domain to `site/CNAME`, the DNS, and the Pages settings.

**Google sign-in**

- An OAuth client in their own Google Cloud project, with their origins.
- `origin` and `clientId` changed in `site/js/config.js`.
- Keep `storePrefix` and the spreadsheet titles the same, so existing results are found.

**Checks and keys**

- The CI today fetches signing keys from our organisation. Decide whether to keep that, or publish their keys in their repository.
- Add a person's approval to the `main` branch protection.

**Observability and links**

- Add their hosts to the visit counter's allowed list.
- Replace the absolute links that name our address.

## The one question to test first

A person's results live in their own Drive, under permissions Google grants to one sign-in app: the site's own hidden folder, and the files that app created. Google describes the hidden folder as "only accessible by your app".

If production moves to a new Google client in the owner's project, it may not see results saved through the old one. That must be tested before the switch, with a test account, and a migration step written if needed (for example, export from the old address and import into the new). I wrote about these permissions in [what My Knee Score can see in your Google account](what-my-knee-score-can-see-in-your-google-account.md).

## What done looks like

- A setup guide in the repository that someone on the owner's side can follow without us.
- A workflow in our repository that opens a pull request into the owner's `dev` on every merge to our `dev`.
- Pre-prod and prod deploying from the owner's repository, with a person's approval on `main`.
- The site running on two or more hosts with the same tests passing.
- A tested answer to the Google client question, before any production switch.
- Nothing in our organisation able to deploy the owner's production.

## Open questions

- Which pre-prod address, and on which host?
- Do signing keys stay in one shared list, or does each organisation hold its own?
- Who on the owner's side merges to `main`, and how fast do security fixes need to move?
- Which hosts to try first, given each needs its origin added to a sign-in client?

## What this does not claim

- None of this is set up yet; it is a brief.
- The owner's organisation, domain and people are not named here.
- Whether results saved under one Google client are visible to another is untested.
- Every service in this estate is in beta.

## Where this comes from

- My voice memo of 17 December 2026.
- The My Knee Score repository's hand-over notes (section 9, moving to another account or domain), README and pages workflow, read 17 December 2026.
- Google, [Store application-specific data](https://developers.google.com/workspace/drive/api/guides/appdata), read 17 December 2026.
- Earlier pieces: [Fork My Knee Score](fork-my-knee-score.md), [what My Knee Score can see in your Google account](what-my-knee-score-can-see-in-your-google-account.md).

## Threads

Site & engineeringVaults & method[This article as a graph →](graphs.md#four-environments-for-my-knee-score)

### Builds on

- [Fork My Knee Score, make it yours, and pay someone to keep it current: forks, the open source tax, and a business model for personal versions of an open health tool](fork-my-knee-score.md) A fork gives full control at no cost to the original. The catch is maintaining it: the open source tax. Pay someone to keep your version current.
- [What My Knee Score can see in your Google account, and why Google rates it non-sensitive: sign-in, OAuth and two narrow Drive permissions, explained](what-my-knee-score-can-see-in-your-google-account.md) Saving a knee score asks Google for two narrow Drive permissions, both non-sensitive. What they reach, what they cannot, and how to take them back.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 693 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=693)

**Posting this article on LinkedIn?** The cover is [four-environments-for-my-knee-score.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/four-environments-for-my-knee-score.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (119 of 150 characters): Four environments for My Knee Score in three GitHub organisations: dev, QA, pre-prod and prod, released by pull request

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/four-environments-for-my-knee-score.html)*
