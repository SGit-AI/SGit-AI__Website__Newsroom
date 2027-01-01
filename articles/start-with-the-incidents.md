# Start with the incidents: my answer to Mike Miller, who asked what a new CISO does first at a company of 400 people with very little security in place, sgit.ai

> Mike Miller asked on LinkedIn where a new CISO should start, at a company of 400 people with very little in place, and offered five answers and a blank. I filled in the blank. I would set up an incident response team, with people from across the departments, a virtual team of freelancers and several focused teams of agents, and use the incidents and events that are already happening to focus, learn, fix gaps and drive change. MFA, endpoints, backups, admin rights and policies all get done, and each one arrives with a reason that the company has just lived through. This article explains why, who is on the team, what agents do in it, how one small incident becomes a list of fixes, and what the first 30 days could look like.

*Source: <https://newsroom.sgit.ai/articles/start-with-the-incidents.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Start with the incidents: my answer to Mike Miller, who asked what a new CISO does first at a company of 400 people with very little security in place

# Start with the incidents: my answer to Mike Miller, who asked what a new CISO does first at a company of 400 people with very little security in place

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-23 · [article v1.1.0, 2 versions](versions/start-with-the-incidents.md) · [newsroom v0.14.396](https://newsroom.sgit.ai/admin/versions.html) · cisoincident-responseincidentscybersecurityp3-as-p1agentic-teamsleadershipfirst-90-daysarticle

***Abstract:** Mike Miller asked on LinkedIn where a new CISO should start, at a company of 400 people with very little in place, and offered five answers and a blank. I filled in the blank. I would set up an incident response team, with people from across the departments, a virtual team of freelancers and several focused teams of agents, and use the incidents and events that are already happening to focus, learn, fix gaps and drive change. MFA, endpoints, backups, admin rights and policies all get done, and each one arrives with a reason that the company has just lived through. This article explains why, who is on the team, what agents do in it, how one small incident becomes a list of fixes, and what the first 30 days could look like.*

## In short

- **The question.** You are the new CISO at a company of 400 people, with very little in place. What do you do first?
- **My answer.** Set up an incident response team, and use the incidents that are already happening to decide what comes next.
- **The team** has people from across the departments, a virtual team of freelancers, and several teams of agents with one job each.
- **An incident answers the hard questions.** What to fix, in what order, who needs to be in the room, and why now.
- **MFA, EDR, backups, admin rights and policies still get done.** Each one comes with a story that everybody remembers.
- **Small incidents get the full process.** The causes are the same as in a big one, and it is how the team learns.
- **The exception.** If you walk in and find a door wide open, close it that day. That is your first incident.
People from every department, agents beside them, and small mishaps that turn into a map.

## The question

Mike Miller, who works as a virtual CISO, asked this on LinkedIn on 22 December. You have just stepped in as CISO at a company of 400 people, with next to nothing in place for cybersecurity. What is the first thing you do?

1. Enforce MFA everywhere
2. Put EDR on all endpoints
3. Test backups
4. Clean up Active Directory and admin rights
5. Look at Policies
6. Other (fill in the blank)

It is a good question, and it had more than 400 comments when I looked. I went for number six:

"Setup an incident response team (staffed by Cross department talent, a virtual freelance team and (these days), multiple focused agentic teams) and use existing incidents & events to focus, learn, fix gaps and drive change"

A LinkedIn comment is short, so here is the longer version.

## Why not one of the five

I would do all five. They are good work, and I have pushed for each of them.

The question is what comes first, and all five have the same problem on day one: they are my list. I have just arrived. I do not know yet how this company makes money, what breaks every week, or who gets things done. And each item asks other teams for time, for budget, or to change how they work, on the word of somebody they met on Monday.

An incident changes that conversation. It is theirs, it is real, and it has just happened. It is hard to ask for a business case to fix what went wrong yesterday.

Five everyday incidents, and the item on the list that each of them leads to.

- **Somebody's mailbox was used to send fake invoices.** That is the case for MFA, and finance will help you make it.
- **A laptop is behaving strangely, and nobody can say what ran on it.** That is the case for EDR.
- **A shared folder was deleted, and getting it back took three days.** That is the backup test, and you have just failed it cheaply.
- **A person who left in the spring still had access.** That is the start of the clean-up of accounts and admin rights.
- **Nobody knew who could decide to take the website down.** That is the first policy, and it fits on one page.

The examples are invented, and I would be surprised if a company of 400 people did not have a version of three of them in its help desk queue today.

## They are already happening

"We do not have incidents" usually means that nobody is writing them down.

In the UK government's [Cyber Security Breaches Survey 2025/2026](https://www.gov.uk/government/statistics/cyber-security-breaches-survey-20252026/cyber-security-breaches-survey-20252026), a company of 400 people counts as a large business, which is 250 employees or more. Of those:

- **69%** had identified a breach or an attack in the last 12 months.
- **76%** had a formal incident response plan. So about one in four did not.

So on the first day I would not wait for something to happen. I would go and ask for what already did:

- The help desk tickets of the last three months.
- Lost laptops and phones.
- Phishing emails that people reported, and the ones that somebody clicked.
- Outages, and what brought the service back.
- Payments that went to the wrong place, or nearly did.
- The things that people tell you over coffee, starting with "we once had...".

Many of these are not security incidents, and that is fine. I call them events. They show how the company behaves when something goes wrong, and that is what I need to learn.

## The team

At 400 people you do not have a security department. You may be the security department. So the team is built from what is there.

The response team: people from the departments, freelancers, and agents with one job each.

- **1. People from across the company.** IT and engineering, and also finance, legal, HR, customer support, operations and communications. One or two from each, with the agreement of their managers. They know how the work is really done. They keep their jobs, and they come when there is an incident.
- **2. A virtual team of freelancers.** Forensics, cloud, identity, legal advice on breaches, crisis communications. You need each of them for a few days a year, so agree the contracts, the rates and the access now. The middle of an incident is a bad moment to negotiate.
- **3. Several focused agentic teams.** This is the part that is new. A few years ago the first two groups were all I could have.

The people from the departments give something back that no tool can. After two or three incidents, there is somebody in finance who knows what a phishing attack looks like from the inside, and who tells the rest of finance. That is your security awareness programme.

## What the agents do

I would not start with one agent that does everything. I would have several small teams, each with one job and with access to what that job needs:

- **The timeline.** Reads the chat, the tickets and the logs, and keeps the order of events, with a link to the evidence for each line.
- **The search.** "Where else does this happen?" Every mailbox with the same rule, every key of the same age, every server with the same setting.
- **The history.** "How many times has this happened before?" If nobody can answer, that is a finding too.
- **The map.** Draws what is connected to what, as the team learns it. After ten incidents you have a map of the company that nobody had to be paid to draw.
- **The scribe.** Writes the updates: one for the team, one for the executives, one for customers if it is needed. A person reads and sends them.
- **The follow-up.** Turns what was found into tasks with an owner and a date, and asks about them two weeks later.

People decide, and agents prepare. The agents read a lot and change very little. And each has [a behaviour policy](https://abp.sgit.ai/what-is-an-abp/index.html), because an agent with access to every log and mailbox is a risk of its own, and I would not like to be the CISO whose response team was the next incident.

## Run the small ones as if they were big

I have run incidents this way for years, and I call it [P3s as P1s](see-the-storm-coming.md). A P1 is the incident that wakes everybody up. A P3 is the small one that somebody fixes and forgets. I take the small one and give it the full process: a lead, a channel, a timeline, updates, and a review at the end.

- **The causes are the same.** The mailbox that sent three fake invoices could have sent three hundred. The difference is luck.
- **The team practises.** Who leads, who writes, who calls the lawyer. You want people to have done it five times before the night when it matters.
- **It gets things done.** In my experience as a CISO, a week of work on an incident achieves about what five weeks of normal work do. I [wrote about that in February](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/Incident%20handling%20part%203%20-v0.2.16__briefs__incident-payoff-best-time-to-fix-things/v0.2.16__briefs__incident-payoff-best-time-to-fix-things.md). It is what I saw, and not a study.
From an event to a fix, and back to the next event with a team that knows more.

For each one, I ask the same questions:

1. What happened, and what could have happened?
2. How did we find out, and how long did it take?
3. How many times has it happened before?
4. What would have stopped it, or shown it earlier?
5. Who can fix that, and what do they need?

The answers to four and five are your security plan. You did not write it in a room on your own. It came from the company, in the order in which the company was hurt.

NIST has moved in this direction too. Its [incident response guide](https://csrc.nist.gov/pubs/sp/800/61/r3/final), rewritten in April 2025, says that incident response "should be integrated across organizational operations", and that lessons "should often be shared as soon as they are identified, not delayed until after recovery concludes".

## The first 30 days

A plan I would be happy to change in the first week:

- **Days 1 to 3.** Ask for the events of the last three months. Ask every head of department for one or two names. Open one channel where anybody can say "this looks strange", and thank everybody who does.
- **Days 4 to 7.** Pick one small, recent event and run it as a P1, with everybody watching how it works. Start the timeline and the scribe agents on it.
- **Week 2.** Publish the review inside the company, with no blame in it. Fix the first two or three things. Sign the first freelancers.
- **Week 3.** Run two more. Add the search and history agents. By now the same causes start to come back, and those are your priorities.
- **Week 4.** Take it to the executives: this is what happened, this is what could have happened, this is what we fixed, and this is what I need. Every item points to an incident that they remember.

At the end of the month you have a team, a list with reasons, and people who have worked with you. MFA has probably started, and it was finance that asked for it.

## What I assumed

My comment had a second part:

"I'm assuming that the new CISO has already spoken with the c-level execs and several board members (as part of the recruitment process) and has a good understanding of the corporate strategy, constraints, resources and direction of travel"

If that did not happen, do it first. Without it you cannot tell which incident matters. Three hours without email can be a nuisance in one company, and a day without sales in another. It is also when you find out what you were hired for: to change things, or to pass an audit.

## When I would do something else

- **A door is wide open.** The admin account of the email system has no MFA, or a database is open to the internet. Close it today, and run it as the first incident. How long was it open, and who came in?
- **You arrive in the middle of a real one.** Then you have your team, and it needs you now.
- **There is a date that you cannot move.** A regulator, a contract, an insurer's questionnaire. Do what the date asks for, and use the incidents to do it well.
- **There really are no events.** Then simulate one: put the people around a table and tell them that the website is down and somebody is asking for money. In two hours you will have your list.

## Limits

- **This is my way of working,** from my years as a CISO. Many people answered Mike with one of the five, and for good reasons.
- **It needs calm.** If every event becomes an alarm, people stop reporting. The full process for a small incident has to be a normal day, with thanks at the end.
- **No blame, or it stops working.** The first person who is punished for reporting will also be the last one to report.
- **The five incidents are invented examples,** and so is the plan of 30 days.
- **The survey is about the UK,** and "large" goes from 250 employees to many thousands.
- **The post and the comments** were read in a screenshot from my phone, on 23 December.

## Sources

- Mike Miller's post on LinkedIn, 22 December 2026, and my comment under it.
- UK government, [Cyber Security Breaches Survey 2025/2026](https://www.gov.uk/government/statistics/cyber-security-breaches-survey-20252026/cyber-security-breaches-survey-20252026), 30 April 2026.
- NIST, [SP 800-61 revision 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final), April 2025.
- My incident handling series, February 2026: [why near misses matter](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/Incident%20handling%20part%201%20-%20v0.2.16__briefs__incident-philosophy-p3-as-p1/v0.2.16__briefs__incident-philosophy-p3-as-p1.md) and [what incidents get done](https://github.com/DinisCruz/NotebookLM__Infographics-and-slides/blob/main/by-date/2026/Feb/12/Incident%20handling%20part%203%20-v0.2.16__briefs__incident-payoff-best-time-to-fix-things/v0.2.16__briefs__incident-payoff-best-time-to-fix-things.md).
- Before this one: [See the storm coming](see-the-storm-coming.md) and [If I were a CISO today](if-i-were-a-ciso-today.md).
- The first illustration was made with an image model.

## Threads

Startups & strategyNews & evidence[This article as a graph →](graphs.md#start-with-the-incidents)

### Builds on

- [See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning](see-the-storm-coming.md) Potential impact should be a forecast, like a weather warning, and the real major incident is the one that hits you without warning.
- [If I were a CISO today: security is the function at the intersection, the first responder with access to everyone, and now it has the energy and the budget to remap how the business works](if-i-were-a-ciso-today.md) First responder, access to everyone, aligned with the business, and the weather has changed: why a CISO should lead the remapping of how a business works.

### Continued by

- [See the storm coming: potential impact should be a forecast, and the major incident is the one that hits you without warning](see-the-storm-coming.md) Potential impact should be a forecast, like a weather warning, and the real major incident is the one that hits you without warning.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 743 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=743)

**Posting this article on LinkedIn?** The cover is [start-with-the-incidents.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/start-with-the-incidents.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (115 of 150 characters): Start with the incidents: my answer to Mike Miller, who asked what a new CISO does first at a company of 400 people

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/start-with-the-incidents.html)*
