# price-the-class-not-the-month

Source: Dinis's voice memo of 18 Dec 2026 on Pilates studio pricing: fixed costs and variable attendance; a big studio chain went bust (researched: Common Bond liquidation, Ten administration; which one he meant is not stated); monthly subscriptions lock in and leave people overpaying or wanting more; earlier volume pricing; price sessions by busyness; last-minute cheaper; cumulative lifetime loyalty, not monthly; reward existing customers; friends inherit your pricing, referrals accumulate; dynamic engines now feasible. Simulation in scratchpad sp/sim.py, all numbers simulated and labelled. Research in pages9.

## Update, 20 December 2026

Dinis asked for the model to reflect that pay-per-class users have peaks and dips, that ClassPass shows Pilates demand growing with flexible, dynamic, on-demand booking, that a cancelled subscription is a break-up people rarely reverse, and his own experience as a Ten customer who left because he felt charged full price all the time.

- New section {#swings} with ClassPass 2026 data (via Athletech News), seasonality (Placer.ai, Health Club Management, PureGym), lapsed members (Hurley), pause and return data (Recurly, Zuora and Harris Poll), López 2020, Glofox.
- Simulation sim2.py adds seasonal factors per four-week month, 15% quiet months at 0.2x, +8 points cancel hazard on a plan after a month under half used, 3% a month of lapsed customers resuming, and 30% (left a plan) against 70% (paid per class) return to the same studio. With all off it reproduces sim.py.
- Year-3 contribution, mean of 8 seeds: swings only, plans £140k vs £166k to £236k; full update, plans £100k vs £194k to £248k; symmetric returns, plans £140k; no quiet cancels, plans £196k; returns without swings, plans £237k vs friends £260k.
- Charts sp-swings, sp-months; illustration sp-n-return (0.75 credits, logged).
- Two pre-existing -est words in results reworded.
