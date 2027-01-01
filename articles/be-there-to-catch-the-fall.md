# Be there to catch the fall: Suno blinks, ACE Music plays Mozart, sgit.ai

> "Two Mozart melodies, public domain for over two centuries, were blocked on Suno as copyrighted recordings. ACE Music took the score and made the songs. Suno has reasons to be careful; that care leaves room for whoever is ready."

*Source: <https://newsroom.sgit.ai/articles/be-there-to-catch-the-fall.html> · sgit.ai v0.7.87 · this file is generated from the same content as the page, so the two cannot drift. Every page on this site has a `.md` twin; internal links below point at them.*

---

[Home](../index.md) / [Articles](index.md) / Be there to catch the fall: Suno blinks, ACE Music plays Mozart

# Be there to catch the fall: Suno blinks, ACE Music plays Mozart

By [Dinis Cruz](https://sgit.ai/about/index.md) · 2026-12-17 · [article v1.1.0, 2 versions](versions/be-there-to-catch-the-fall.md) · [newsroom v0.14.357](https://newsroom.sgit.ai/admin/versions.html) · [musiccopyrightaisunoace-musicstartupsstrategy]

***Abstract:** "Two Mozart melodies, public domain for over two centuries, were blocked on Suno as copyrighted recordings. ACE Music took the score and made the songs. Suno has reasons to be careful; that care leaves room for whoever is ready."*

## In short

I tried to make two songs from Mozart melodies, mixed with Portuguese guitar. Suno blocked every upload: the audio matched copyrighted recordings, and in one case Brazilian songs. Mozart died in 1791, so the composition is free, but recordings, editions and newer songs built on it are not, and a system that matches audio sees those layers. I asked Perplexity why, and it pointed me to ACE Music. ACE took the score, which Claude wrote in a format ACE reads, and made both songs, the second with variations I liked.

The point is not that Suno is wrong. It has been sued, has settled, has raised over $650 million, and is being sued again; caution is a fair response. (Who gets paid when music meets AI is a story I told in [it was not AI that took the musicians' money](it-was-not-ai-that-took-the-musicians-money.md).) The point is that companies that grow up slow down, and the ones that keep executing are there to catch the fall.

Two Mozart melodies, five attempts: blocked twice on Suno, then made on ACE Music from the score.

## Companies grow up

Every company that succeeds picks up lawyers, investors, partners and lawsuits. Each one is a reason to say no a little more often. That is not a failure of the people inside; it is what responsibility looks like once there is a lot to lose. It also means the leaders slow down, and some of them make mistakes on the way. For anyone building, that is the opening: there is always time to catch up, as long as you keep shipping and are ready when the gap appears.

## What I was making

I have been using Suno to research Portuguese regional music styles and write songs that tell their stories ([a library of songs, voices and accents](a-library-of-songs-voices-and-accents.md)). A legal counsel agent sits in that workflow. Its job is to make sure what we do is legal: respect the licences and terms of every service, and never look for ways around the law. So the experiment had to be clean from the start, and Mozart is as clean as source material gets.

The idea was a mashup: public-domain classical melodies played with Portuguese guitar. Two pieces:

- The Rondo alla Turca, the third movement of the Piano Sonata K. 331, written around 1783 and published in 1784.
- "Der Hölle Rache", the Queen of the Night's aria from The Magic Flute, Act 2, No. 14, first performed on 30 September 1791. It is the aria heard in the film Amadeus.

## Blocked twice on Suno

Scores were harder to find than I expected. Claude found MIDI recordings of the melodies and made an MP3 from one. Suno blocked the upload as a match to a copyrighted recording. Claude then transcribed a score and rendered that; Suno blocked it too, and the matches included Brazilian melodies. Claude's analysis of the messages was that the uploads were hitting copyright on recordings, not on the melody itself.

Suno says this plainly in its own help centre, in a note about public-domain holiday songs: "Audio uploads are not included in this experience and may still be blocked. While the original lyrics and melody may be in the public domain, recordings of these songs may still be copyrighted." Suno has matched uploads with Audible Magic since October 2024.

The layers explain why. In the UK, a musical work is protected until 70 years after the author's death, a sound recording for 70 years from its release, and the typographical arrangement of a published edition for 25 years. A new version does not bring the old work back into copyright, but the US Copyright Office notes that copyright in a derivative work "covers only the additions, changes, or other new material appearing for the first time". Those additions are real, can be registered, and can be matched. A song that borrowed Mozart's melody a few decades ago can now flag Mozart.

Five layers of one Mozart piece: the melody is free; editions, arrangements and recordings may not be.

This is also why open licences matter. Work released under an open licence, such as the Creative Commons CC BY 4.0 licence this site uses, stays reusable, and the inspired versions cannot quietly take control of the source.

## There is merit in this

It felt like a fight, and it should not be a fight to sing Mozart. But there is merit in what Suno is doing. Since June 2024 it has been sued by the major labels; Warner settled in November 2025, and downloads moved behind a paid account. Suno raised $250 million in a Series C at a $2.45 billion valuation that month, and "over $400 million in Series D funding at a $5.4 billion post-money valuation" in June 2026. In September 2026 it launched v6 on licensed models, and Universal and Sony sued again days later. With that much at stake, a filter that blocks too much is cheaper than one that lets through too little.

Suno's lawsuits, deals and funding from 2024 to 2026, and ACE Music's arrival late in 2026.

## ACE Music takes the score

I asked Perplexity why the uploads were blocked and what else could do this. It pointed me to ACE Music, from the team behind ACE Studio. ACE generates songs from text, lyrics, MIDI or a hummed melody; you upload a melody and it builds a song that respects it. Its help page lists the sheet music formats it reads: ".musicxml, .xml, .mxl, .mid, and .midi". Claude converted the score into a file ACE accepted, and the Turkish March worked on the first try. Then the Magic Flute aria worked even better, with variations that merged the styles in ways I liked.

What I noticed:

- It was quick, and the features it has are the ones that matter for this.
- It is cheaper. ACE's Creator plan is $7.90 a month and Artist is $16.58; Suno's Premier is $30 a month and Platinum $120.
- It is competitive on quality. In November 2026 Decrypt reported ACE Music v1 at the top of the Artificial Analysis vocal leaderboard, with intervals overlapping Suno v6. In December the team released open weights for v1 Flash.
- It has a Discord, which I may join.

Kudos to them. This is competition doing its job.

## Ready when it opens

There is an old line that luck is what happens when preparation meets opportunity. It is often credited to Seneca, with no evidence he wrote it; the earliest version I found is from 1912, in The Youth's Companion: "'luck' is the point where preparation meets opportunity". ACE Music had built the score-to-song path before I needed it, so when Suno blinked, it was in the right place at the right time. Suno is blinking, and for good reasons. The lesson for anyone building is to keep executing, so that you are there when the fall comes.

## What this does not claim

- The record of the Suno attempts is in another of my sessions; the account here is from my memo, not a log I checked for this piece.
- I have not checked whether the songs ACE made would pass Suno's matching or any other content ID.
- ACE Music is new as a product but not as a team: ACE Studio has been around for years.
- Prices are list prices in US dollars as of 17 December 2026; tiers and limits change.
- None of this is legal advice. Copyright terms differ by country.

## Where this comes from

- My voice memo of 17 December 2026, and the songs made in ACE Music.
- Suno help centre, Holiday Remix FAQ; Suno blog on Audible Magic, 18 October 2024; Suno pricing page.
- Music Business Worldwide on the Warner settlement, 25 November 2025; reports of the Series C (November 2025) and Series D (June 2026); coverage of v6 and the September 2026 suit.
- ACE Music homepage, help page and pricing; Decrypt, 11 November 2026; GIGAZINE, 14 December 2026.
- UK Intellectual Property Office, copyright duration notice; US Copyright Office Circular 14, derivative works.
- Barry Popik's notes on the "preparation meets opportunity" quote, and The Youth's Companion, 1912.

## Threads

Startups & strategyNews & evidence[This article as a graph →](graphs.md#be-there-to-catch-the-fall)

### Builds on

- [It was not AI that took the musicians' money: drum machines replaced players in the 1980s, payola and three record labels decided who got paid, and why I think Suno can put more musicians on stage, not fewer](it-was-not-ai-that-took-the-musicians-money.md) Drum machines replaced players in the 1980s, and payola and three labels took the money. Suno touches commodity work; it can make musicians producers.
- [A library of songs, voices and accents: making music from public-domain songs and Portuguese traditions showed me what is being lost, so here is a project to record, license and teach each region's music and speech](a-library-of-songs-voices-and-accents.md) Making songs from Portuguese traditions showed me what is being lost. A project: record, license and teach each region's songs, voices and accents.

[All articles](index.md) · [All graphs](graphs.md)

Article No. 689 · [start a reading list with it](https://newsroom.sgit.ai/for/make.html#r=689)

**Posting this article on LinkedIn?** The cover is [be-there-to-catch-the-fall.jpg](https://github.com/SGit-AI/SGit-AI__Website__Newsroom/blob/dev/articles/banners/be-there-to-catch-the-fall.jpg) (1920×1080, title and key ideas on it). Upload it as the article cover, paste the title, then select and copy the body from this page.

**LinkedIn title** (110 of 150 characters): Be there to catch the fall: Suno blocked two Mozart melodies as recordings, ACE Music made them from the score

**Want the next issue by email.** One issue a week or so: what was published, what it adds up to, and what is worth your time. [Subscribe to the SGit Newsroom →](../subscribe/index.md)

[← All articles](index.md)


---

*[Site index for agents](../llms.txt) · [HTML version](https://newsroom.sgit.ai/articles/be-there-to-catch-the-fall.html)*
