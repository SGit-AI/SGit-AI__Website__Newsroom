# Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now, sgit.ai

> The health check uses a pattern I want to use in many places. Google sign-in gives us a login. Google Drive gives us a place to store the data, in the person's own account: a hidden app data folder for keys and settings, and a file the app creates for the answers. The site is static, with no backend, no database and no copy on our side. It asks for five scopes, two of them Drive scopes that Google treats as non-sensitive, so no app verification is needed. For this use case it does in the short term what our vaults would do, with less work, and that is the open source lesson: use what fits the problem, not the technology you happen to be building. Vaults are still planned, inside Drive. This article also sets out the limits, because they matter for health data.

*Source: <https://newsroom.sgit.ai/articles/google-as-the-data-store.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now

# Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-13 · [article v1.0.0](versions/google-as-the-data-store.md) · [newsroom v0.14.313](https://newsroom.sgit.ai/admin/versions.html) · googleoauthdrivedatasovereigntyopen-sourcevaultsarticle

***Abstract:** The health check uses a pattern I want to use in many places. Google sign-in gives us a login. Google Drive gives us a place to store the data, in the person's own account: a hidden app data folder for keys and settings, and a file the app creates for the answers. The site is static, with no backend, no database and no copy on our side. It asks for five scopes, two of them Drive scopes that Google treats as non-sensitive, so no app verification is needed. For this use case it does in the short term what our vaults would do, with less work, and that is the open source lesson: use what fits the problem, not the technology you happen to be building. Vaults are still planned, inside Drive. This article also sets out the limits, because they matter for health data.*

A static site, Google sign-in, and the data in the person's own Drive: app data for keys, a file for answers.

## In short

- **Login:** Google sign-in, in the browser.
- **Storage:** the person's own Google Drive, in two places the app controls.
- **No backend:** a static site with no server, no database and no copy.
- **Five scopes,** with two Drive scopes Google treats as non-sensitive.
- **Vaults are not dropped;** a vault inside Drive is the planned next step.
- **The limits matter:** since 13 December, Google can read the answers.

## The pattern

The [health check](digital-me-free-and-open.md) is a static site on GitHub Pages. When a person signs in with Google, the page gets a token that stays in the page's memory, and uses it to talk to two Google APIs and nothing else; the site's content security policy enforces that.

The data goes to two places in the person's own Drive:

- **App data,** a hidden folder only this app can see, holds the data key and the settings.
- **A spreadsheet the app creates,** "Health check responses", holds the answers, each one encrypted.

When a person shares a report with a doctor, it is a separate file in their Drive, shared on their say.

## Five scopes

The site asks for exactly five scopes in one consent: `openid`, `email`, `profile`, `drive.appdata` and `drive.file`. The last two are narrow: app data is the app's private folder, and `drive.file` covers only files the app created or the person opened with it, not their whole Drive. The Google Cloud agent in the cell judged both non-sensitive, so the app does not need Google's verification. If a token ever arrives with more scopes than these, the site revokes it.

## Why not vaults, for now

I have spent a lot of this year on vaults, and they are a key piece of the puzzle. But for this use case, Google gives us three things at once: a login many people already have, a private place to store the data, and no backend for us to run. That simplifies the workflow dramatically.

That is the power of open source as I see it. You do not push the technology you are working on into every solution; you look for the approach that fits. The vault is not abandoned: the planned design is a versioned vault inside Drive, with its key wrapped in app data. For now, a spreadsheet does the job.

## The limits

This is health data, so the limits need to be plain:

- **Google can read the answers.** The passphrase was removed on 13 December, so the data key sits in app data, and anyone who can sign in to the account, Google included, can read the answers.
- **Revoking access cannot recall copies** already made.
- **Scripts or extensions in the page** can use the token while it is open.
- **The site allows synthetic data only** today; real health data needs the governance in [the strategy](omkneehealth-go-to-market.md) first.

Keeping data in the person's own account reduces what we hold. It does not remove our obligations, and those are the open questions.

## Use it yourself

The template and the library it uses are public. Anyone can fork the [template](https://github.com/SovereignWebsite/Site__Template__Health-Check), set up their own Google client, and have a site that logs people in and stores data in their own Drive, with no backend.

## What this does not claim

- **It is not approved for real health data** yet.
- **The Google library is not yet fully security-attested** in its latest versions.
- **Google has not reviewed or endorsed** this use.
- **The services named here are beta.**

## Where this comes from

The repository [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check): `README.md`, `site/js/store.mjs`, `site/privacy/index.html` and the vendored library's security notes; the cell's `docs/google-client-setup.md` and backlog in [SovereignWebsite/AgileCell__Product__Health-Check](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check); all read on 13 December 2026. Google's description of the [app data folder](https://developers.google.com/workspace/drive/api/guides/appdata) and [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth).

## Threads

Site & engineering[This article as a graph →](graphs.md#google-as-the-data-store)

### Builds on

- [Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market](digital-me-free-and-open.md) Digital Me: a free, open source personal health record in your own Google account, built in two days, the first thing we take to market.
- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.

### Continued by

- [GitHub answers the browser, and its sign-in doesn't: why a page with no server still has to ask for your token](github-answers-the-browser-but-not-the-sign-in.md) A page with no server can sign in to Google and OpenRouter, but not to GitHub. What works today, and a plan that is paused
- [Wrapped 2026: from one encrypted file to a team of agents, in numbers and in maps](wrapped-2026.md) 520 public repositories, 785 articles, four tries at sending a file, and teams of agents: the year in numbers and in two maps
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [Synthetic users are QA acting as the user: personas that catch bugs, replay known ones, check the documentation and take its screenshots, each carrying its own signed key so we always know which traffic is ours](synthetic-users-are-qa.md) Synthetic users are QA acting as the user: they catch bugs, replay known ones, check the docs, and each carries a signed key so we know its traffic.
- [The economics of a health cell: a 25% and 75% split of gross profit with OmKneeHealth, LLM costs counted from day one, no backend to run, and investors who like open source](the-economics-of-a-health-cell.md) The economics of a health cell: 25% RiskMandate, 75% OmKneeHealth, of gross profit, with LLM costs counted and no backend to run.
- [Outreach for the health cell: our commercial and outreach plan with OmKneeHealth, who we talk to, in what order, what we measure, and the rule that people send the messages, not agents](outreach-for-the-health-cell.md) Outreach for the health cell: five audiences, what we offer and ask each, five measures, and a person sends every message.
- [Our go-to-market with OmKneeHealth: a free Digital Me in your own Google account, My Knee Score with a 3D knee, blood tests for the whole person, a knee club, and a 25% and 75% split, all on open source with no backend](omkneehealth-go-to-market.md) Our go-to-market with OmKneeHealth: a free Digital Me, My Knee Score, blood tests, a knee club and a 25% and 75% split, on open source.
- [Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market](digital-me-free-and-open.md) Digital Me: a free, open source personal health record in your own Google account, built in two days, the first thing we take to market.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 637 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=637)

**Posting this article on LinkedIn?** The cover is [google-as-the-data-store.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/google-as-the-data-store.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (120 of 150 characters): Google as the data store: sign in with Google, keep data in the person's own Drive, run no backend, and state the limits

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/google-as-the-data-store.html)*
