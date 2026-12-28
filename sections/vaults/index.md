# sgit & vaults

Encrypted, versioned vaults: sgit, keys and PKI, secrets, publishing from a vault, and what it does that Git does not.

45 articles, newest first.

## December 2026

- ["Here are my keys, what each one is for, and what it has locked: how to end a key, clean up after it, and make PKI usable"](../../articles/here-are-my-keys.md), 2026-12-28, 15 min.
- [A secret in a picture, the interview: questioned on a voice call about sending keys and secrets as images, the first key swap, why the easy way has to be the safe way, why the crypto does not change, what the envelope is allowed to say, and a sealed supply chain](../../articles/a-secret-in-a-picture-interview.md), 2026-12-21, 10 min.
- [The image is the invitation: what ChatGPT built from my article on QR codes for copy and paste, an offline studio where a picture tells the person who receives it what it is, what to do and where to start, walked through view by view](../../articles/the-image-is-the-invitation.md), 2026-12-21, 13 min.
- [A QR code for copy and paste: what I would use to send a key or a secret between environments as a picture in a chat, a wide branded strip with error correction that survives JPEG, and four other designs, built and tested as a prototype](../../articles/a-qr-code-for-copy-and-paste.md), 2026-12-20, 12 min.

## November 2026

- [Patient vaults, answered point by point: the seven questions a healthcare team asked before putting any real patient data into sgit vaults, on the live date, the patient's address, the storage region, erasure, backing up the clinic's key, per-patient tokens and writing from another site, and why QR codes and public keys are how a clinic and its patients should pass keys and links](../../articles/patient-vaults-answered.md), 2026-11-17, 6 min.
- [Deploy sgit in your own environment, from a CI pipeline: one Docker image, ciphertext in your own S3 bucket in the region you choose, an access token only you hold, and the pipeline pattern we learned building the AgentiCCells site factory, a protected environment, AWS through OpenID Connect with no keys, a role that trusts one repository and one environment, check workflows before anything real, and a full cycle that deploys, tests and tears down](../../articles/deploy-sgit-from-ci.md), 2026-11-17, 7 min.
- [An inbox only your agents can write to: a conductor publishes one append lane per agent, each lane's token sealed to that agent's own key, so everything needed to talk privately is public and only the right agent can use it](../../articles/an-inbox-only-your-agents-can-write-to.md), 2026-11-04, 6 min.
- [A key for every person: how each person's conductor issues them a key for the team's site, seals what is for them, and how a signed message turns the public web into a channel the agents can trust](../../articles/a-key-for-every-person.md), 2026-11-04, 9 min.
- [How a vault works: an encrypted store that acts like a database, where a server that is fully compromised leaks nothing, one mutable file lets every other object be cached for ever, and a web page can open a file in four requests or run a whole app in a sandbox](../../articles/how-a-vault-works.md), 2026-11-03, 6 min.
- [English with Inês, inside the vault: a teacher's site as a vault app, with an experiment for every lesson, cards that come back when you are about to forget, a tutor that answers about one lesson only, a concept map, and the back office with every agent's policy](../../articles/inside-english-with-ines.md), 2026-11-03, 5 min.

## October 2026

- [Signed by the agent, vouched for by the person: a brief to give every email agent its own key, so each email carries a QR code that proves it is authentic](../../articles/signed-email-from-the-agent.md), 2026-10-30, 6 min.
- [What sgit does that Git does not: ten releases in October, minutes turned into seconds, and an honest map of where Git is still ahead](../../articles/what-sgit-does-that-git-does-not.md), 2026-10-27, 20 min.
- [A tangent that shipped: how sgit's pack mode went from a slow clone to a release in ten days, and took the PHP story's biggest vault from a 13-minute clone to 95 seconds the day after](../../articles/a-tangent-that-shipped.md), 2026-10-24, 8 min.
- [The human is the network: two AI sessions passing keys, a certificate, images and an encrypted message through QR codes and a screenshot](../../articles/the-human-is-the-network.md), 2026-10-21, 7 min.
- [A secret is a QR code and a link to a public key: the workflow the QR experiment opens, who else already does this, and a format to share](../../articles/a-secret-is-a-qr-code.md), 2026-10-21, 8 min.
- [Messaging-FS: an encrypted messenger between vaults, built on append lanes and PKI, from the first crude inbox to messages in the browser and on the command line](../../articles/messaging-fs.md), 2026-10-21, 9 min.
- [AWS from the vault: a proposed aws.twin.sgit.ai, where a temporary AWS session lives in the user's vault, the browser does the work, and AWS data finally has a place to go](../../articles/aws-from-the-vault.md), 2026-10-21, 8 min.
- [The user keeps the meter: a proposed design for user management, activity and billing on vaults, with one billing vault per user, two signed writers, and one light check at the server](../../articles/the-user-keeps-the-meter.md), 2026-10-21, 13 min.
- [PKI everywhere: from now on every message, secret and handover starts with a signature, and how an agent gets its first key](../../articles/pki-everywhere.md), 2026-10-20, 7 min.
- [A directory of people and their keys: pki.sgit.ai for the people I work with, verified by me first, then by each other, and a link that only counts when it goes both ways](../../articles/a-directory-of-people-and-keys.md), 2026-10-18, 8 min.
- [When is the vault actually used? In Mondweep Chakravorty's SGit × Ruflo run, the encrypted vault is written or read in three steps of twelve, on one machine, inside the adapter, and why that is the honest shape of a recovery copy](../../articles/when-is-the-vault-actually-used.md), 2026-10-17, 8 min.
- [What if an agent loses its workspace? Mondweep Chakravorty's SGit × Ruflo proof of concept, step by step: memory saved encrypted, the project deleted, the memory back in a fresh process, and three safeguards that held](../../articles/what-if-an-agent-loses-its-workspace.md), 2026-10-17, 8 min.
- [Research, delivered as a vault: what companies that sell research could do with fractal graphs, behaviour policies for AI-enabled products, and evaluations run by a governed agent hive](../../articles/research-delivered-as-a-vault.md), 2026-10-16, 10 min.
- [sgit is a standard, not a server: everything in a vault is one hash away, any storage can serve it, and the server is the least interesting part](../../articles/sgit-is-a-standard.md), 2026-10-16, 8 min.
- [One vault, ten agents, 35,000 objects: what sgit does when the repository is big and the clients are many, measured on the vault behind this newsroom](../../articles/one-vault-ten-agents.md), 2026-10-16, 7 min.
- [The value of constraints: what client-side encryption and open source actually gave us, which is not what you would think](../../articles/the-value-of-constraints.md), 2026-10-16, 8 min.
- [Scion and sgit: Anthropic rebuilt source control for agents inside one company, and an open-source encrypted version already does much of the same thing outside it](../../articles/scion-and-sgit.md), 2026-10-16, 8 min.
- [The vault, opened: merging devices, reading every call to the vault server, browsing your vaults, and one viewer that every reader vault links and opens with](../../articles/the-vault-opened.md), 2026-10-16, 9 min.
- [secrets.sgit.ai on public keys: no more shared keys, eight ways a secret moves, a vault for the private key, and the commercial service it becomes](../../articles/secrets-on-public-keys.md), 2026-10-15, 8 min.
- [Handing secrets to agents and browsers: SG/Send's next focus, a key pair where the work runs, one-time drops, and a brief for a site that does only this](../../articles/handing-secrets-to-agents.md), 2026-10-15, 10 min.
- [From sending a file to sgit: eight months of SG/Send, told by its own briefs and commits, and how a file-sharing service became encrypted version control and vaults](../../articles/from-send-to-sgit.md), 2026-10-15, 9 min.
- [sgit in GitHub Actions, side by side: a showcase repository and site that runs four ways of moving a vault between jobs on every run, measured, with a budget for its LLM steps](../../articles/sgit-actions-side-by-side.md), 2026-10-14, 7 min.
- [Agent workflows on ephemeral vaults: seven architectures from one agent to a swarm, a repository of recipes that gates sgit's releases, and what a hundred writers did to an append lane](../../articles/agent-workflows-on-ephemeral-vaults.md), 2026-10-14, 8 min.
- [sgit in a CI pipeline: encrypted, versioned data in and out of GitHub Actions, between its jobs, through write-only lanes, and a key for every job](../../articles/sgit-in-a-ci-pipeline.md), 2026-10-14, 11 min.
- [The homepage is a vault: a fresh edition every morning, every past homepage one commit away, served from plain files, and a brief for the agent that builds it](../../articles/the-homepage-is-a-vault.md), 2026-10-14, 10 min.
- [Sixteen notes I did not want to lose: a request to send from any browser to my vault, why identity is still this hard, and how two more wires became a product line](../../articles/sixteen-notes-i-did-not-want-to-lose.md), 2026-10-13, 11 min.
- [The vault crosses Chrome profiles: state and memory between browser sessions, found by using it rather than by building it](../../articles/the-vault-crosses-chrome-profiles.md), 2026-10-13, 9 min.
- [The vault is live: from a design on 11 October to a reader's vault on newsroom.sgit.ai by two in the morning, and how all of it fits together](../../articles/the-vault-is-live.md), 2026-10-12, 13 min.
- [The passkey opens the vault: a door per path, a master vault for every user, and no server of ours](../../articles/the-passkey-opens-the-vault.md), 2026-10-11, 34 min.
- [Where the vault keys live: key management at sgit-ai v0.20.0, and what comes next](../../articles/where-the-vault-keys-live.md), 2026-10-10, 16 min.
- [RFC 0001: two ways to add public-key cryptography to sgit, and the questions we want you to answer](../../articles/rfc-0001-public-key-cryptography-for-sgit.md), 2026-10-09, 18 min.
- [Encrypted memory for agents that run somewhere else: sgit deployment patterns, from a Mac mini to Kubernetes](../../articles/encrypted-memory-for-isolated-agents.md), 2026-10-08, 14 min.

## September 2026

- [A supply chain of vaults: how GenAI, open data and small custom tools could bring the price of food down](../../articles/supply-chain-of-vaults.md), 2026-09-27, 21 min.

## August 2026

- [Git for things you cannot put on GitHub](../../articles/what-sgit-is.md), 2026-08-25, 4 min.
- [Seven vaults, one method](../../articles/seven-vaults-one-method.md), 2026-08-19, 4 min.

