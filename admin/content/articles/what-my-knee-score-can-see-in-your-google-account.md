---
title: What My Knee Score can see in your Google account, and why Google rates it non-sensitive: sign-in, OAuth and two narrow Drive permissions, explained
date: 2026-12-17
author: Dinis Cruz
author_url: /about/index.html
summary: When you save a result on My Knee Score, Google asks you to allow two things: the site's own hidden folder in your Drive, and the files the site creates. Nothing else. Both are on Google's non-sensitive list, so the app needs only basic verification, and Google confirmed it needs no more. Your answers are encrypted in your browser and stored in a spreadsheet you own; the site has no server for them. This piece explains, for people who are not technical, what each permission allows, what it cannot reach, what it does not protect against, and how to take it all back.
version: v0.14.360
license: https://creativecommons.org/licenses/by/4.0/
tags: my-knee-score, google, oauth, google-drive, privacy, permissions, security, health, explainer, article
status: published
---

## In short {#in-short}

- **Signing in asks Google who you are:** your name, email address and picture. That is all.
- **Saving a result asks for two Drive permissions,** and only those: the site's own hidden folder, and the files the site creates.
- **It cannot see your email, your photos, your calendar or any other file in your Drive.**
- **Google rates both permissions non-sensitive,** the level Google checks lightly, and says this app needs no further verification.
- **Your answers are encrypted in your browser** and kept in a spreadsheet in your own Drive. The site has no server and no database for them.
- **The limit, stated plainly:** the key for those answers sits in the same Google account, so this protects against people who see the spreadsheet, not against Google.
- **You can take it all back** in three places, listed below.

!shot gs-reach.webp | images/ | What My Knee Score can reach in your Google account, and the larger part it cannot. | figure

!shot gs-n-house.webp | images/ | Two doors, not the whole house: only the hidden folder and your results open. Made with Nano Banana 3. | figure

## Why this matters {#why}

[My Knee Score](/articles/my-knee-score-online.html) is a free knee test: ten questions, a score out of 100, and a chart of how that score changes over time. The test runs in your browser and works without signing in. Signing in with Google is only there for one job: saving your results so you can see them again next month.

Health data is personal, and "Sign in with Google" can sound like handing a company the keys to your whole account. It does not have to. Google's sign-in, a system called OAuth, lets a site ask for specific permissions, one at a time, and lets you see and refuse each one. The design choice that matters is which permissions a site asks for. My Knee Score asks for two narrow ones, which are enough for this job.

This article is written for people who use the site, and for the My Knee Score team, who will need to explain it to patients and clinicians.

## What you see when you sign in {#consent}

When you first save a result, Google opens its own window. The app is listed under the name of the platform that runs it, Sovereign Web Platform, and Google asks you to select what it can access:

- "See, create and delete its own configuration data in your Google Drive."
- "See, edit, create and delete only the specific Google Drive files that you use with this app."

!shot gs-consent.webp | images/ | Google's own consent window: two Drive permissions, each with its own tick box. Email address removed. | medium | figure

!shot gs-n-consent.webp | images/ | You decide at the door: two items on the card, and the gate to all your Drive stays shut. Made with Nano Banana 3. | figure

That is the whole request. Before it, signing in asked only who you are (the "already has some access" note in the window refers to that). The site's code asks for identity first, and Drive only when you choose to save, and it refuses and cancels any token from Google that grants more or less than it asked for.

## The two permissions in plain words {#permissions}

**The site's own hidden folder** (Google calls it the application data folder, scope `drive.appdata`). Google describes it as "View and manage the app's own configuration data in your Google Drive", and says: "This folder is only accessible by your app and its contents are hidden from the user and from other Google Drive apps." My Knee Score keeps three small files there: the key that encrypts your answers, the site's settings, and notes of where your spreadsheets are.

**Only the files it creates** (scope `drive.file`). Google: "Create new Drive files, or modify existing files, that you open with an app or that the user shares with an app". In practice, the site can see the spreadsheets it made, such as "My Knee Score results", and nothing else in your Drive. A document you wrote, a photo you uploaded, a folder someone shared with you: all invisible to it.

Compare that with the permission a site would ask for to see everything, scope `drive`, which Google describes as "View and manage all your Drive files". My Knee Score does not ask for it.

!shot gs-flow.webp | images/ | Where a saved result goes: sign in, two permissions, encrypted in your browser, into your own Drive. | figure

## Why Google rates this non-sensitive {#google}

Google sorts every permission an app can ask for into three levels, and the higher the level, the more checking Google does before the app can be used by the public.

- **Non-sensitive:** "These scopes provide the smallest scope of authorization and only require basic OAuth App Verification."
- **Sensitive:** these "provide access to specific Google user data" and "require additional OAuth App Verification".
- **Restricted:** these "provide wide access to Google user data" and need restricted-scope verification; an app that keeps such data on its servers also needs a security assessment.

Google's own Drive guide lists `drive.appdata` and `drive.file` among the non-sensitive scopes it recommends for typical apps. It tells developers to pick the narrowly focused scope and to "avoid requesting scopes that your app doesn't require. Users more readily grant access to limited, clearly described scopes."

!shot gs-ladder.webp | images/ | Google's three levels for Drive permissions; My Knee Score uses only the non-sensitive one. | figure

The app's Google Cloud settings show the same thing from the inside. Its data access page lists the two Drive scopes under non-sensitive, and nothing under sensitive or restricted.

!shot gs-scopes.webp | images/ | The app's Google Cloud data access page: two non-sensitive Drive scopes, nothing else. Project hidden. | figure

And Google's verification page states it in one line: "Verification is not required since your app is not requesting any sensitive or restricted scopes." The app's name and logo have been checked by Google and are shown to users.

!shot gs-verified.webp | images/ | Google's verification centre: branding verified, and no further verification required. Project hidden. | figure

This is a deliberate outcome, not an accident of paperwork. Asking for less is what keeps the app in the non-sensitive tier.

## Where your results live {#where}

- **A spreadsheet in your Drive.** Each saved result becomes one row in "My Knee Score results": an id, the date and time, the label "Short Knee Score", and your ten answers.
- **Each answer is encrypted in your browser** before it is saved, so the cells in your spreadsheet look like random text. The date and label stay readable, so the file still makes sense in your Drive.
- **The key sits in the hidden folder,** as a file called `mykneescore-data-key.json`.
- **There is no server of ours.** In the site's privacy page: "This site has no server of its own for your answers." The site is a set of web pages hosted on GitHub Pages. Its security policy only allows the page to talk to Google's sign-in and Drive services, plus an anonymous visit counter.

My area reads the results back from your spreadsheet, in your browser, and shows them. It keeps nothing.

!shot gs-n-direct.webp | images/ | Straight to your own Drive: answers locked in the browser, past no server of ours. Made with Nano Banana 3. | figure

## A year of my own knee {#journey}

The chart below is my own data, which I am choosing to share. I first started tracking my knee with Chim Gupte, a consultant knee surgeon in London who was initially my doctor, and who is now building OmKneeHealth. My score went from 48 on 1 February 2026 to 84 on 17 December 2026.

!shot gs-chart.webp | images/ | My own Short Knee Score over 2026: 48 in February, 84 in December. Shared with my consent. | figure

!shot gs-n-journey.webp | images/ | A year of my knee, drawn as a climb from 48 to 84; the middle flags are illustrative. Made with Nano Banana 3. | figure

Each point on that chart is a row in a spreadsheet in my Drive. The site draws the chart in my browser, from rows only my Google account can open.

!shot gs-report.webp | images/ | One saved result: the score of 84 and its ten answers, read back from my Drive. | narrow | figure

The empty screen below is a second account. I have two because one uses my own copy of the site (I wrote about [forking My Knee Score](/articles/fork-my-knee-score.html)) and one uses the original. Each account sees only its own results, because each result lives in that account's Drive.

!shot gs-empty.webp | images/ | A second Google account: no results, because nothing was saved in that account's Drive. | narrow | figure

## What this protects, and what it does not {#limits-of-protection}

**It protects against:**

- someone who is shown, sent or shares the spreadsheet: they see dates and scrambled cells, not answers;
- the site's own operators: there is no server for your answers to reach;
- other apps in your Drive: the hidden folder is hidden from them, and the site cannot open their files either.

**It does not protect against:**

- **Google.** The key is in your Google account, in the hidden folder, in clear. The site's privacy page says so: "Google, and this site when you are signed in, can read it." Your answers are as private from Google as anything else in your Drive.
- **Anyone who gets into your Google account,** or into this site while you are signed in.
- **A shared computer.** The site keeps you signed in for up to an hour, sealed in that browser. On a shared machine, use Sign out, under your name at the top right.

The honest summary: this is narrow access plus encryption at rest, inside your own account. It keeps your knee answers out of places they should not be. It is not secrecy from the company that holds your account.

## How to take it back {#revoke}

You are in control of all three pieces, and the privacy page lists each step.

1. **Your results.** In My area, open a result, Edit, then Delete this result. Or delete the "My Knee Score results" spreadsheet in Google Drive, then empty Drive's bin.
2. **The key.** In Google Drive, open Settings, then Manage apps. Find the app Google showed when you signed in, open Options, and choose Delete hidden app data. Google's own guide notes users "can also delete your app's data folder manually".
3. **The access.** In your Google Account, open Security, then your connections to third-party apps, and remove this site's access.

Google also withdraws the access it gave when each one-hour sign-in ends.

!shot gs-n-revoke.webp | images/ | Take it back any time: remove access, delete the hidden data, keep your results. Made with Nano Banana 3. | figure

## For the My Knee Score team {#faq}

**Can we see a patient's answers?**
No. Nothing comes to us. The answers are in the patient's own Drive, encrypted.

**Can the site read a patient's other files or email?**
No. It holds no permission for them, and Google would refuse the request.

**Why does Google show "Sovereign Web Platform"?**
That is the name of the platform the site runs on, which is the app Google has verified.

**Is this "certified" by Google?**
No, and we should not say so. Google verified the app's branding and confirmed that its permissions need no further review. That is a statement about how little the app asks for, not an endorsement.

**What should we tell a worried patient?**
The test works without signing in. Signing in only lets you save results to your own Drive, and you can delete them, the key and the access at any time.

## What this does not claim {#limits}

- It does not claim the answers are hidden from Google; they are not.
- It does not claim a security review or certification; none is cited here.
- The screenshots of Google's pages were taken on 17 December 2026; Google may change its wording or levels.
- The site, like every service in this estate, is in beta.

## Where this comes from {#sources}

- Screenshots sent by Dinis on 17 December 2026: Google's consent window, the app's Google Cloud data access and verification pages, and two My area views. The email address and project details were removed.
- Google, [Choose Google Drive API scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), read 17 December 2026.
- Google, [Store application-specific data](https://developers.google.com/workspace/drive/api/guides/appdata), read 17 December 2026.
- The My Knee Score [privacy page](https://mykneescore.health.sovereignweb.site/privacy.html) and its [public source code](https://github.com/SovereignWebsite/Site__Health__MyKneeScore), read 17 December 2026.
- Earlier pieces: [My Knee Score is online](/articles/my-knee-score-online.html), [next steps](/articles/my-knee-score-next-steps.html), and [forking it](/articles/fork-my-knee-score.html).
