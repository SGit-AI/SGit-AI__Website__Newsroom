# Memo 14: the economics of a zero-day (follow-up to memo 11)

Voice message from Dinis, 10 December 2026, transcribed (lightly cleaned). The vulnerability-economics article flagged in memo 11.

- Why don't we see more zero-days, and why don't we see the reality? Right now zero-day research is not cost effective, apart from a couple of places. It is all about cost and return on investment.
- Every attacker has a business model and an objective: nation state, script kiddies, commercial entities, activists.
- The properties a zero-day must have:
  1. Reachable: within your target. No point having a zero-day in software you can't access. Will finding it help you get what you want?
  2. It has to exist.
  3. You have to be the first to find it.
  4. Exploitable reliably: you can get it to work.
  5. Silent: it doesn't leave a lot of noise; it can stay undetected.
  6. Value over time. Rarely is one hit enough regardless of detection: you test, practise, dry-run.
- A zero-day is not an invisibility cloak. It gets you to a place; it is usually not the full chain. You chain, connect the dots; it's a stepping stone. Like a bank: this gets you into the centre, this into the vault, but you still have to get the money out and stay undetected while there.
- How many times can you use it until detected? How many after detection? Until patched? And after a patch, while it hasn't propagated across the board?
- Software exploits' economics differ: every time you send an exploit you send the instructions for the payload and often the blueprint of the exploit. Once seen, it is comparatively trivial to work out. That changed the economics completely.
- So invest in and promote researchers: researchers and bug bounties are one of the few places where the model is positive. They only have to discover it and get paid in money, kudos, credibility, attention, status, jobs. Make their life as easy as possible, not as hard.
- Proprietary and closed software has to go, from a security point of view: no security by obscurity in mission-critical systems.
