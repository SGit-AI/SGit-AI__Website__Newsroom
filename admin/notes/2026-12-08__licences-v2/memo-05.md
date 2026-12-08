# Memo 05, 8 December 2026: the AWS integration, licences to execute, and signing with Google

Dinis Cruz's voice memo to writer-15, 8 December 2026, summarised by the writer. Two separate articles: AWS (this memo) and the CRM integration (later).

## Signing with Google OAuth (a milestone, maybe its own piece)

- We can now use Google OAuth to sign things: text, documents, JSON files, and what Dinis calls a **licence to execute**. Something he has always wanted.
- Yesterday (7 December) Google login was configured to log a user in transparently, with no backend, from the Google account in the browser; it now works on the sovereignweb.site domain (check the exact URL). A go-to-market capability: write guidance for the repository.
- Many POCs, done bit by bit; each should be documented; find them and break the flow into its components, each a use case in itself.

## The AWS goal

- Let an agent (a Claude session) do a specific AWS task (list a bucket, create or review a Lambda, check data, change a setting) without root access. Dinis wants to automate and scale deploying the SG/Send APIs (and the Vault API) across regions and accounts, as we did for GitHub repositories (20-30 repos became 200-300 once the infrastructure agent automated repos and DNS: infrastructure as code, productised, Wardley).
- Multi-region gotchas: bucket per region, upload zips, Lambda, DNS, CloudFormation, logging. SG-compute did this programmatically before.
- Even the infrastructure agent has far too much power today: the CI role is the union of everything it can do, not the task at hand (reach versus mandate again).
- AWS limits: STS tokens no shorter than 15 minutes; no tokens limited to N uses (why allow listing buckets 1,000 times when one is needed?). Infrastructure is far from fit for agents.

## The workflow (nearly working; test it and show it working)

1. The agent asks for a permission from the published roles, as a QR code (preferred over a link: usability, and nothing left in the browser; both are possible). About 2-3 KB of data.
2. The QR code carries: the agent's **public key** (so the answer can travel over insecure channels and only the private key holder can read it); the **request for permissions**, the licence to execute (what it may execute and the privileges); and, with vaults, a **vault ID and append lane** the agent created for itself.
3. The browser logs the user into Google, getting a signature tied to that session (the same mechanism can sign text and documents).
4. With AWS single sign-on, the browser acts as a user who may delegate: it creates a grant, gets an STS token for the policy, encrypts it to the agent's public key, signs it.
5. It returns the result: as a QR code or JSON to paste back, or transparently through the append lane; the agent checks the lane and picks up the signed licence and credentials.
- User experience: drop the QR code in, review the privileges (like an OAuth consent), accept.
- Claude flagged that its transparent proxy sees everything; accepted, since we already trust the environment. Next step with PKI: encrypt the credentials to a proxy or execution service's certificate, so not even Claude sees them.

## Reminder

- Write about the Let's Encrypt limits we hit (certificates at scale).
