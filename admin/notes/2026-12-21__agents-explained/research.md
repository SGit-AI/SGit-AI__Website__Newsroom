# Research notes: context windows, sessions and agents

Checked 21 December 2026. British English. Every quote below was read on the primary page on that date unless marked [unverified]. Quotes are kept under 30 words.

## 1. Context window sizes

**Claude (API models).** The claim "Claude's standard window is 200K" is now OUT OF DATE. All current Claude models (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) list a 1M token context window. 200K applies only to older models (Opus 4.5, Haiku 4.5, Sonnet 4.5 and earlier).
- URL: https://platform.claude.com/docs/en/about-claude/models/overview (live page, no date shown)
- Quote: "1M tokens is roughly 555k words or 2.5M Unicode characters on the current tokenizer"
- Quote: "200k tokens is roughly 150k words."

**Claude (consumer app, paid plans).** Window depends on model and plan.
- URL: https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans ("Updated this week")
- In chat on Pro, Max, Ultra, Team, Enterprise: 1M tokens for the newest models (Fable 5.2, 5.1, Opus 5.5, Opus 5, Sonnet 5.5, Sonnet 5, Haiku 5.5); 500K for some older models; otherwise 200K.
- Quote: "Outside of these models, Claude's context window size is 200K" ... "(about 500 pages of text or more)"
- Note: a portion of the window is reserved for Claude's reply (see section 5).

**ChatGPT (consumer app).** Figures from OpenAI's own pricing page, "Compare features across plans" table.
- URL: https://chatgpt.com/pricing (live page, no date shown)
- Instant model total context window: Free 27K, Go 54K, Plus 54K, Pro 128K.
- Reasoning model total context window: Free "Varies", Go 256K, Plus 256K, Pro 400K.
- Business and Enterprise figures were not visible in the fetched page [unverified].
- Footnote: space available for your own input is smaller than the total window.
- Older figures widely repeated online (Free 8K, Plus 32K, Pro 128K) are superseded.

**Words per token (rule of thumb).**
- OpenAI: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them
  - Quote: "1 token is approximately three-quarters of a word." and "100 tokens are approximately 75 words." (English only; other languages differ.)
- Anthropic: 200K tokens is about 150K words; 1M tokens about 555K words on the current tokenizer (overview page above).
- Pages: Anthropic help centre says 200K is "about 500 pages of text or more". A 1M window is therefore roughly 1,800 to 2,500 pages by extrapolation [unverified: Anthropic gives no page figure for 1M].

## 2. Anthropic, "Effective context engineering for AI agents"
- URL: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
- Date: 29 September 2025. CONFIRMED.
- Quote: "Context, therefore, must be treated as a finite resource with diminishing marginal returns."
- Quote: "LLMs have an "attention budget" that they draw on when parsing large volumes of context."
- Context rot: as tokens increase, "the model's ability to accurately recall information from that context decreases."
- Useful extras: compaction is "the practice of taking a conversation nearing the context window limit" and summarising it to start a fresh window. Also: "specialized sub-agents can handle focused tasks with clean context windows", each returning "a condensed, distilled summary of its work (often 1,000-2,000 tokens)".

## 3. Chroma, "Context Rot"
- URL: https://www.trychroma.com/research/context-rot (old URL research.trychroma.com redirects here)
- Date: 14 July 2025. Authors: Kelly Hong, Anton Troynikov, Jeff Huber. 18 LLMs tested. CONFIRMED.
- Quote: "We observe that model performance varies significantly as input length changes, even on simple tasks."
- Quote: "Across all experiments, model performance consistently degrades with increasing input length."

## 4. "Lost in the Middle" (Liu et al.)
- URL: https://arxiv.org/abs/2307.03172
- Authors: Nelson F. Liu, Kevin Lin, John Hewitt, Ashwin Paranjape, Michele Bevilacqua, Fabio Petroni, Percy Liang. arXiv v1 6 July 2023, v3 20 November 2023; accepted to TACL. Published in TACL 2024 (vol. 12) [unverified: year/volume not checked on the TACL page; arXiv only says accepted].
- Quote: "performance is often highest when relevant information occurs at the beginning or end of the input context"
- Quote: "significantly degrades when models must access relevant information in the middle of long contexts, even for explicitly long-context models."

## 5. What happens when a chat gets long; memory and projects

**Claude.ai: automatic summarising (compaction).** CONFIRMED, with a condition: paid plans with code execution enabled.
- URL: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work ("Updated this week")
- Quote: "Claude summarizes earlier messages to continue the conversation seamlessly."
- Quote: "Your full chat history is preserved so Claude can reference it even after summarization."
- Also: "A portion of the context window is always reserved for Claude's response". Long chats that trigger this use more of your usage allowance; the page advises starting a new conversation if nearing your limit. Claude may show it is "organizing its thoughts" while this happens.

**ChatGPT: "Context window full".**
- URL: https://help.openai.com/en/articles/20001639-why-does-chatgpt-say-context-window-full-or-chat-memory-full ("Updated: 4 days ago")
- On the Free plan the notice means "there's no room for more messages in that chat." Advice: "You can start a new chat for free", use a summary if offered, copy key passages, or branch from an earlier reply.
- Whether ChatGPT silently drops early messages: NOT STATED on the page [unverified]. The article warns to check for missing details when continuing from a summary.

**One line each on cross-chat features:**
- ChatGPT Memory (https://help.openai.com/en/articles/8590148-memory-faq): "ChatGPT can remember relevant preferences and details from your chats and other available sources."
- ChatGPT Projects (https://help.openai.com/en/articles/10169521-projects-in-chatgpt): "Projects keep related chats, files, and instructions together so ChatGPT can use the same context."
- Claude Projects (https://support.claude.com/en/articles/9517075-what-are-projects): "Projects allow you to create self-contained workspaces with their own chat histories and knowledge bases."
- Claude memory (https://support.claude.com/en/articles/11817273-use-claudes-chat-search-and-memory-to-build-on-previous-context): Claude "saves memory as a set of individual topics as you chat"; "Each project has its own memory." On by default for Free, Pro, Max and Ultra; Team and Enterprise depend on the owner.

Key point for the article: these features carry a small, selected set of facts between chats. They do not paste whole past conversations back into the window.

## 6. Claude Code subagents
- URL: https://code.claude.com/docs/en/sub-agents (live docs, no date)
- CONFIRMED. Quote: "Each subagent runs in its own context window with a custom system prompt, specific tool access, and your permission rules."
- Quote: "the subagent does that work in its own context and returns only the summary."
- Quote: "Preserve context by keeping exploration and implementation out of your main conversation"

## 7. Anthropic, "How we built our multi-agent research system"
- URL: https://www.anthropic.com/engineering/multi-agent-research-system
- Date: 13 June 2025. All three figures CONFIRMED.
- Multi-agent (Opus 4 lead, Sonnet 4 subagents) beat single-agent Claude Opus 4 "by 90.2% on our internal research eval."
- Quote: "agents typically use about 4× more tokens than chat interactions,"
- Quote: "multi-agent systems use about 15× more tokens than chats."
- Subagents work "in parallel with their own context windows."
- Caveat worth printing: the gain costs far more tokens, so it pays only for valuable, parallelisable tasks.

## 8. Simple, deterministic workflows first
- URL: https://www.anthropic.com/engineering/building-effective-agents
- Date: 19 December 2024. CONFIRMED.
- Quote: "Workflows are systems where LLMs and tools are orchestrated through predefined code paths."
- Quote: "Agents, on the other hand, are systems where LLMs dynamically direct their own processes and tool usage"
- Advice: "finding the simplest solution possible" before adding complexity.
- Quote: "workflows offer predictability and consistency for well-defined tasks"
- Note: the article argues for predefined code paths over free-running agents for well-defined tasks; it does not literally say "replace the LLM with plain code". The step from "workflow" to "no LLM at all for mature steps" is the author's own inference and should be framed as such.

## Corrections to the brief
1. "Claude's standard window is 200K" is out of date: current Claude models are 1M tokens; 200K is for older models.
2. ChatGPT windows per plan are on the pricing page, not the help centre, and are larger than the figures commonly quoted online.
3. Claude.ai summarising applies to paid plans with code execution enabled, not to every user.

## Sources
1. Anthropic, Models overview: https://platform.claude.com/docs/en/about-claude/models/overview (accessed 21 Dec 2026)
2. Anthropic Help, context window on paid plans: https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans (accessed 21 Dec 2026)
3. Anthropic Help, usage and length limits: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work (accessed 21 Dec 2026)
4. Anthropic Help, Projects: https://support.claude.com/en/articles/9517075-what-are-projects
5. Anthropic Help, chat search and memory: https://support.claude.com/en/articles/11817273-use-claudes-chat-search-and-memory-to-build-on-previous-context
6. OpenAI, ChatGPT pricing: https://chatgpt.com/pricing (accessed 21 Dec 2026)
7. OpenAI Help, tokens: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them
8. OpenAI Help, context window full: https://help.openai.com/en/articles/20001639-why-does-chatgpt-say-context-window-full-or-chat-memory-full
9. OpenAI Help, Memory FAQ: https://help.openai.com/en/articles/8590148-memory-faq
10. OpenAI Help, Projects: https://help.openai.com/en/articles/10169521-projects-in-chatgpt
11. Anthropic Engineering, Effective context engineering for AI agents (29 Sep 2025): https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
12. Chroma, Context Rot (14 Jul 2025): https://www.trychroma.com/research/context-rot
13. Liu et al., Lost in the Middle (arXiv 2307.03172): https://arxiv.org/abs/2307.03172
14. Claude Code docs, Subagents: https://code.claude.com/docs/en/sub-agents
15. Anthropic Engineering, How we built our multi-agent research system (13 Jun 2025): https://www.anthropic.com/engineering/multi-agent-research-system
16. Anthropic Engineering, Building effective agents (19 Dec 2024): https://www.anthropic.com/engineering/building-effective-agents
