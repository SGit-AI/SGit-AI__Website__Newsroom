# Memo 11: the GitHub remote code execution talk at Black Hat Europe, and what should have happened

Dinis Cruz to the newsroom writer, 10 December 2026 (voice, lightly edited). About a talk on 9 December 2026 at Black Hat Europe. Dinis did not see the whole talk but asked a question at the end. Facts to be researched and checked before writing.

## What Dinis understood (to verify)

- A researcher found remote code execution on GitHub servers, with the ability to read repositories across organisations.
- Cause: a variable (an environment variable or a parameter, possibly set through SSH connection options) that could be injected into a command and so executed server side.
- Found first on GitHub Enterprise Server, run locally and reverse engineered (without source code, as Dinis understood it); then weaponised against github.com, landing on the storage servers: read access to every repository on that server (public and private, many accounts), secrets, and code execution.
- An "is GitHub Enterprise" true/false flag initially stopped the exploit working on github.com.
- Reported to GitHub, which made it stop working within a couple of hours (stopping it is not the same as patching it). Bounty: $100,000.
- Questions: the researcher's report; what GitHub said (post-mortem, advisory, CVE); whether customers were told; whether GHES users could escalate to everything on their own server.

## Dinis's analysis

1. **The identity is lost at the gate.** No user request should ever be able to reach data outside that user's capability. The process serving the request should run as an identity that exists only for that user, not as a process with access to everything kept in check by business logic. Better: a container per user with keys that can only decrypt that user's data, so cross-tenant access is impossible, and attempts stand out. Dinis is aware this is hard engineering, and that legacy code stays because it works.
2. **GitHub is mission-critical infrastructure.** If it goes down the world stops; every country and company should treat it that way, and mostly does not, because it rarely goes down. Global outages suggest legacy code and infrastructure that should have been refactored. Integrity matters more than confidentiality: many repositories do not use signed commits, so server-side access means changing code, reading secrets, and second and third compromises downstream.
3. **Detection.** Processes ran that should never run; files outside the user's space were read. The exploit stopping before the report would have shown GitHub was watching. SIEMs drown in noise; structured, semantic-graph analysis of execution paths would make a read-only path that suddenly executes stand out.
4. **Living off the land.** Why does that server have those tools and those privileges at all?
5. **Security by obscurity.** The researcher reverse engineered; GitHub and GHES server code is not public. Make researchers' work efficient; mission-critical code should be public, verified, certified and cross-checked, especially in 2026.
6. **GHES may be as bad or worse.** A normal user on a GHES instance could escalate and see everything on that server. Did it get a CVE?
7. **The questions after the fix.** Has it been exploited before? Do the logs exist to know? Advanced attackers keep such bugs quiet and use them strategically (the Enigma film: the value of knowing is greater than acting). Industry habit: no evidence of exploitation, or no secondary evidence (as with Snowflake, where other companies' breaches showed it), so "nothing to see here". Instead: what could have happened, not only what did. How far could it go: delete, change, pivot to admin? One server, 0.1% or 100% of storage? Were affected customers told?
8. **The bounty.** $100,000 is a good amount; it can also read as "stay in your lane, nothing to see here", which shows how serious it was.
9. **The systemic story (Three Mile Island style).** Why was this possible? Because the non-functional requirements and the investment to change the architecture are not there; the people inside who want to drive the change lack power; customers do not ask because they are not aware, and are not given the tools to be aware. Not malice: the system is broken. If customers do not ask because they are not told, the model is broken.

## Requests

- Map this out, research the facts, write the article.
- Separate article later (Dinis asked to be pinged): the economics of a vulnerability, whose value falls to zero once known; a weapon that hands the defender a full copy and blueprint each time it is used, so it is one-use if detected; why that deters some weaponisation.
- Follow-up articles later on the architecture elements.
