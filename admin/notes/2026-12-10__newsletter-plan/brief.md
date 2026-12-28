# Brief: the newsroom newsletter, the personal issue and newsroom.crm

Written by writer-15 on 10 December 2026, from Dinis Cruz's voice note of the same day (memo 21 in admin/notes/2026-12-08__licences-v2/). A plan and a brief for agents; nothing here has been sent, and an agent never sends: a person does.

## Decisions (Dinis, 10 December 2026, about 17:55 UTC)

- **Where it lives: account A.** A new agent, `cl-1.newsroom.crm@dinis`, specific to the newsroom (option (a) of the maestro's two). Asked of the maestro the same evening.
- **The workflow is the product.** How issues are chosen, written, approved and sent is not yet defined, and defining it is part of the job: this team designs the newsletter workflow, runs it here, and documents it so that a newsletter team can later be offered as a service.
- **Still open, for the team to propose:** batch issue or weekly; which Gmail account sends; whether the gateway may send an approved issue or a person presses send each time; the author line. The rule stands: an agent never sends on its own.

## Where we are

- **The content is there.** 223 articles dated since 10 November 2026 (this repository, by frontmatter date), 513 in all since 13 October.
- **The newsletter exists but stopped.** Nine issues in admin/content/newsletter/; the last three were all on 18 October. Nothing since, so about 200 articles have never been in an issue.
- **The machinery exists.** An issue is a narrative over six to eight articles with `!collage`, `!quote` (checked word for word against the article at build) and `cites:` ([how the newsletter is made](/articles/how-the-newsletter-is-made.html)). Issues also go to LinkedIn as Deterministic GenAI.
- **Subscribing exists, following up does not.** /subscribe encrypts an address in the browser into a write-only vault lane read by the list agent. I do not know how many addresses are in it; nobody has written to them.
- **Personalisation exists in pieces.** Five personas (Jordan, board; Kai, AI builder; Morgan, founder; Rowan, journalist; Sam, security lead), reading lists at /for/make.html, the graphs and section summaries for every article, and the idea of a book for one reader ([a book for one reader](/articles/a-book-for-one-reader.html)).
- **The CRM exists** and is being built against a real case ([the CRM we use ourselves](/articles/the-crm-we-use-ourselves.html)); the email cell design puts Gmail behind Google's own OAuth and one gateway agent ([the email agentic cell](/articles/the-email-agentic-cell.html)).

## What to build

### 1. The batch issue (from the newsroom)

- One issue per release batch with three or more articles; otherwise a weekly issue on Friday covering the week. Never one email per article.
- Same format as issues 1 to 9: the question the articles answer, a paragraph per article that links it, one checked quote each, grouped headings, a collage.
- Published at /articles/newsletter/ first, so the email is a copy of a page that exists, and pasted to LinkedIn.
- Written by the newsletter agent; writer-15 hands it each batch (slugs, teaser, graph) in the release notes.
- Catch-up: one issue per week since 18 October is too many. Send a single "since we last wrote" issue of about ten articles with links to the topic pages, then go weekly.

### 2. The personal issue

- For one person: five to eight articles picked for them, an opening paragraph written for them, and why each article matters to them, in their words where we have them.
- Inputs: their persona (closest of the five), topics they care about, what we last talked about, and what they already received, all from newsroom.crm. Picks come from topics and graph nodes, not from guesswork.
- Dinis can add many people quickly: a name, an address, one line of context ("met at Black Hat, runs AppSec at a bank"), and a persona. The agent drafts; Dinis reviews and sends.
- Every personal issue ends with two links: "send me these every week" and "do not send me these". Regular issues go only to people who said yes.

### 3. newsroom.crm

A CRM for the newsletter, in the shape our CRM website already reads, kept in an encrypted vault:

- **Contacts:** name, address, source (added by Dinis, subscribe lane, event aide), persona, topics, one line of context, language.
- **Consent:** personal-only, subscribed (weekly or per batch), unsubscribed; with the date and how it was given. Unsubscribed is final.
- **History:** issues and personal issues sent (which articles), replies, and notes. No tracking pixels and no click tracking: what we know is what people tell us.
- **Queues:** to draft, waiting for Dinis, sent.
- **Who:** a keeper agent owns the vault (to be created by the maestro); the newsletter agent reads contacts and writes drafts; writer-15 reads topics and history to pick articles; Dinis approves and sends.

### 4. Sending

- Through our own Gmail OAuth connector (the email agentic cell), because it supports HTML with inline images, which the generic connectors handle badly.
- The gateway agent creates drafts in Dinis's Gmail; Dinis sends. For scale: Dinis approves a batch of drafts in one place (the CRM's queue), then sends. Whether an approved batch may be sent by the gateway itself is Dinis's decision, not an agent's.
- Each email: the issue as HTML with images hosted on the site, a plain-text part, the page link, and the two consent links.

## Order of work

1. Maestro creates the newsroom.crm keeper and vault (asked on 10 December).
2. Newsletter agent writes the catch-up issue (issue 10) and a weekly issue each Friday.
3. Dinis adds the first 20 people; the agent drafts 20 personal issues; Dinis sends them from Gmail.
4. Subscribe lane imported into newsroom.crm; first weekly issue to the people who said yes.
5. Measure by replies and yeses, not opens.

## Examples in this folder

- issue-010-example.md: a batch issue for 7 to 10 December.
- personal-issue-example.md: a personal issue for Sam, the security lead persona (a persona, not a real person).

## Open questions for Dinis

- Batch issue or Friday weekly as the default rhythm?
- Which Gmail account sends: yours, or a newsroom address?
- May the gateway send an approved batch, or do you press send on each?
- Who is the newsletter's author line: the newsletter agent (as in issues 1 to 9) or you?
