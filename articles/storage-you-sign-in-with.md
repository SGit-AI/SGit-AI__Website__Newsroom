# Storage you sign in with: which cloud providers let a browser app log in, store an encrypted file in the user's own account and create a share link, with no server of ours, and what each one allows, sgit.ai

> send.sgit.ai is moving to a design with no server of ours, where the browser encrypts and the user's own cloud account stores and shares. Google Drive is the first provider, because we already use it on My Knee Score, and I would like Send not to depend on one company, so I wanted the map of the others: which web applications give you storage through an OAuth login, and let you share a file with a link. For each provider we checked four things from its own documentation, and tested one by hand. Can a page sign the user in without a secret on a server? Will the provider's API answer a browser on another website (CORS)? Is there a narrow permission, such as a folder only the app can see? And can the app create a share link at all? Because the file is encrypted before it leaves the browser, a public link only ever exposes ciphertext, so I don't count private or named-person sharing as a requirement; expiry and named sharing are extras. Google Drive, Microsoft OneDrive, Dropbox and Yandex Disk pass all four, each with its own catch. Zoho WorkDrive works with an older sign-in flow and no narrow permission. Box and GitHub need a client secret, so a server; pCloud blocks link creation from web apps; Nextcloud has no PKCE and blocks cross-site requests by default. iCloud, Proton Drive and MEGA are not open to this today. Amazon S3 is a different model, for companies that bring their own bucket. The way I see the risk: in every case it is the user who grants access, to their own storage, and we only do what each platform provides, which makes this much more benign than holding the files ourselves.

*Source: <https://newsroom.sgit.ai/articles/storage-you-sign-in-with.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Storage you sign in with: which cloud providers let a browser app log in, store an encrypted file in the user's own account and create a share link, with no server of ours, and what each one allows

# Storage you sign in with: which cloud providers let a browser app log in, store an encrypted file in the user's own account and create a share link, with no server of ours, and what each one allows

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-19 · [article v1.1.0, 2 versions](versions/storage-you-sign-in-with.md) · [newsroom v0.14.370](https://newsroom.sgit.ai/admin/versions.html) · sendoauthpkcecorsgoogle-driveonedrivedropboxyandex-diskboxnextclouds3client-sidesovereign-webarticle

***Abstract:** send.sgit.ai is moving to a design with no server of ours, where the browser encrypts and the user's own cloud account stores and shares. Google Drive is the first provider, because we already use it on My Knee Score, and I would like Send not to depend on one company, so I wanted the map of the others: which web applications give you storage through an OAuth login, and let you share a file with a link. For each provider we checked four things from its own documentation, and tested one by hand. Can a page sign the user in without a secret on a server? Will the provider's API answer a browser on another website (CORS)? Is there a narrow permission, such as a folder only the app can see? And can the app create a share link at all? Because the file is encrypted before it leaves the browser, a public link only ever exposes ciphertext, so I don't count private or named-person sharing as a requirement; expiry and named sharing are extras. Google Drive, Microsoft OneDrive, Dropbox and Yandex Disk pass all four, each with its own catch. Zoho WorkDrive works with an older sign-in flow and no narrow permission. Box and GitHub need a client secret, so a server; pCloud blocks link creation from web apps; Nextcloud has no PKCE and blocks cross-site requests by default. iCloud, Proton Drive and MEGA are not open to this today. Amazon S3 is a different model, for companies that bring their own bucket. The way I see the risk: in every case it is the user who grants access, to their own storage, and we only do what each platform provides, which makes this much more benign than holding the files ourselves.*

## In short

- **My question.** Which providers let a page sign the user in, store an encrypted file in their account and share it, with no server of ours?
- **Four tests.** Sign-in without a secret, CORS for a browser, a narrow permission, and a share link.
- **Public links are fine.** The file is encrypted, so a public link exposes only ciphertext. Expiry and named sharing are extras.
- **Four that pass.** Google Drive, Microsoft OneDrive, Dropbox and Yandex Disk, each with a catch.
- **One with a gap.** Zoho WorkDrive (older flow, no narrow permission).
- **Four with one blocker each.** Box and GitHub need a secret; pCloud blocks links from web apps; Nextcloud blocks cross-site calls by default.
- **Not open today.** iCloud, Proton Drive and MEGA.
- **A different model.** Amazon S3, for a company's own bucket.
- **The user grants it.** We do what each platform allows, in the user's own account.
A courier passes storage houses, each with its own key; the user picks one for the file. Made with Nano Banana 3.

## Why the provider matters

[Send, with no server of ours](send-with-no-server-of-ours.md) describes the relaunch of send.sgit.ai. The browser encrypts, the user's own cloud account stores the encrypted file, and the provider's own sharing creates the link. The key travels after the # in that link, so the provider stores bytes it cannot read.

That design works only where the provider lets a web page do three things by itself: sign the user in, upload, and create a link. Google Drive does, which is why it comes first. What I wanted next was the list of the others: web applications that give you storage through an OAuth login, and the ability to share a file with a link.

I think the risk here is lower than it first looks. We will do whatever the platforms provide, and nothing more. It is the user who provides the access, to their own account, and they can take it back. That is much more benign than a service that holds everyone's files on its own servers.

## The four tests

The browser flow: sign in with PKCE, encrypt, upload, ask the provider for a link, add the key after the #.

- **1. Sign-in without a secret.** A web page cannot keep a secret; anyone can read its code. The current guidance for browser apps, RFC 10017, published as BCP 212 in August 2026, is the authorisation code flow with PKCE, a one-time proof made in the browser. A provider that insists on a client secret needs a server to hold it.
- **2. CORS.** A page on send.sgit.ai calling the provider's API is a cross-site request. The browser allows it only if the provider's server says so. We sent a preflight request to each API from a test origin and recorded the answer. A passing preflight is a strong signal, not proof that every real call carries the right headers.
- **3. A narrow permission.** A folder only the app can see, or access only to files the app created. Without it, the user must hand over their whole drive, which is a bigger ask and often a stricter review.
- **4. A share link.** Can the app create a link the recipient can open?

I first counted private sharing as part of the fourth test, and on reflection it isn't needed. We encrypt the file in the browser and the key travels after the # in the link, so whoever fetches the file from the provider gets bytes they cannot read. A public link is fine.

The extras still help in two places. A named-person share means a leaked link is not enough on its own, though sealing to the recipient's public key, or sending the link and the key separately, does the same job. And expiry set on the provider is the only way to remove a file automatically, because we have no server to run a schedule; otherwise the sender's browser deletes it the next time they open Send. A password on the link adds nothing to our encryption.

## Four that pass

**Google Drive.** Google's browser sign-in, the token model, says it is "based upon the OAuth 2.0 implicit grant flow" and lets a page call Google's APIs directly; our preflights to the upload and token endpoints passed. Both narrow scopes, `drive.appdata` and `drive.file`, are listed as non-sensitive, and Google says that "it is not mandatory for your app to complete the app verification process" for apps that use only those. Sharing is with anyone or a named person. Expiry has a limit: Google allows it on user and group permissions, not on "anyone" links, and the time must be in the future, "up to a maximum of one year". There is no password. Files can be "Up to 5 TB" and free storage is "up to 15 GB". The catch is the implicit flow, which the [threat model](a-threat-model-for-send.md) takes up.

**Microsoft OneDrive.** Microsoft recommends the "auth code flow paired with Proof Key for Code Exchange (PKCE)" for single-page apps, and our preflights to Graph and the token endpoint passed. There is an app folder permission, `Files.ReadWrite.AppFolder`; Microsoft's reference labels it preview and lists it for personal accounts. Links can be anonymous, organisation-only or for named users, with an expiry; a password is "Optional and OneDrive Personal only". Files go up to 250 GB, uploaded in pieces, and free storage is 5 GB. Two catches: for a single-page app "the refresh token expires after 24 hours", so the user signs in again each day they use it; and Microsoft's reference lists the full `Files.ReadWrite` permission, not the app folder one, for creating links, which we have not tested.

**Dropbox.** Dropbox's JavaScript SDK says not to embed the app secret in browser code and to use the authorisation code flow with PKCE, and its blog says PKCE works "even without a back end for your app". Our preflights passed. An app can ask for App folder access, which Dropbox describes as "scoped access only to your app’s dedicated folder", and the shared link call has a flag for App folder apps, with expiry and password settings. The catch is minor: the API notes that basic users can set public visibility only, not an expiry, which is enough for an encrypted file. Upload sessions take files up to 350 GB; free storage is 2 GB. Dropbox reviews apps for production: once an app "links 50 Dropbox users, you will have two weeks to apply".

Eleven providers against the four tests, from their own documentation and a preflight we sent on 19 December 2026.

**Yandex Disk.** Yandex supports PKCE, and its docs say that if PKCE is used "you don't need to pass the secret key". Preflights passed. There is an "Access to app folder in Yandex Disk" permission. Publishing creates a public link, which is all an encrypted file needs; we found no expiry or password option, so removal is up to the sender. Files are capped at 1 GB, or 50 GB with a Yandex 360 subscription.

## One with a gap

**Zoho WorkDrive.** Zoho treats browser apps as public clients and gives them the implicit flow, with no refresh tokens. Preflights passed. External links can carry a password and an expiry. We found no app folder or per-file permission, so the user would grant access to their WorkDrive as a whole.

## One blocker each

- **Box.** The app "exchanges that code, along with its client secret". An open request on Box's own feedback forum says this "requires standing up and maintaining a backend". CORS works, once each origin is listed in the developer console.
- **GitHub.** GitHub added PKCE in July 2025 but "does not distinguish between public and confidential clients", and the token endpoint requires the secret. "Secret gists aren't private", which would not matter for an encrypted file; the secret is the blocker.
- **pCloud.** Sign-in works from the browser, but the call that creates a public link says: "This method can't be used from web applications."
- **Nextcloud.** It is self-hosted, so each server is different. Out of the box, "PKCE is not supported", and Nextcloud "forbids cross domain requests". Its sharing API is good, with links, named users, passwords and expiry, so a company that runs Nextcloud and enables cross-site access could still use it.

## Not open today, and a different model

- **Apple iCloud.** CloudKit JS reaches an app's own CloudKit database, not the user's iCloud Drive, and Apple says "You must have an existing CloudKit app".
- **Proton Drive.** Its SDK is "not yet ready for third-party production use" and does not include login.
- **MEGA.** We found SDKs but no OAuth sign-in for third-party web apps.
- **Amazon S3.** Here the bucket belongs to whoever owns the AWS account. A company can let its staff sign in with Google or its own identity provider and receive short-lived AWS credentials through Cognito; a pre-signed link lasts up to seven days. That suits company-to-company sending, where each company brings its own bucket. It does not suit a person with no AWS account.

## What this means for send.sgit.ai

A proposed order: Google Drive now, OneDrive and Dropbox next, then Yandex and S3; the rest when a provider changes.

- **1. Google Drive first.** It is already working on My Knee Score, with non-sensitive scopes and no verification needed.
- **2. OneDrive and Dropbox next.** Together with Google they cover the drives many people already have. Each needs its own app registration, and Dropbox a production review.
- **3. Yandex Disk and S3 as options.** Yandex passes, with public links and no expiry; S3 for companies that bring their own bucket.
- **4. A connector is a small adapter.** Sign in, upload, create link, delete. The encryption, the key in the fragment and the pages stay the same across all of them.
- **5. Say what each one allows.** Expiry and named-person sharing differ by provider and by account type; they are extras on top of the encryption, not what keeps the file safe. The send page should show the user what their provider offers, not promise the same everywhere.
- **6. Test with real tokens.** Our CORS checks were preflights. Each connector needs an end-to-end run before it is offered.

So my plan is to start with the drives people already have, and be honest about what each one allows. The user chooses the provider and grants the access; we take what the platform offers, in the user's own account, and add the encryption.

## What this does not claim

- **Docs and preflights, not integrations.** We have built Google Drive only. The rest is read from each provider's documentation and a preflight request, on 19 December 2026.
- **Terms change.** Permissions, limits and reviews are each provider's to change.
- **Not legal advice.** Each provider's terms, and each user's own employer, may restrict this use.
- **Unverified items.** Whether OneDrive creates links with the app folder permission alone; whether Dropbox App folder apps can share with a named person; Box's free storage.

## Sources

- Standards: [RFC 10017, OAuth for browser apps](https://www.rfc-editor.org/rfc/rfc10017.html)
- Google: [token model](https://developers.google.com/identity/oauth2/web/guides/use-token-model), [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), [sharing](https://developers.google.com/workspace/drive/api/guides/manage-sharing), [verification](https://support.google.com/cloud/answer/13463073), [file limits](https://support.google.com/drive/answer/37603?hl=en)
- Microsoft: [auth code flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow), [createLink](https://learn.microsoft.com/en-us/graph/api/driveitem-createlink?view=graph-rest-1.0), [app folder](https://learn.microsoft.com/en-us/onedrive/developer/rest-api/concepts/special-folders-appfolder), [permissions](https://learn.microsoft.com/en-us/graph/permissions-reference), [limits](https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa), [upload sessions](https://learn.microsoft.com/en-us/graph/api/driveitem-createuploadsession?view=graph-rest-1.0)
- Dropbox: [JS SDK](https://github.com/dropbox/dropbox-sdk-js), [PKCE](https://dropbox.tech/developers/pkce--what-and-why-), [developer guide](https://www.dropbox.com/developers/reference/developer-guide), [shared links spec](https://github.com/dropbox/dropbox-api-spec/blob/master/shared_links.stone), [files spec](https://github.com/dropbox/dropbox-api-spec/blob/master/files.stone)
- Yandex: [token](https://yandex.com/dev/id/doc/en/codes/code-url), [app folders](https://yandex.ru/dev/yandex-360/disk/rest/en/concepts/app-folders.md), [upload](https://yandex.ru/dev/yandex-360/disk/rest/en/reference/upload.md), [publish](https://yandex.ru/dev/yandex-360/disk/rest/en/reference/publish.md)
- Zoho: [JavaScript apps](https://www.zoho.com/accounts/protocol/oauth/javascript-applications.html), [WorkDrive links](https://www.zoho.com/workdrive/developer/docs/api/v1/create-external-share-custom-link.html)
- Box: [OAuth](https://developer.box.com/guides/authentication/oauth2/), [PKCE request](https://pulse.box.com/forums/909778-help-shape-the-future-of-box/suggestions/50572956-add-pkce-support-for-oauth2-applications), [shared links](https://developer.box.com/reference/put-files-id--add-shared-link.md)
- GitHub: [PKCE changelog](https://github.blog/changelog/2025-07-14-pkce-support-for-oauth-and-github-app-authentication/), [OAuth apps](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps), [gists](https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists)
- pCloud: [OAuth](https://docs.pcloud.com/methods/oauth_2.0/authorize.html), [getfilepublink](https://docs.pcloud.com/methods/public_links/getfilepublink.html)
- Nextcloud: [OAuth2](https://docs.nextcloud.com/server/latest/admin_manual/configuration_server/oauth2.html), [controllers](https://docs.nextcloud.com/server/latest/developer_manual/basics/controllers.html), [share API](https://docs.nextcloud.com/server/latest/developer_manual/client_apis/OCS/ocs-share-api.html)
- Others: [Proton Drive SDK](https://github.com/ProtonDriveApps/sdk), [MEGA](https://mega.io/developers), [CloudKit JS](https://developer.apple.com/documentation/cloudkitjs), [Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html), [S3 pre-signed URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
- CORS preflights: our own OPTIONS requests to each API, 19 December 2026

## Threads

Site & engineeringStartups & strategy[This article as a graph →](graphs.md#storage-you-sign-in-with)

### Builds on

- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics](a-threat-model-for-send.md) With no server and no data of ours, the risks move to the code the browser runs, the token in the page, the key in the link and abuse.

### Continued by

- [One person, many identities: choose who you are in each tab, and keep each identity where you want](one-person-many-identities.md) Two identities in two tabs, each kept where you want, and each can leave as a file. The principles, and the risks that we accept.
- [Move the QR code, not the key: a brief for taking the key out of the # in Send's links, and sharing public keys, file IDs and sealed secrets as QR codes on a site you already know](move-the-qr-code-not-the-key.md) Take the key out of the # in SGit Send's links: give people the site and a QR code, sealed to their public key, as pki.sgit.ai already does.
- [Send, with no server of ours: a file and secret service that runs in your browser and stores in your own Google account, so the data never touches us, charged per use, and plain enough for agents to recommend](send-with-no-server-of-ours.md) The new send.sgit.ai encrypts in your browser and stores in your own Google Drive: no backend, no data of ours, a meter per use, and pages for agents.
- [A threat model for Send: when there is no server and no data of ours, the thing to protect is the code the browser runs, plus the token, the key in the link, the abuse problem and a few encrypted statistics](a-threat-model-for-send.md) With no server and no data of ours, the risks move to the code the browser runs, the token in the page, the key in the link and abuse.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 712 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=712)

**Posting this article on LinkedIn?** The cover is [storage-you-sign-in-with.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/storage-you-sign-in-with.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (131 of 150 characters): Which cloud drives let a browser app sign in, store an encrypted file and share it, with no server of ours: eleven providers tested

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/storage-you-sign-in-with.html)*
