---
title: "Raycast Claude: how to use Claude from Raycast"
description: "Raycast Claude on a Mac: Raycast AI, your own Claude subscription or API key, a Quicklink that opens Claude Desktop, and Claude Code from a link."
h1: "Raycast Claude on a Mac: AI, your subscription, a Quicklink and Claude Code"
mainKeyword: "raycast claude"
kind: how-to
draft: true
published: 2026-12-28
updated: 2026-12-28
author: n-uf
takeaways:
  - "There are four ways to use Claude from Raycast: Raycast AI on its own credits, Raycast AI on your Claude subscription, Raycast AI on an Anthropic API key, or a Quicklink that opens Claude Desktop with your question typed in."
  - "Raycast's manual marks Bring Your Own Subscription and Bring Your Own Key as Pro Exclusive. With your subscription, usage counts against your Claude plan's limits, not Raycast AI credits."
  - "A Quicklink to claude://claude.ai/new?q= fills the prompt and doesn't send it. Anthropic's page says you review it first. Quicklinks are on Raycast's free plan."
  - "A link to claude://code/new can carry a folder, but Claude Desktop always asks you to confirm it."
  - "cl_quick, an independent Mac app, takes a question from a Quicklink to cl-quick://ask?text=…: the text lands in its field as a draft, and you press Return yourself. Its cl-quick://chat?folder=… link only opens the bar on that folder's profile."
faq:
  - q: "Do I need a paid Raycast plan to use Claude in Raycast?"
    a: "For Raycast AI, yes. Raycast's pricing page says AI is included in paid plans and isn't available on the Free plan. Connecting your own Claude subscription is marked Pro Exclusive and needs a paid Raycast plan plus an active Claude subscription. A Quicklink that opens Claude Desktop uses no Raycast AI, and Quicklinks are free."
  - q: "Does Raycast use my Claude usage limits?"
    a: "When you connect your subscription, yes. Raycast's page says usage counts toward that subscription, not your Raycast AI credits, and the limits are Claude's, typically a five-hour window and a weekly cap shared with your other use. When you reach one, the chat pauses. Raycast doesn't switch you to credits on its own."
  - q: "Can a Raycast Quicklink send my prompt to Claude for me?"
    a: "No. Anthropic's page says the q value in a claude:// link prefills the prompt field so you can review it before sending. Claude Desktop opens with your text in the box, and you press send yourself. The same page says a folder in a Claude Code link always needs your confirmation."
  - q: "Does Raycast see my Claude login?"
    a: "Raycast's page on connecting a subscription says it never sees or stores your Claude credentials, and your prompts go straight from your Mac to Anthropic, not through Raycast's servers. With an API key it's different: Raycast's key page says requests go through its servers to unify the model APIs."
  - q: "What link does a Raycast Quicklink need for cl_quick?"
    a: "Set the Quicklink's link to cl-quick://ask?text={argument name=\"query\"}. Run it by name, type your question, and cl_quick opens with the text in its field as a draft, after what's already there; you press Return to send. Raycast's page says Quicklinks percent-encode special characters by default, but test spaces and an ampersand once."
sources:
  - title: "Claude Help Center: Open Claude Desktop with a link"
    url: "https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link"
    checked: 2026-11-30
    supports: "Dated June 30, 2026. Claude Desktop (macOS, Windows, Linux) handles claude:// links much like a browser handles https://; if it isn't running the operating system launches it; claude://claude.ai/new with an optional q that prefills the prompt field so the user can review it before sending; claude://code/new with q (prompt is an alias) and folder (absolute path, only the first folder applied, the user must confirm it; any folder supplied through a link is treated as untrusted and always gets a confirmation dialog); all values must be URL-encoded; q is cut off at about 14,000 characters."
  - title: "Raycast: Pricing"
    url: "https://www.raycast.com/pricing"
    checked: 2026-11-30
    supports: "FAQ: Raycast AI is included in paid Pro plans; AI isn't available on the Free plan; advanced AI models aren't in every paid plan; AI credits measure AI usage and each model spends them at its own rate. Table: Quicklinks are a core feature on the Free plan; Raycast MCP is not included on Free. No price or plan name is quoted in this article: the pricing page and the AI page showed different figures on 2026-11-30."
  - title: "Raycast Manual: Raycast AI"
    url: "https://manual.raycast.com/ai"
    checked: 2026-11-30
    supports: "Marked Pro Exclusive. Quick AI (a one-off question from Root Search), AI Chat, AI Commands, AI Extensions; Bring Your Own Key (an Anthropic, Google, OpenAI or OpenRouter key) and Bring Your Own Subscription (a Claude or ChatGPT subscription). The page names no models."
  - title: "Raycast: Raycast AI"
    url: "https://www.raycast.com/core-features/ai"
    checked: 2026-11-30
    supports: "raycast.com/ai now redirects here. FAQ: Raycast AI gives access to models from OpenAI, Anthropic, Perplexity and more; you can connect an existing Claude or ChatGPT subscription, or your own keys from OpenAI, Anthropic and Google, without consuming AI credits. A Claude model appears among the page's agent examples."
  - title: "Raycast Manual: Bring Your Own Subscription"
    url: "https://manual.raycast.com/ai/bring-your-own-subscription"
    checked: 2026-11-30
    supports: "Pro Exclusive; needs a paid Raycast plan and an active Claude subscription (an account with only API access doesn't qualify); Settings → AI → Models & Providers, turn on Enable Local AI Subscriptions; install Claude Code, run claude and /login in Terminal; check the Claude Account row; models in your plan appear under Claude Subscription in the model picker; work in AI Chat, Quick AI, AI Commands and Automations; Raycast finds claude in your PATH, Homebrew and npm's global folder; usage counts toward the subscription, not Raycast AI credits; limits (typically a five-hour window and a weekly cap) are shared with other use; when a limit is hit the chat pauses and Raycast doesn't switch to credits; some tools run on Raycast's servers, such as image generation, still use credits; prompts go straight from the provider's tool to Anthropic, never through Raycast's servers; Raycast never sees or stores Claude credentials."
  - title: "Raycast Manual: Bring Your Own Key"
    url: "https://manual.raycast.com/ai/bring-your-own-key"
    checked: 2026-11-30
    supports: "Pro Exclusive; one API key per provider (Anthropic, Google, OpenAI, OpenRouter), added under Settings → AI → Models & Providers; for Anthropic only models available in Raycast AI can be used; API costs at the provider's standard rates; with Anthropic, Google or OpenAI requests are processed through Raycast's servers to unify the model APIs."
  - title: "Raycast Manual: Model Context Protocol (Raycast MCP Server)"
    url: "https://manual.raycast.com/ai/model-context-protocol"
    checked: 2026-11-30
    supports: "Raycast can act as an MCP server so AI apps such as Claude Code or ChatGPT can use Raycast's built-in AI Extensions (Notes, snippets, settings and more); Settings → MCP → Raycast MCP Server, turn on the switch, Connect App menu lists Claude Code and Claude Desktop among others; off by default on each device; listens only on the computer itself (127.0.0.1); each connected app gets its own token; a paid feature."
  - title: "Raycast Manual: Quicklinks"
    url: "https://manual.raycast.com/quicklinks"
    checked: 2026-11-30
    supports: "Create Quicklink: the Link can be a website URL, file path, folder path or deeplink (spotify://, slack:// as examples); Name & Icon; Open With and Tags optional; Save Quicklink; open from Root Search by name; the search-URL example uses {argument name=\"query\"}; Quicklinks support Dynamic Placeholders."
  - title: "Raycast Manual: Dynamic Placeholders"
    url: "https://manual.raycast.com/dynamic-placeholders"
    checked: 2026-11-30
    supports: "{argument} prompts for input in the search bar and is replaced by the value; in Quicklinks special characters are percent-encoded by default to keep the link valid; the raw modifier opts out."
  - title: "Raycast Manual: Command Aliases & Hotkeys"
    url: "https://manual.raycast.com/command-aliases-and-hotkeys"
    checked: 2026-11-30
    supports: "Set an alias or hotkey from Root Search (Action Panel ⌘K, Configure Command, Set Alias or Set Hotkey) or in Settings → Shortcuts, which can filter by Quicklinks; typing an alias and a space focuses the first argument field."
  - title: "Raycast Manual: Settings"
    url: "https://manual.raycast.com/settings"
    checked: 2026-11-30
    supports: "The Raycast Hotkey defaults to ⌥Space; ⌘Space can replace Spotlight once Spotlight's shortcut is turned off."
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-11-30
    supports: "The Quick access shortcut menu offers Double-tap Option (default), Option + Space and a custom keyboard shortcut. Marked 'Updated over 4 weeks ago'."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Install: Apple silicon, macOS 13 or later, Claude Code signed in; Shortcut (⌃⇧Space by default, with ⇧⌘Space and ⌥Space); Ask about the selected text in any app (right-click ▸ Services ▸ Ask cl_quick; a key can be set in System Settings ▸ Keyboard ▸ Keyboard Shortcuts ▸ Services; the selection arrives in the field as a quote, ready to edit and not sent; over 20,000 characters is cut, with a line saying so; no Accessibility permission; nothing about it is kept); With cl_audit: cl-quick://chat?folder=<percent-encoded Claude Code folder> opens the bar on the profile that uses that folder when no chat is under way; chat only picks a profile and opens the bar, never sends a message or fills the field; the folder is matched by its path as written; spaces are %20, not +; cl-quick://ask?text=<percent-encoded text> (with &folder=… as for chat) puts the text into the field as a draft, after what is already there, up to 10,000 characters in all; it never sends, you read the draft and press Return; without text it is chat; percent-encode only: spaces in text are %20 and a + stays a plus; the incognito sentence."
    quote: "Other apps can open a quick chat with `cl-quick://chat?folder=<percent-encoded Claude Code folder>`"
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "The 26.11.2 entry 'cl-quick://ask?text=… for launchers': Raycast and other apps can open the bar with their text already in the field as a draft (after what is there, up to 10 000 characters); it never sends, and folder works as in chat."
related:
  - /blog/claude-shortcut-mac/
  - /use-cases/claude-code-floating-window/
  - /blog/claude-quick-entry/
  - /
---

There are four Raycast Claude routes on a Mac. Raycast's own AI offers Anthropic's models on its credits. It can also run on your Claude subscription or on an Anthropic API key. Or you skip Raycast AI and make a Quicklink that opens Claude Desktop with your question already typed in. The first three need a paid Raycast plan; the Quicklink doesn't. Below is what each needs and what it counts against, then how to open cl_quick from Raycast. The pages quoted here were read on 30 November 2026. Plans and credits are Raycast's to change, so check its pages before you buy anything.

## Can you use Claude in Raycast?

Yes, four ways.

| Way | What you get | What it needs | What it counts against |
|---|---|---|---|
| Raycast AI | Quick AI, AI Chat and AI Commands, with the models Raycast offers | A paid Raycast plan | Raycast AI credits |
| Your Claude subscription | The Claude models your plan includes, inside Raycast's AI | A paid Raycast plan, a Claude subscription, Claude Code signed in | Your Claude plan's limits |
| Your Anthropic API key | The models Raycast AI offers, billed to your key | A paid Raycast plan, an Anthropic key | Your API account, at the provider's rates |
| A Quicklink | Claude Desktop opens with a prompt in the box | Claude Desktop | Whatever account Claude Desktop is signed in to |

The first three live inside Raycast. The fourth only hands a link to another app.

## Claude in Raycast AI

Raycast's AI manual lists the parts: Quick AI for a one-off question from Root Search, AI Chat for a running conversation, AI Commands for saved prompts, and AI Extensions, which let the AI talk to your other extensions. The pricing page's FAQ says Raycast AI is included in paid plans and that AI isn't available on the Free plan. Usage is measured in AI credits, and each model spends them at its own rate.

Raycast's AI page says its models come from OpenAI, Anthropic, Perplexity and others. Which Claude models you get depends on the plan: the pricing FAQ says the advanced models aren't in every paid plan. The AI manual names no models, so the picker in your own copy of Raycast is the list to trust. No prices here either. The two Raycast pages that carry them showed different figures on the day we read them.

## Connect your own Claude account to Raycast

If you already pay for Claude, Raycast can use that instead of its credits. Raycast's page calls it Bring Your Own Subscription, and it's marked Pro Exclusive. The steps on that page:

1. Open Settings → AI → Models & Providers in Raycast.
2. In the Local AI Subscriptions section, turn on **Enable Local AI Subscriptions**.
3. Install Claude Code if you don't have it.
4. In Terminal, run `claude`, then enter `/login`.
5. Back in Raycast, check that the **Claude Account** row shows your account and plan.

The Claude models your plan includes then show up under **Claude Subscription** in the model picker. They work in AI Chat, Quick AI, AI Commands and Automations. An account that only has API access doesn't qualify.

Two things to know before you rely on it. Usage counts toward your subscription, not your Raycast AI credits, and Claude's limits (typically a five-hour window and a weekly cap, Raycast's page says) are shared with everything else you do on that subscription. When you hit one, the chat pauses; Raycast doesn't fall back to credits on its own. And the prompts go straight from Claude Code on your Mac to Anthropic, never through Raycast's servers. The page says Raycast never sees or stores your Claude credentials.

With an API key instead, it's Bring Your Own Key, also Pro Exclusive. You add one key per provider, Anthropic among them, in the same Models & Providers settings. Only the models Raycast AI offers can be used, and you pay the provider's standard rates. One difference is spelled out on the page: with an Anthropic key, requests are processed through Raycast's servers to unify the model APIs.

## A Raycast Quicklink that opens Claude Desktop

This route uses no Raycast AI, and Quicklinks are on Raycast's free plan. Anthropic's page on opening Claude Desktop with a link says Claude Desktop handles `claude://` links much like a browser handles `https://` ones, and that macOS launches it first if it isn't running. A new chat is `claude://claude.ai/new`, and an optional `q` fills the prompt field.

Raycast's Quicklinks manual says a Quicklink's link can be a website URL, a file path, a folder path or a deeplink such as `spotify://` or `slack://`. So:

1. Open the **Create Quicklink** command.
2. Set the link to `claude://claude.ai/new?q={argument name="query"}`, the placeholder form from Raycast's search-URL example.
3. Give it a name, such as Ask Claude, and click **Save Quicklink**.
4. If you like, give it an alias or a hotkey. Select it in Root Search, open the Action Panel with ⌘K and choose **Configure Command**, or use Settings → Shortcuts, which can filter by Quicklinks.

Run it from Root Search by its name and type your question into the argument. With an alias, typing the alias and a space jumps straight to that field. Claude Desktop should then open with the text in the prompt box. Anthropic's page is explicit that `q` only prefills: you review the text and send it yourself.

Anthropic's page says every value in a link must be URL-encoded. Raycast's page on dynamic placeholders says that in a Quicklink, special characters are percent-encoded by default to keep the link valid. Before you rely on it, try a question with spaces and an ampersand and check that it arrives whole. Anthropic's page also says text after about 14,000 characters is dropped.

## Raycast Claude Code means three things

The first is the sign-in for the subscription route above. Raycast looks for the `claude` command in the usual places: your `PATH`, Homebrew and npm's global folder.

The second runs the other way. Raycast's MCP manual says Raycast can act as an MCP server, so AI apps such as Claude Code can use Raycast's built-in AI Extensions, your notes and snippets among them. You turn it on in Settings → MCP → Raycast MCP Server and pick Claude Code from the **Connect App** menu. It's off by default, listens only on your own computer, and isn't on the free plan.

The third is starting a Claude Code session in Claude Desktop from a Quicklink. Anthropic's page gives `claude://code/new`, with `q` for the prompt and `folder` for the working directory:

```
claude://code/new?q=Summarize%20the%20README&folder=%2FUsers%2Fyou%2Fdemo-project
```

The path is sample data. Only the first folder is applied, and a folder from a link is always treated as untrusted: Claude Desktop shows a confirmation dialog before it uses it, even for a folder you've trusted before. The link gets you to the right place, and you still press the button.

## Open a cl_quick chat from Raycast

cl_quick is a free Mac menu bar app: a key opens a [Claude quick chat](/) over the app you're in, and your own Claude Code answers. It needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. It's independent and isn't affiliated with Anthropic or Raycast.

A Quicklink can hand it a question. cl_quick's README gives `cl-quick://ask?text=` for that, with the text percent-encoded. Build the Quicklink as you did for Claude Desktop, with this link:

```
cl-quick://ask?text={argument name="query"}
```

Run it, type your question, and the bar opens with your words in the field as a draft, after anything already there. The link never takes the field past 10,000 characters in all. Nothing goes out until you've read the draft and pressed Return. The README wants spaces in `text` as `%20` and says "a `+` stays a plus". Raycast encodes special characters by default, as above, but try a question with spaces and an ampersand once and check that the draft arrives whole.

Add `&folder=` with the percent-encoded Claude Code folder and the bar opens on that folder's profile, matched exactly as for `chat`, cl_quick's other link. `chat` takes no text and does nothing but open the bar:

```
cl-quick://chat?folder=%2FUsers%2Fyou%2F.claude
```

With no chat under way, the bar opens on the profile that uses that folder. The folder is matched by its path as written, and spaces are `%20`, not `+`. `chat` never sends a message or fills the field, and an `ask` link without `text` is the same as `chat`.

Text you've already selected doesn't need a Quicklink. Select it, then right-click ▸ Services ▸ **Ask cl_quick**. The bar opens with the selection quoted in the field, ready to edit and not sent; a selection over 20,000 characters is cut, with a line saying so. It needs no Accessibility permission, and a key for it can be set in System Settings ▸ Keyboard ▸ Keyboard Shortcuts ▸ Services.

The chat counts against the profile's Claude plan limits. [Quick chats are incognito](/use-cases/claude-code-incognito/): nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account. The [Claude Code floating window](/use-cases/claude-code-floating-window/) page shows the chat itself, and the [install page](/install/) has the download.

## Which Raycast Claude setup to pick

- You use Raycast AI already and want Claude next to your other commands: Raycast AI on its credits, or on your subscription.
- You pay for Claude and want Raycast's AI to use that plan rather than credits: the subscription route, with its shared limits in mind.
- You want Claude Desktop's own chat, projects and files, started from a launcher: the Quicklink.
- You want a Claude Code session in a folder: the Code link, and the confirmation.
- You want a chat over whatever app you're in, with nothing saved on the Mac: cl_quick, from its own key or from a Quicklink.

Raycast AI makes more sense when you want the AI to work with your other Raycast extensions. That's what AI Extensions are for, and a link can't do it.

## Keys that collide

Raycast's own hotkey defaults to ⌥Space, per its settings page. That's also one of cl_quick's presets, and [Claude Desktop's quick entry](/blog/claude-quick-entry/) offers Option + Space too. cl_quick's default on a new install is ⌃⇧Space, so a clash comes only if you pick ⌥Space for it and keep Raycast on its default. Then one of them has to move. The [Claude desktop shortcut on a Mac](/blog/claude-shortcut-mac/) page lists the keys Anthropic documents and how to spot a clash.

{{live:/blog/claude-alfred-workflow/}}If you use Alfred rather than Raycast, the [Claude Alfred workflow](/blog/claude-alfred-workflow/) page does the same job with a keyword and an Open URL action.{{/live}} {{live:/blog/claude-apple-shortcuts/}}With neither, an Apple shortcut can open the same links: see [Claude Apple Shortcuts](/blog/claude-apple-shortcuts/).{{/live}}
