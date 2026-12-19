---
title: "Cheapest Claude model: which one to pick for quick questions"
description: "The cheapest Claude model on Anthropic's price list is Claude Haiku 5.5. The prices as read on 30 November 2026, and how to pick a model in each app."
h1: "Cheapest Claude model: what the price list says and how to switch to it"
mainKeyword: "cheapest claude model"
kind: what-is
draft: true
published: 2027-03-01
updated: 2027-03-01
author: n-uf
takeaways:
  - "On Anthropic's price list as read on 30 November 2026, the lowest-priced model is Claude Haiku 5.5: $0.10 per million input tokens and $0.50 per million output tokens on prompts up to 100,000 tokens."
  - "Those are API prices. On a subscription you pay no per-token price; the model you pick changes how fast you reach your limits, and Anthropic's pages give no per-model multiplier."
  - "On the Free plan, Anthropic's pricing page lists Sonnet and Haiku as included and Opus as not."
  - "You switch models in the Claude app from the model menu by the send button, in Claude Code with /model, and in cl_quick with the Model setting or fn→ and fn←."
  - "cl_quick, an independent Mac app, starts new chats on Haiku unless you change Settings ▸ General ▸ Chat ▸ Model; its chats still count against your account's limits."
faq:
  - q: "What is the cheapest Claude model on the API?"
    a: "Claude Haiku 5.5, on Anthropic's price list as read on 30 November 2026. It costs $0.10 per million input tokens and $0.50 per million output tokens for prompts up to 100,000 tokens, and $0.50 and $2.50 above that. Claude Haiku 4.5, the previous Haiku, is listed at $1 and $5, and Claude Sonnet 5.5 at $2 and $10."
  - q: "Is Haiku available on the Free plan?"
    a: "Yes. Anthropic's pricing page lists Haiku and Sonnet as included on Free, Pro, Max and Ultra, and Opus on Pro, Max and Ultra but not on Free. Fable isn't on Free either: the page shows usage credits on Pro and up to half your weekly limit on Max and Ultra. Free usage is limited every 5 hours and every week."
  - q: "Does a cheaper model use less of my Claude subscription?"
    a: "It can, but Anthropic publishes no multiplier per model. Its pages say model choice affects how fast you reach a limit, and its Claude Code guide says Opus uses meaningfully more of your quota, while Haiku is the cheapest option. Anthropic's Fable page says Fable models use your weekly limits faster than other Claude models."
  - q: "How do I see what a model costs inside Claude Code?"
    a: "Open the picker with /model. Claude Code's docs say prices appear in the picker when it talks to the Anthropic API, directly or through a gateway that proxies it, and each row shows the price of the model it selects. On third-party providers such as Amazon Bedrock the picker shows no price, because the provider sets what you pay."
  - q: "Does Haiku cost more for long prompts?"
    a: "Yes, Claude Haiku 5.5 does. Anthropic's pricing page says a request whose prompt is over 100,000 tokens pays higher prices, with cache reads and writes counted in the prompt: $0.50 input and $2.50 output per million tokens instead of $0.10 and $0.50. That's still below the listed Claude Sonnet 5.5 price of $2 and $10."
sources:
  - title: "Claude Platform Docs: Pricing"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    checked: 2026-11-30
    supports: "The model pricing table in USD per MTok, with the models named as on the page: Claude Fable 5.2 $8 input and $40 output; Claude Opus 5.5 $4 and $20; Claude Sonnet 5.5 $2 and $10; Claude Haiku 5.5 $0.10 and $0.50 for prompts up to 100,000 tokens and $0.50 and $2.50 over 100,000 tokens (priced by prompt length, cache reads and writes counted), cache hits $0.01 up to 100,000 tokens; Claude Haiku 4.5 $1 and $5 under additional models; the one-line descriptions of the four latest models; the Batch API 50 percent discount on input and output; the note that Claude 4.7 and later models use a newer tokenizer that produces approximately 30% more tokens for the same text, the exact increase depending on the content. Claude Haiku 5.5 is the lowest-priced model in the table, older and additional models included."
  - title: "Claude Platform Docs: Models overview"
    url: "https://platform.claude.com/docs/en/about-claude/models/overview"
    checked: 2026-11-30
    supports: "The latest models: Claude Fable 5.2, Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5, with the same one-line descriptions as the pricing table (Haiku 5.5: high-volume, latency-sensitive tasks such as classification, extraction and routing), comparative latency (Haiku fastest) and 'From $0.10 / input MTok' for Haiku 5.5."
  - title: "Claude pricing page"
    url: "https://claude.com/pricing"
    checked: 2026-11-30
    supports: "The Models and usage table for Free, Pro, Max and Ultra: Sonnet and Haiku Yes on all four, Opus No on Free and Yes on the others, Fable No on Free, usage credits on Pro and 50% of weekly limits on Max and Ultra; Free: limited usage every 5 hours and every week; 'How fast you reach a limit depends on the model you use, how long your chats are, and how large your files are'; Haiku 5.5 described as the 'Fastest, most cost-efficient model'."
  - title: "Claude Help Center: How do usage and length limits work?"
    url: "https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work"
    checked: 2026-11-30
    supports: "Usage is affected by which Claude model you're chatting with and the effort level; usage across claude.ai, Claude Code and Claude Desktop counts toward the same limit. Marked 'Updated over 3 weeks ago' when re-read on 2026-11-30."
  - title: "Claude Help Center: Usage limit best practices"
    url: "https://support.claude.com/en/articles/9797557-usage-limit-best-practices"
    checked: 2026-11-30
    supports: "Model choice and effort level are among the factors that affect usage limits. Dated October 30, 2026."
  - title: "Claude Help Center: Change the model, effort, and thinking settings"
    url: "https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings"
    checked: 2026-11-30
    supports: "The model menu next to the send button; click the model name to choose; 'More models'; change the model at any point in a conversation, effective from Claude's next response; on Enterprise an administrator may have turned a model off; higher effort uses more tokens so you reach limits faster, Low and Medium stretch usage further; thinking cannot be turned off in Claude with Claude Haiku 5.5 (among others), and to make Claude think less on such models you choose a lower effort level. Marked 'Updated over 3 weeks ago' when re-read on 2026-11-30."
  - title: "Claude Help Center: Claude Fable models on your plan"
    url: "https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan"
    checked: 2026-11-30
    supports: "On Max and Ultra plans and premium seats, Fable models draw from regular weekly limits and use them faster than other Claude models, up to 50% of weekly limits; on Pro and standard seats they run on usage credits; not on the Free plan."
  - title: "Claude Help Center: Models, usage, and limits in Claude Code"
    url: "https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code"
    checked: 2026-11-30
    supports: "Run /model to see and switch models; Sonnet for the large majority of coding work; Opus for harder problems, uses meaningfully more of your quota; Haiku is the fastest and cheapest option for quick lookups, simple edits and high-volume scripted runs; 'Opus costs several times more per turn than Sonnet, and Sonnet more than Haiku' (the page gives no reason or figure for 'several times'); /model opusplan uses Opus while planning and Sonnet for execution."
  - title: "Claude Code docs: Model configuration"
    url: "https://code.claude.com/docs/en/model-config"
    checked: 2026-11-30
    supports: "/model opens the picker; Enter switches and saves as your default, s switches for this session only, and typing /model <name> behaves like Enter; claude --model <alias|name> applies to the session you launch; the haiku alias resolves to Haiku 5.5 on the Anthropic API and to an earlier version on some other providers; prices show in the /model picker when talking to the Anthropic API, directly or through a gateway that proxies it, and not on third-party providers such as Amazon Bedrock."
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-11-30
    supports: "Double-tap Option opens a text box where you type a message and start a new chat; Claude Desktop must be running."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Under the field the model (Haiku by default) and thinking (off by default); click a bar to pick, fn↑ fn↓ (thinking) and fn→ fn← (model), which are Page Up, Page Down, End and Home on a Mac keyboard; a pick holds for that chat and a new chat goes back to the defaults; the model bars are the newest Haiku, Sonnet, Opus and Fable the account has, as Claude Code lists them; a warm tint marks Fable and thinking at Extra or Max; Settings ▸ General ▸ Chat ▸ Model and Thinking for a new chat (a family the account lacks isn't offered); chats count against the account's limits. Source copy: sources/README-v26.11.2.md, the README at the v26.11.2 tag."
related:
  - /use-cases/claude-code-floating-window/
  - /blog/claude-shortcut-mac/
  - /blog/claude-web-search-not-working/
  - /
---

The cheapest Claude model on Anthropic's price list is Claude Haiku 5.5. On 30 November 2026, when the list was read for this page, it cost $0.10 per million input tokens and $0.50 per million output tokens on prompts up to 100,000 tokens. That's the API price. On a Claude subscription you don't pay per token: the model you pick decides how fast you reach your limits. Below are the prices, what Anthropic's pages say about subscriptions and coding, and how to pick a model in the Claude app, in Claude Code and in cl_quick, an independent Mac app.

## Anthropic's price list, model by model

Every number here is from Anthropic's pricing page, and the descriptions are the ones it gives each model. Prices change, so check the page before you budget. MTok means a million tokens.

| Model | Input per MTok | Output per MTok | Anthropic's one-line description |
|---|---|---|---|
| Claude Haiku 5.5 | $0.10 (prompts up to 100,000 tokens), $0.50 above | $0.50, $2.50 above | For high-volume, latency-sensitive tasks such as classification, extraction, and routing |
| Claude Sonnet 5.5 | $2 | $10 | The best combination of speed and intelligence |
| Claude Opus 5.5 | $4 | $20 | For long-running agentic coding and knowledge work |
| Claude Fable 5.2 | $8 | $40 | For demanding reasoning and long-horizon agentic work |
| Claude Haiku 4.5 | $1 | $5 | Listed under additional models |

Prices as shown on Anthropic's pricing page on 30 November 2026.

Claude Haiku 5.5 is the lowest-priced model in the whole table, older ones included. Anthropic's consumer pricing page calls it the "Fastest, most cost-efficient model". Two details change the sum:

- **Haiku 5.5 is priced by prompt length.** A request whose prompt is over 100,000 tokens pays the higher prices, and cache reads and writes count toward that length. Even the higher rate is below Sonnet 5.5's.
- **Output costs more than input.** On every row above, output is five times the input price, so a long answer adds more to the bill than a long question.

The pricing page also says Claude 4.7 and later models use a newer tokenizer that produces about 30% more tokens for the same text, and that the exact increase depends on the content. Keep that in mind when you compare Haiku 4.5's price with the newer models'. The Batch API takes 50 percent off input and output, for work that can wait. Prompt caching cuts the input side: for Haiku 5.5, a cache hit is $0.01 per MTok on prompts up to 100,000 tokens.

## What does the cheapest model cost on a subscription?

No per-token price, but the model still matters. Anthropic's usage page says your usage depends on which Claude model you're chatting with and the effort level you've chosen. The pricing page puts it in one line: how fast you reach a limit depends on the model, how long your chats are and how large your files are. Usage on claude.ai, Claude Code and Claude Desktop counts toward the same limit.

What the pages don't give is a number per model, such as "Opus uses three times what Haiku does". Anthropic's Claude Code guide comes closest. It says Opus uses meaningfully more of your quota, that Haiku is the cheapest option, and that "Opus costs several times more per turn than Sonnet, and Sonnet more than Haiku". The price list gives per-token prices, and on it Opus 5.5 is twice Sonnet 5.5. The guide doesn't say how it arrives at "several times".

Plan access matters as well. The pricing page lists Sonnet and Haiku as included on Free, Pro, Max and Ultra, and Opus from Pro up. Fable models run on usage credits on Pro; on Max and Ultra they can use up to 50% of your weekly limits and, the Fable help page says, use them faster than other Claude models.

Effort counts too. Anthropic's help page says higher effort uses more tokens, so you reach your limits faster, and that Low and Medium stretch your usage further. Model and effort are two separate savings. On Claude Haiku 5.5, thinking can't be turned off in the Claude app, the same page says, so choose a lower effort level to make it think less.

## Cheapest Claude model for coding

Anthropic's Claude Code guide splits the work like this. Sonnet is the right choice for the large majority of coding. Opus is for harder problems, such as large cross-cutting refactors, and uses meaningfully more quota. Haiku is "the fastest and cheapest option", suited to quick lookups, simple edits and high-volume scripted runs. The guide also describes `/model opusplan`, which uses Opus while planning and Sonnet to carry out the plan.

So for coding, the cheapest pick is Haiku, and the guide's advice is to use it for small jobs and step up when a job needs more.

## How to pick a model

**In the Claude app.** The model menu sits next to the send button. Click the model name and choose; "More models" shows the rest. You can change the model at any point in a conversation, and the change applies from Claude's next response. On an Enterprise plan, an administrator may have turned a model off.

**In Claude Code.** Run `/model` to open the picker. In it, Enter switches and saves your choice as the default for new sessions, and `s` switches for this session only. Typing `/model haiku` works like Enter, so it saves Haiku as your default too. To start a single session on it, run `claude --model haiku`. The `haiku` alias resolves to Haiku 5.5 on the Anthropic API and to an earlier version on some other providers. Prices show in the picker when Claude Code talks to the Anthropic API.

**In cl_quick.** cl_quick is a free app, independent and not affiliated with Anthropic, and its chats count against your account's Claude plan limits. A new chat starts on Haiku unless you've changed the default. Under the field, the model sits in one group with thinking: click a bar to pick a model, or step through them with **fn→** and **fn←**, which on a Mac keyboard are End and Home. A pick holds for that chat, and a new chat goes back to the defaults. To change the default, use **Settings ▸ General ▸ Chat ▸ Model**.

![cl_quick settings with Haiku 5.5 picked as the model](/img/settings-general.webp "The Chat part of cl_quick's Settings ▸ General, drawn from sample data: Model with Haiku 5.5 picked beside Sonnet 5.5, Opus 5.5 and Fable 5.2, Thinking off, Links and search on, and the Instructions box.")

The bars are the newest Haiku, Sonnet, Opus and Fable your account has, as Claude Code lists them, and a family the account lacks isn't offered. A warm tint marks Fable, and thinking at Extra or Max. The chat window itself is on the [Claude Code floating window](/use-cases/claude-code-floating-window/) page.

## When a small model is enough

Anthropic's models page describes Haiku 5.5 for high-volume, latency-sensitive tasks like classification and extraction, and its Claude Code guide for quick lookups and simple edits. A lot of quick questions fit that: a command you forgot, a line to reword, a fact to check. Anthropic's web search page lists the models search works with; the [Claude web search not working](/blog/claude-web-search-not-working/) page gives.

If an answer isn't good enough, step up one model for that question rather than changing your default. In cl_quick that's one click on a bar, and the next chat starts on Haiku again.

If you'd rather ask from Claude Desktop, [Claude's Quick Entry](/blog/claude-shortcut-mac/) opens a text box on a double-tap of Option. [The install page](/install/) has cl_quick's steps, and the [FAQ](/faq/) answers what it sends. The home page shows the [Claude quick chat](/) on one screen.
