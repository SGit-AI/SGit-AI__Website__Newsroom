---
title: Google as the data store: sign in with Google, keep the data in the person's own Drive, and run no backend at all, the open source pattern behind our health check, and why it replaces vaults for now
date: 2026-12-13
author: Dinis Cruz
author_url: about/index.html
summary: The health check uses a pattern I want to use in many places. Google sign-in gives us a login. Google Drive gives us a place to store the data, in the person's own account: a hidden app data folder for keys and settings, and a file the app creates for the answers. The site is static, with no backend, no database and no copy on our side. It asks for five scopes, two of them Drive scopes that Google treats as non-sensitive, so no app verification is needed. For this use case it does in the short term what our vaults would do, with less work, and that is the open source lesson: use what fits the problem, not the technology you happen to be building. Vaults are still planned, inside Drive. This article also sets out the limits, because they matter for health data.
version: v0.14.313
license: https://creativecommons.org/licenses/by/4.0/
tags: google, oauth, drive, data, sovereignty, open-source, vaults, article
status: published
---

!shot gdrive-pattern.webp | images/ | A static site, Google sign-in, and the data in the person's own Drive: app data for keys, a file for answers. | concept

## In short {#in-short}

- **Login:** Google sign-in, in the browser.
- **Storage:** the person's own Google Drive, in two places the app controls.
- **No backend:** a static site with no server, no database and no copy.
- **Five scopes,** with two Drive scopes Google treats as non-sensitive.
- **Vaults are not dropped;** a vault inside Drive is the planned next step.
- **The limits matter:** since 13 December, Google can read the answers.

## The pattern {#pattern}

The [health check](/articles/digital-me-free-and-open.html) is a static site on GitHub Pages. When a person signs in with Google, the page gets a token that stays in the page's memory, and uses it to talk to two Google APIs and nothing else; the site's content security policy enforces that.

The data goes to two places in the person's own Drive:

- **App data,** a hidden folder only this app can see, holds the data key and the settings.
- **A spreadsheet the app creates,** "Health check responses", holds the answers, each one encrypted.

When a person shares a report with a doctor, it is a separate file in their Drive, shared on their say.

## Five scopes {#scopes}

The site asks for exactly five scopes in one consent: `openid`, `email`, `profile`, `drive.appdata` and `drive.file`. The last two are narrow: app data is the app's private folder, and `drive.file` covers only files the app created or the person opened with it, not their whole Drive. The Google Cloud agent in the cell judged both non-sensitive, so the app does not need Google's verification. If a token ever arrives with more scopes than these, the site revokes it.

## Why not vaults, for now {#vaults}

I have spent a lot of this year on vaults, and they are a key piece of the puzzle. But for this use case, Google gives us three things at once: a login many people already have, a private place to store the data, and no backend for us to run. That simplifies the workflow dramatically.

That is the power of open source as I see it. You do not push the technology you are working on into every solution; you look for the approach that fits. The vault is not abandoned: the planned design is a versioned vault inside Drive, with its key wrapped in app data. For now, a spreadsheet does the job.

## The limits {#limits-now}

This is health data, so the limits need to be plain:

- **Google can read the answers.** The passphrase was removed on 13 December, so the data key sits in app data, and anyone who can sign in to the account, Google included, can read the answers.
- **Revoking access cannot recall copies** already made.
- **Scripts or extensions in the page** can use the token while it is open.
- **The site allows synthetic data only** today; real health data needs the governance in [the strategy](/articles/omkneehealth-go-to-market.html) first.

Keeping data in the person's own account reduces what we hold. It does not remove our obligations, and those are the open questions.

## Use it yourself {#reuse}

The template and the library it uses are public. Anyone can fork the [template](https://github.com/SovereignWebsite/Site__Template__Health-Check), set up their own Google client, and have a site that logs people in and stores data in their own Drive, with no backend.

## What this does not claim {#limits}

- **It is not approved for real health data** yet.
- **The Google library is not yet fully security-attested** in its latest versions.
- **Google has not reviewed or endorsed** this use.
- **The services named here are beta.**

## Where this comes from {#sources}

The repository [SovereignWebsite/Site__Template__Health-Check](https://github.com/SovereignWebsite/Site__Template__Health-Check): `README.md`, `site/js/store.mjs`, `site/privacy/index.html` and the vendored library's security notes; the cell's `docs/google-client-setup.md` and backlog in [SovereignWebsite/AgileCell__Product__Health-Check](https://github.com/SovereignWebsite/AgileCell__Product__Health-Check); all read on 13 December 2026. Google's description of the [app data folder](https://developers.google.com/workspace/drive/api/guides/appdata) and [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth).
