# Digital Me in 3D: two days after the first article, the health check template has a rotating body you tap to rate from 0 to 10, every rating saved as its own encrypted entry in your Drive, and an Agile Cell of Claude and ChatGPT agents that took it from 58 versions to 205, sgit.ai

> On 13 December I wrote about Digital Me, the health check template whose answers live in your own Google account. Two days later it is a different product. The dashboard now opens on a body that turns through 360 degrees, with front, back and inside views and a 2D fallback, and a shape and size you choose yourself. You tap a part of the body and pick a number on one scale from 0 to 10: weakness from 0 to 2, stiffness from 3 to 6, pain from 7 to 10. Each rating is saved straight away as its own encrypted entry in a spreadsheet in your Drive, with an undo, and an over time strip shows how that part has changed. The body is drawn in software, not loaded from a 3D model. The repository went from 108 commits and 58 versions to 287 commits and 205 versions, built by an Agile Cell where a ChatGPT design agent proposes changes as pull requests and a Claude keeper reviews, scans and lands them, with 787 tests passing. It is still a template for test data only, and it is honest about its gaps: the key that unlocks the answers sits unencrypted in the site's hidden Drive folder, and the link for a doctor is not encrypted.

*Source: <https://newsroom.sgit.ai/articles/digital-me-in-3d.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Digital Me in 3D: two days after the first article, the health check template has a rotating body you tap to rate from 0 to 10, every rating saved as its own encrypted entry in your Drive, and an Agile Cell of Claude and ChatGPT agents that took it from 58 versions to 205

# Digital Me in 3D: two days after the first article, the health check template has a rotating body you tap to rate from 0 to 10, every rating saved as its own encrypted entry in your Drive, and an Agile Cell of Claude and ChatGPT agents that took it from 58 versions to 205

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-15 · [article v1.0.0](versions/digital-me-in-3d.md) · [newsroom v0.14.340](https://newsroom.sgit.ai/admin/versions.html) · digital-mehealth-checksovereign-webagile-cell3dencryptiongoogle-drivechatgptclaudefollow-uparticle

***Abstract:** On 13 December I wrote about Digital Me, the health check template whose answers live in your own Google account. Two days later it is a different product. The dashboard now opens on a body that turns through 360 degrees, with front, back and inside views and a 2D fallback, and a shape and size you choose yourself. You tap a part of the body and pick a number on one scale from 0 to 10: weakness from 0 to 2, stiffness from 3 to 6, pain from 7 to 10. Each rating is saved straight away as its own encrypted entry in a spreadsheet in your Drive, with an undo, and an over time strip shows how that part has changed. The body is drawn in software, not loaded from a 3D model. The repository went from 108 commits and 58 versions to 287 commits and 205 versions, built by an Agile Cell where a ChatGPT design agent proposes changes as pull requests and a Claude keeper reviews, scans and lands them, with 787 tests passing. It is still a template for test data only, and it is honest about its gaps: the key that unlocks the answers sits unencrypted in the site's hidden Drive folder, and the link for a doctor is not encrypted.*

Rate the left knee 8 out of 10: pain, saved as its own entry, with the change since the last check.

## In short

- **Two days on.** On 13 December I wrote about [Digital Me](digital-me-free-and-open.md). The template has changed a lot since.
- **A body that turns.** Front, back and inside views, a slider from 0 to 360 degrees, and 2D as a fallback.
- **Shape and size, chosen.** Neutral, female or male; smaller, regular or larger. Chosen by you, never guessed.
- **One scale.** Tap a part of the body, pick 0 to 10: weakness 0 to 2, stiffness 3 to 6, pain 7 to 10.
- **Every rating saved.** Each one is its own encrypted entry in a spreadsheet in your Drive, with an undo.
- **Over time.** A strip shows how that part has changed across your checks.
- **No 3D model file.** The body is drawn in software, so there is no third-party model to license.
- **From 58 versions to 205.** 179 more commits, built by Claude and ChatGPT agents in one Agile Cell, with 787 tests.
- **Honest about its gaps.** Test data only. The data key is not encrypted in Drive, and the doctor link is not encrypted.

## What changed

108 commits and 58 versions on 13 December; 287 and 205 two days later, with the milestones between.

When I wrote the [first article](digital-me-free-and-open.md) at 11:05 UTC on 13 December, the [template](https://github.com/SovereignWebsite/Site__Template__Health-Check) had 108 commits and 58 versions. On 15 December it has 287 commits and 205 versions: 61 more commits on the 13th, 107 on the 14th and 11 on the 15th. The live site reports v0.1.204.

The milestones:

- **13 December:** an over time view, to compare knee pain across visits; deleting chosen checks; a page on what the site knows about you.
- **14 December:** stay signed in; left and right for each side of the body; Digital Me opening with linked questions and five destinations, Review, History, Sharing and My data; every change saved as an encrypted entry, with undo; a versioned API that other sites can reuse; per-person key pairs; giving an agent access; a smoother body in nine adult shapes.
- **15 December:** the rotating body arrives on the main dashboard, and the single 0 to 10 scale replaces separate ratings.

## A body you can turn

The inside view: tap the heart, and only 7 to 10 is offered; 12 questions are linked to it.

The dashboard now opens on a body that you can turn with the slider, by dragging or with the arrow keys. There are four views:

- **Front and back**, for the muscles and joints you can point to;
- **Inside**, for organs such as the heart;
- **2D**, the flat map, kept as a fallback.

You choose the shape, neutral, female or male, and the size, smaller, regular or larger. The commit that added them says they are "chosen explicitly and kept in memory, no inference, no profile field". The site does not guess your body from your answers.

The body is not a 3D model loaded from a file. It is generated by code, as a set of points and surfaces, and drawn in software onto a flat canvas. A first viewer on three.js was built on 12 and 13 December. It is now only on an admin page. The drawn body replaced it on the dashboard on 15 December.

The commit that brought it to the dashboard notes that iPhone and iPad are still to try.

## Tap, then choose a number

Tap a part of the body and the panel asks "How does it feel?", with one scale from 0 to 10:

- **0 to 2:** weakness;
- **3 to 6:** stiffness;
- **7 to 10:** pain.

Some parts offer only part of the scale. The heart, in the inside view, offers 7 to 10.

Each part is linked to the questions in the full check that are about it. The knee has three, the heart twelve. Under the scale, the over time strip shows the ratings for that part across your earlier checks. "7 points higher than 1/10 on 12 Dec," it says, when you rate a knee 8 that was 1 at the last check. A dashed ring on the body shows the last saved rating, and a solid ring shows a new one.

## Every rating, its own entry

A rating's path: encrypted in the browser, added to a log in your own Drive. Some fields stay readable.

Since 14 December, every change is saved as its own entry the moment you make it, with a status that shows it was saved and an undo. The entries go to a spreadsheet in your own Google Drive, and nothing goes to a server of ours. The site says it has none.

What is encrypted, from the code:

- each value is encrypted in your browser with AES-GCM, a 256-bit key, using the browser's own cryptography;
- each cell is bound to its spreadsheet, row and column, so it cannot be moved to another place and still read;
- cells are padded, so the length of a cell does not give away its value, and empty values are encrypted too;
- in each entry, the part of the body, the symptom, the value, the previous value and where it came from are encrypted. The entry's ID, the time it was saved and its label are not.

The template writes down its gaps itself. Its storage notes say the data key is kept "in clear" in the site's hidden folder in your Drive: "anyone who can read this site's app data (Google, and any sign-in of this site with app data access) can read the answers." The pointers to your spreadsheets, your list of devices, the list of who has access and the questions you add yourself are not encrypted either. An older design wrapped the key with a passphrase. It is now kept only to move old data across.

## Sharing, and an agent

The sharing page says what the link carries, and that it is not encrypted.

Sharing a report creates a readable text file in your Drive, shared with one Google account. Its last line is a link to the site's view for a doctor. The page says plainly that "The link is not encrypted": the answers and, if you choose, your history travel in the link itself. That sentence was added after a security scan flagged it.

A newer feature lets a person give an AI agent, from Claude, ChatGPT or another provider, one key to all their data. The template's own notes say what that means: "Whatever the agent decrypts goes to the agent's provider." A grant has no expiry. It is on for the template's own site, and off by default on sites built from the template.

## Built by a cell of agents

The work was done by agents. A ChatGPT design agent did the bulk of the interface and the body, from pull request 17 to 27. A Claude keeper looks after the template: it asks for a code review and a security scan of every change and lands each pull request as a signed commit. Other Claude agents review the code and run Semgrep scans with signed attestations.

The site's own count on 14 December: 14 agents, 208 commits of which 205 signed, 57 reviews, 73 scans, and 22 of 22 pull requests landed. On 15 December, 787 tests pass. This is how the [ChatGPT agents work in our repositories](chatgpt-in-the-team.md): through branches and pull requests, with a Claude keeper as the gate.

## What it is not

It is still a template for testing, and it says so. The README: "Use fictional answers and disposable test accounts only. This is a wellbeing questionnaire for testing. It provides no medical advice. No clinician monitors it." The terms ask for no real names, patient details or health records. The credit meter is marked simulated, and no payment is made.

The screenshots here are from the example visit, with fictional data, kept in the browser tab and not saved anywhere.

## What this does not claim

- **Counts and dates** are from the repository's history and the site's own figures on 14 and 15 December.
- **Encryption** is described from the code, not from an independent audit.
- **Devices.** The rotating body has not yet been tried on iPhone or iPad, per its own commit.
- **Not medical.** Nothing here is medical advice, and the template is not for real health data yet.

## Where this comes from

- **The template.** [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check): its git history and tags, README, terms, `site/api/latest/store.mjs`, `crypto.mjs`, `entry-log.mjs`, `data/storage.json`, `doctor-link.mjs`, `docs/agent-access.md` and `site/data/agents.json`, read on 15 December 2026.
- **The live site.** [health-check.template.sovereignweb.site](https://health-check.template.sovereignweb.site/), v0.1.204, screenshots from the example visit with synthetic data, 15 December 2026.
- **Our earlier work.** [Digital Me, free and open](digital-me-free-and-open.md) and [ChatGPT in the team](chatgpt-in-the-team.md).

## Threads

Agents & policySite & engineering[This article as a graph →](graphs.md#digital-me-in-3d)

### Builds on

- [Digital Me, free and open: a personal health record that lives in your own Google account, built in two days by an Agile Cell, and now the first thing OmKneeHealth and RiskMandate take to market](digital-me-free-and-open.md) Digital Me: a free, open source personal health record in your own Google account, built in two days, the first thing we take to market.
- [ChatGPT in the team: how agents on ChatGPT now work alongside our Claude agents in the health repositories, through ChatGPT projects, GitHub branches and pull requests, and the same behaviour policies](chatgpt-in-the-team.md) ChatGPT in the team: agents on ChatGPT work with our Claude agents through projects, pull requests and the same behaviour policy.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 670 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=670)

**Posting this article on LinkedIn?** The cover is [digital-me-in-3d.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/digital-me-in-3d.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (130 of 150 characters): Digital Me in 3D: a rotating body to rate from 0 to 10, every rating an encrypted entry in your Drive, built in two days by agents

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/digital-me-in-3d.html)*
