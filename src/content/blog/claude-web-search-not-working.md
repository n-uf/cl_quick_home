---
title: "Claude web search not working? Greyed out or unavailable"
description: "Claude web search not working, greyed out or unavailable? The toggle, the admin setting and the models to check, plus Claude Code's search limit."
h1: "Claude web search not working: what to check in the app, Claude Code and cl_quick"
mainKeyword: "claude web search not working"
kind: how-to
draft: true
published: 2027-01-04
updated: 2027-01-04
author: n-uf
takeaways:
  - "Anthropic's help page puts web search behind a toggle in the plus menu of a chat, and on Team and Enterprise an Owner has to enable it first in Organization settings > Capabilities."
  - "With the new Claude experience there is no web search toggle at all: the help page says Claude searches the web when it helps."
  - "The help page names no plan or region restriction. The pricing page marks web search Yes on every plan, and the announcement's update line says it's available globally on all Claude plans."
  - "Claude Code's WebSearch isn't on Amazon Bedrock, and an interactive terminal session is limited to 200 searches, which refill at about 100 an hour on recent versions."
  - "In cl_quick, an independent Mac app, Links and search is on by default under Settings ▸ General ▸ Chat; turning it off leaves Claude running with no tools."
faq:
  - q: "Is Claude web search available on the Free plan?"
    a: "Yes, going by Anthropic's pages. Its pricing page marks web search Yes on Free, Pro, Max and Ultra, and on Team and Enterprise. The help page says web search and fetch count toward a free account's usage limits, which reset every five hours, and suggests switching search off when you don't need current information."
  - q: "Why is there no web search toggle in my Claude app?"
    a: "You may have the new Claude experience. Anthropic's help page says that with it there's no web search toggle, and Claude searches the web when it helps. On a Team or Enterprise plan, the other reason is that an Owner hasn't turned web search on for the workspace in Organization settings > Capabilities."
  - q: "How many web searches can Claude Code do in one session?"
    a: "Two hundred in an interactive terminal session, according to Claude Code's tools reference, and subagents count against the same limit. On version 2.1.290 or later it refills at about 100 calls an hour. Setting CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION raises the cap, and /clear resets the count. With -p the limit applies per turn."
  - q: "Does Claude Code's web search work on Amazon Bedrock?"
    a: "No. Claude Code's tools reference says Amazon Bedrock doesn't expose the server-side web search tool, and its feature availability page suggests WebFetch with a specific URL for web lookups there. WebSearch is listed on the Claude API, Claude Platform on AWS, Microsoft Foundry and Google Cloud, where Google-managed setups need Opus 4, Sonnet 4, Haiku 4.5 or later."
  - q: "What is the difference between Claude web search and Research?"
    a: "Web search is for straightforward factual questions that take one or two tool calls, Anthropic's help page says. Research is for broader gathering that takes five or more tool calls over one to three minutes and ends in a report built from many sources. If a quick search answer is too thin, Research is the feature the page points to."
sources:
  - title: "Claude Help Center: Enable and use web search"
    url: "https://support.claude.com/en/articles/10684626-enable-and-use-web-search"
    checked: 2026-11-30
    supports: "The list of models web search works with (Fable 5.2, Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.1, Opus 5, Sonnet 5, Fable 5, Opus 4.8, Opus 4.7, Sonnet 4.6, Opus 4.6, Haiku 4.5); Team and Enterprise: an Owner or Primary Owner enables it for the workspace in Organization settings > Capabilities, then members switch it on while starting a chat from the + button; the note that with the new Claude experience there is no web search toggle and Claude searches when it helps; the + menu, the checkmark, and switching it off; 'Search the web' or 'Use web search' in a prompt; web fetch when search is on; free accounts' five-hour limit and the tip to switch search off; the limitations list (availability may vary based on connectivity, website links occasionally may not function, usage of web search and web fetch counts toward your usage limits). Marked 'Updated over 3 weeks ago' when re-read on 2026-11-30; the whole page was read. It names no plan or region that lacks web search and never uses the words 'greyed out'."
  - title: "Claude: Web search now available globally on all plans (announcement)"
    url: "https://claude.com/blog/web-search"
    checked: 2026-11-30
    supports: "The post is dated March 20, 2025; its update line reads 'Web search is now available globally on all Claude plans. (May 27, 2025)'; the original text under it, which described a feature preview for paid users in the United States with a profile-settings toggle and Claude 3.7 Sonnet, is the older wording."
  - title: "Claude pricing page"
    url: "https://claude.com/pricing"
    checked: 2026-11-30
    supports: "Web search is marked Yes for Free, Pro, Max and Ultra, and for Team, Enterprise (self-serve) and Enterprise (sales-assisted)."
  - title: "Claude Help Center: When should I use web search, extended thinking, and research?"
    url: "https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research"
    checked: 2026-11-30
    supports: "Web search is best for straightforward factual queries answered with one or two tool calls; Research suits information gathering needing five or more tool calls over 1-3 minutes and a report from many sources; the three are separate features, each with its own help page."
  - title: "Claude Code docs: Tools reference (WebSearch and WebFetch tool behavior)"
    url: "https://code.claude.com/docs/en/tools-reference"
    checked: 2026-11-30
    supports: "WebSearch runs a query against Anthropic's web search backend and returns result titles and URLs without fetching the pages, and Claude follows up with WebFetch; retries with backoff when the API is overloaded, a call that still fails returns an error result; permission rules take no specifier, a bare WebSearch entry in allow or deny; the backend isn't configurable; available on the Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed) and Microsoft Foundry, on Google Cloud's Agent Platform with Opus 4, Sonnet 4, Haiku 4.5 and later, not exposed by Amazon Bedrock; an interactive terminal session has a limit of 200 WebSearch calls shared with subagents; while at the limit, searches appear as calls that did nothing; CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION raises the cap but it can't be turned off; refill at about 100 calls per hour on v2.1.290 or later; /clear resets the count; with -p and in the Agent SDK the limit applies per turn; if no page can be fetched, /status shows the Organization configuration and Organization policy lines; a WebFetch deny rule or CLAUDE_CODE_DISABLE_WEB_FETCH set to 1 turns WebFetch off."
  - title: "Claude Code docs: Feature availability"
    url: "https://code.claude.com/docs/en/feature-availability"
    checked: 2026-11-30
    supports: "The provider table: web search is available with a Claude subscription, the Anthropic Console, Claude Platform on AWS, Google Cloud (Anthropic managed) and Microsoft Foundry, not on Amazon Bedrock; Google Cloud (Google managed) for Opus 4, Sonnet 4, Haiku 4.5 and later models; on Amazon Bedrock, for web lookups, use the WebFetch tool with a specific URL."
  - title: "Claude Code docs: Permissions"
    url: "https://code.claude.com/docs/en/permissions"
    checked: 2026-11-30
    supports: "Web search (the WebSearch tool) needs approval, and a 'don't ask again' approval lasts permanently per repository."
  - title: "Claude Help Center: Usage limit best practices"
    url: "https://support.claude.com/en/articles/9797557-usage-limit-best-practices"
    checked: 2026-11-30
    supports: "Factors that affect usage limits include message length, file attachment size, conversation length, tool usage (for example Research and web search), model choice and effort level. Dated October 30, 2026."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.1/README.md"
    checked: 2026-11-30
    supports: "Links and search (Settings ▸ General ▸ Chat): on by default, its line 'Claude can open links and search the web. Pages count toward your usage.'; Claude Code gets its two web tools, WebFetch and WebSearch, and nothing else; off, Claude runs with no tools and a link is only text; a change applies from the next message, which starts a new chat with the line 'New chat; nothing from the last one was carried over.'; pages count toward the account's usage; a muted line says what Claude is doing while it reads or searches; Stop works while a page is read. Source copy: sources/README-v26.11.1.md, the README at the v26.11.1 tag."
related:
  - /use-cases/claude-read-links/
  - /blog/claude-file-upload-limits/
  - /use-cases/claude-code-floating-window/
  - /
---

Claude web search not working usually comes down to a switch, a setting or a limit, and Anthropic's pages name each of them. In the Claude app, web search is a toggle in the "+" menu of a chat. On Team and Enterprise plans, an Owner has to enable it for the workspace first. With the new Claude experience there is no toggle at all. In Claude Code, the WebSearch tool has a per-session limit and isn't available on Amazon Bedrock. Anthropic's pages don't use the words "greyed out", so what follows are the causes they do give, as read on 30 November 2026.

## Claude web search not working: what to check in the app

Go through these in order. Each comes from Anthropic's help page on web search.

| Check | What the page says |
|---|---|
| Is the toggle on in this chat? | Click "+" in the lower left corner of the chat window, find "Web search", and look for a checkmark. Clicking it again turns it off |
| Is there a toggle at all? | With the new Claude experience there's none: Claude searches the web when it helps |
| Team or Enterprise plan? | An Owner or Primary Owner must first enable web search for the whole workspace in Organization settings > Capabilities |
| Is the model on the list? | The page lists the models web search works with |
| Have you hit your usage limit? | Usage of web search and web fetch counts toward your usage limits |

The page describes the toggle as something you switch on while starting a chat, so check it in the chat you're in, not in an earlier one. On a work account the fix may not be yours to make: it's the Owner who turns it on in Organization settings.

To make sure Claude searches, the page says to include "Search the web" or "Use web search" in your prompt. You can also tell Claude in the prompt not to search. Its limitations list adds that search availability may vary with connectivity, and that a website link occasionally won't work.

## Is web search missing on my plan or in my country?

The help page names no plan or region restriction; it doesn't mention plans or regions at all. Anthropic's pricing page marks web search "Yes" for Free, Pro, Max and Ultra, and for Team and both Enterprise columns.

If you've read that web search is only for paid users in the United States, that's older text. Anthropic's announcement post, dated 20 March 2025, now opens with an update line: "Web search is now available globally on all Claude plans", dated 27 May 2025. The original text below it still describes the first preview, with a toggle in profile settings and Claude 3.7 Sonnet. Today's route is the toggle in the "+" menu.

## Which models can search the web?

The help page lists the models web search works with: Fable 5.2, Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.1, Opus 5, Sonnet 5, Fable 5, Opus 4.8, Opus 4.7, Sonnet 4.6, Opus 4.6 and Haiku 4.5. If the model in your picker isn't on that list, the page doesn't cover it, so switch to one that is. {{live:/blog/cheapest-claude-model/}}The [cheapest Claude model](/blog/cheapest-claude-model/) page lists the current ones by price.{{/live}}

## Web search or Research?

If a search answer feels thin, you may want the other feature. Anthropic's page on choosing between them says web search is best for straightforward factual questions that take one or two tool calls, such as recent news or details about a company. Research is for gathering that needs five or more tool calls over one to three minutes, and it produces a report from many sources. They're separate features, each with its own help page.

## When WebSearch isn't working in Claude Code

Claude Code has its own two web tools. **WebSearch** runs a query against Anthropic's web search backend and returns result titles and URLs. It doesn't open the result pages; Claude follows up with **WebFetch** to read one.

What to check, from Claude Code's docs:

- **How you signed in.** The feature availability table lists web search with a Claude subscription, the Anthropic Console, Claude Platform on AWS, Google Cloud and Microsoft Foundry. It isn't on Amazon Bedrock, which doesn't expose the server-side web search tool; there, the docs suggest WebFetch with a specific URL instead.
- **The 200-search limit.** An interactive terminal session is limited to 200 WebSearch calls, and subagents count against the same limit. At the limit, searches show up in the conversation as calls that did nothing, and Claude is told to carry on with what it has. On version 2.1.290 or later the limit refills at about 100 calls an hour. You can raise the cap with `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION`, wait for the refill, or run `/clear`. With `-p` and in the Agent SDK, the limit applies per turn.
- **A deny rule.** A bare `WebSearch` entry under `deny` in a settings file turns the tool off. It takes no specifier.
- **An overloaded API.** Claude Code retries with backoff, and a call that still fails returns an error result.
- **WebFetch is off.** If no page can be fetched, run `/status` and read the Organization configuration and Organization policy lines. A `WebFetch` deny rule or `CLAUDE_CODE_DISABLE_WEB_FETCH` set to 1 also turns it off.

Web search needs approval in Claude Code, so it may ask before it searches. That's a permission prompt, not an error. The tool can't be pointed at another search provider either: the docs say the backend isn't configurable.

## Links and search in cl_quick

cl_quick is a free macOS menu bar app by n-uf, independent and not affiliated with Anthropic. It opens a floating chat on a shortcut, answered by your own Claude Code, so its web search is Claude Code's WebSearch. The setting is **Settings ▸ General ▸ Chat ▸ Links and search**, on by default, and the line under it reads "Claude can open links and search the web. Pages count toward your usage."

With it on, Claude Code gets two tools, WebFetch and WebSearch, and nothing else. While it works, a muted line beside the dot says what it's doing ("Searching the web for “…”…") and goes when the text resumes. **Stop** works while a page is being read.

If a quick chat doesn't search, check three things:

1. **Is the switch on?** Off, Claude runs with no tools, and a link in a message is only text.
2. **Did you just change it?** A change applies from the next message, which starts a new chat, because the tools are fixed when `claude` starts. The window says "New chat; nothing from the last one was carried over."
3. **Can Claude Code itself search?** The search is Claude Code's own, so the Claude Code checks above apply here too.

Pages count toward the account's usage, like any answer. The chat itself is on the [Claude Code floating window](/use-cases/claude-code-floating-window/) page. What a fetched page costs and what happens to its text is on [can Claude read links](/use-cases/claude-read-links/).

## Which fix first

Start with the toggle and the model. On a work account, ask the Owner about Organization settings > Capabilities. In Claude Code, run `/status`, then check whether you've used up the 200 searches. In cl_quick, look at Links and search. [The install page](/install/) has cl_quick's steps, and the [FAQ](/faq/) answers what it sends. Anthropic's usage page lists web search and file attachment size among the things that use up a limit; the [Claude file upload limit](/blog/claude-file-upload-limits/) page has the file numbers.
