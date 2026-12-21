# Opus 5.6 and Sonnet 5.6, research notes, 21 December 2026

My message: "Hi can you write a debrief and what we could with it on Opus and Sonnet 5.6 , which are out…"

Read: the Anthropic announcement; the system card (text extracted; summary, 5.2, 6.1.2, 6.3, 6.5.1, 8.1, 8.14, 8.15); both what's-new pages and prompting guides; 3D Builds page and help page; Duet page; holiday promotion terms; joint cryptography statement; NIST statement; Filippo Valsorda; Symbolic Software; CryptoNext Security.
Refused: nsa.gov and cisa.gov (403), CNBC (403), VentureBeat (429), Bitsight (403). Not worked around.

Numbers used: Table 8.1.A for the benchmark chart; PhysicianBench Opus 5.5 = 57.8 + 11.0 = 68.8 (section 8.15.3). Injection, new coding attacks: 13.1% bare API (5.2.2.4), 1.9% simulated Claude Code without safeguards and below 0.1% with (5.2.2.1). Siren sandbox: 16% to 0.6% (6.5.1).

Our keys: sgit signing ECDSA P-256 and Ed25519, sealing RSA-4096, files AES-256-GCM (post-quantum-in-practice, sgit-ai 0.27.0 source); QRE1 X25519 (a-secret-is-a-qr-code); writer commits Ed25519 (admin/writer/tools/sign.cjs).

Figures: figures.cjs (blocks for the shared figure script). No trial of ours has been run.
