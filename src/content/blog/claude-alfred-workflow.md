---
title: "Claude Alfred workflow: ask Claude from Alfred on a Mac"
description: "Build a Claude Alfred workflow on a Mac: a Keyword input and an Open URL action to claude://, Claude Code with a folder, and what needs the Powerpack."
h1: "A Claude Alfred workflow: type a keyword, get Claude Desktop with your question"
mainKeyword: "claude alfred workflow"
kind: how-to
draft: true
published: 2027-03-01
updated: 2027-03-01
author: n-uf
takeaways:
  - "A Claude Alfred workflow can be two objects: a Keyword input and an Open URL action set to claude://claude.ai/new?q={query}. Claude Desktop opens with your question in the prompt box."
  - "Anthropic's page says the q value only prefills the prompt, so you review it and press send. A Claude Code link with a folder always asks you to confirm the folder."
  - "Alfred's help says workflows are part of the Powerpack. The core of Alfred is free; workflows aren't."
  - "Alfred's Open URL action has an Encoding field for {query}, which matters because Anthropic's page says link values must be URL-encoded."
  - "An Open URL action set to cl-quick://ask?text={query} hands your words to cl_quick, an independent Mac app, as a draft in its field; it never sends them. Its cl-quick://chat?folder=… link only opens the bar on that folder's profile."
faq:
  - q: "Does a Claude Alfred workflow need the Powerpack?"
    a: "Yes. Alfred's help says workflows are part of the Powerpack features. Its home page says the core of Alfred is free to download and use forever, and that the Powerpack adds workflows and themes. The Powerpack page lists a Single License and a Mega Supporter license, with prices in pounds. Check the page for today's."
  - q: "Can I start the workflow with a hotkey instead of a keyword?"
    a: "Yes. Alfred's help describes a Hotkey Trigger that runs a workflow from a keyboard shortcut. Its Argument setting decides what goes to the next object: nothing, or text you specify. Connect it to an Open URL action with a fixed link, such as a blank new chat, and pick keys your other apps don't use."
  - q: "Can an Alfred workflow open Claude Code in a project folder?"
    a: "Yes, with a claude://code/new link and a folder value, which Anthropic's page says must be an absolute path and URL-encoded. Claude Desktop always shows a confirmation dialog before using a folder from a link, even one you've trusted before. Only the first folder is applied."
  - q: "Does Alfred encode the text I type into the link?"
    a: "Alfred's Open URL action has an Encoding field that decides if and how {query} and {var:} placeholders are encoded so they make valid URL strings. Its help page doesn't list the options, and Anthropic's page says values must be URL-encoded. Test the workflow with a question that has spaces and an ampersand."
  - q: "Is there a ready-made Claude workflow in Alfred's Gallery?"
    a: "Alfred's Gallery has Brain Outsourcing, by the Alfred Team, which chats with local and hosted models. Its setup table lists Anthropic's Claude as a hosted option and asks for an API endpoint, API key and model ID. That's an API route inside Alfred, a different thing from opening Claude Desktop with a link."
sources:
  - title: "Claude Help Center: Open Claude Desktop with a link"
    url: "https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link"
    checked: 2026-11-30
    supports: "Dated June 30, 2026. Claude Desktop (macOS, Windows, Linux) handles claude:// links much like a browser handles https://; if it isn't running the operating system launches it; claude://claude.ai/new with an optional q that prefills the prompt field so the user can review it before sending; claude://code/new with q (prompt is an alias) and folder (absolute path, only the first folder applied; any folder supplied through a link is treated as untrusted and always gets a confirmation dialog); all values must be URL-encoded; q is cut off at about 14,000 characters; test with open \"claude://claude.ai/new?q=Hello\" in Terminal on macOS."
  - title: "Alfred Help: Workflows"
    url: "https://www.alfredapp.com/help/workflows/"
    checked: 2026-11-30
    supports: "Workflows are part of the Powerpack features available in Alfred; the Workflow Editor offers a blank workflow or a template; objects come from the Workflow Palette; with an object selected, ⌥-click another to connect them; double-click an object to edit its settings."
  - title: "Alfred Help: Open URL action"
    url: "https://www.alfredapp.com/help/workflows/actions/open-url/"
    checked: 2026-11-30
    supports: "Fields URL (can hold {query} and {var:} placeholders, or be empty to use the previous object's output), Open With (the browser or app that opens the URL) and Encoding (if and how {query} and {var:} are encoded so they are valid URL strings; options not listed); 'Opening URLs isn't limited to web pages', with maps: and x-apple.systempreferences: as examples; Alfred auto-detects such schemes and changes Open With accordingly; a Keyword Input is a suggested connection."
  - title: "Alfred Help: Keyword input"
    url: "https://www.alfredapp.com/help/workflows/inputs/keyword/"
    checked: 2026-11-30
    supports: "Configure the Keyword to type in Alfred, with Title and Subtext; Argument Required prevents the workflow continuing until a query is provided; Argument Optional allows continuing with or without one; No Argument prevents continuing if a query is provided. The page doesn't document how the typed text reaches {query}."
  - title: "Alfred Help: Hotkey trigger"
    url: "https://www.alfredapp.com/help/workflows/triggers/hotkey/"
    checked: 2026-11-30
    supports: "The Hotkey Trigger runs a workflow from a keyboard shortcut; Argument defines what is sent to the next object, optional, nothing or specific text."
  - title: "Alfred Help: Run Script action"
    url: "https://www.alfredapp.com/help/workflows/actions/run-script/"
    checked: 2026-11-30
    supports: "Language picks the interpreter; the default shell is /bin/zsh --no-rcs; with input as argv is always preferred over with input as {query}, as the former doesn't require escaping the input."
  - title: "Alfred: Powerpack"
    url: "https://www.alfredapp.com/powerpack/"
    checked: 2026-11-30
    supports: "Workflows among the Powerpack's features, launched with a hotkey, a keyword or a Universal Action; AI models through workflows from the Alfred team and community; Buy the Alfred 6 Powerpack: Single License £40 (v6 License), Mega Supporter £70 (Free Lifetime Upgrades)."
  - title: "Alfred: home page"
    url: "https://www.alfredapp.com/"
    checked: 2026-11-30
    supports: "The core of Alfred is free to download and use forever; the Powerpack adds features including workflows and themes."
  - title: "Alfred Gallery: Brain Outsourcing"
    url: "https://alfred.app/workflows/alfredapp/brain-outsourcing/"
    checked: 2026-11-30
    supports: "A workflow by the Alfred Team (version 26.1), 'Chat with local and hosted LLMs'; the setup table lists OpenAI/ChatGPT, Anthropic/Claude, Google/Gemini and OpenRouter as hosted options and Ollama, LM Studio and llama.cpp as local ones; configuration needs an API Endpoint, an API Key and a Model ID; the chat keyword opens a chat UI, or set a hotkey."
  - title: "Alfred Help: Your first 5 minutes with Alfred"
    url: "https://www.alfredapp.com/help/getting-started/first-5-minutes/"
    checked: 2026-11-30
    supports: "By default, Alfred's hotkey is ⌥Space (Alt + Space) and can be changed."
  - title: "Alfred Help: Cmd + Space as hotkey"
    url: "https://www.alfredapp.com/help/troubleshooting/cmd-space/"
    checked: 2026-11-30
    supports: "⌘Space is a desirable hotkey for Alfred, but macOS features can interfere and need turning off first: Spotlight, input source switching, Dictation set to the Command key, and third-party apps."
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-11-30
    supports: "The Quick access shortcut menu offers Double-tap Option (default), Option + Space and a custom keyboard shortcut."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Install: Apple silicon, macOS 13 or later, Claude Code signed in; Shortcut (⌃⇧Space by default, with ⇧⌘Space and ⌥Space); Ask about the selected text in any app (right-click ▸ Services ▸ Ask cl_quick; the selection arrives in the field as a quote, ready to edit and not sent; over 20,000 characters is cut; no Accessibility permission); With cl_audit: cl-quick://chat?folder=<percent-encoded Claude Code folder> opens the bar on the profile that uses that folder when no chat is under way; chat only picks a profile and opens the bar, never sends a message or fills the field; matched by the path as written; spaces are %20, not +; cl-quick://ask?text=<percent-encoded text> (with &folder=… as for chat) puts the text into the field as a draft, after what is already there, up to 10,000 characters in all; it never sends, you read the draft and press Return; without text it is chat; percent-encode only: spaces in text are %20 and a + stays a plus; the incognito sentence."
    quote: "Other apps can open a quick chat with `cl-quick://chat?folder=<percent-encoded Claude Code folder>`"
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "The 26.11.2 entry 'cl-quick://ask?text=… for launchers': other apps can open the bar with their text already in the field as a draft (after what is there, up to 10 000 characters); it never sends, and folder works as in chat."
related:
  - /blog/raycast-claude/
  - /blog/claude-shortcut-mac/
  - /use-cases/claude-code-floating-window/
  - /
---

A Claude Alfred workflow can be two objects: a Keyword input and an Open URL action. You type a keyword and a question in Alfred, press Return, and Claude Desktop opens with the question in its prompt box, waiting for you to send it. Workflows are part of Alfred's Powerpack, so this needs the paid licence; the free core of Alfred doesn't have them. The pages used here were read on 30 November 2026.

## Can Alfred open Claude?

Yes, because Claude Desktop answers to a link. Anthropic's page on opening Claude Desktop with a link says it handles `claude://` links much like a browser handles `https://` ones, and that macOS launches Claude Desktop first if it isn't running. A new chat is `claude://claude.ai/new`. An optional `q` fills the prompt field.

Alfred's Open URL action isn't limited to websites. Its help page says so and gives `maps:` and `x-apple.systempreferences:` as examples of other apps' schemes. A `claude://` link is the same kind of thing.

## What a Claude Alfred workflow needs

| Piece | Why | Cost, per the pages on 30 November 2026 |
|---|---|---|
| Alfred with the Powerpack | Workflows are Powerpack features | The core is free; the Powerpack page lists a Single License at £40 and a Mega Supporter license at £70 |
| Claude Desktop | It's the app that handles `claude://` | Separate from Alfred: the chat runs on your Claude account |

Prices change, so check Alfred's page before you buy.

## Build the Claude Alfred workflow

Alfred's help describes the Workflow Editor. You start from a blank workflow or a template, add objects from the Workflow Palette, connect two by selecting one and ⌥-clicking the other, and double-click an object to edit it.

1. Create a blank workflow and give it a name.
2. Add a **Keyword** input. Set the `Keyword` to `claude`, or whatever you like to type. Choose **Argument Required**, which holds the workflow until you've typed a query, so a bare keyword doesn't open an empty chat. Fill in Title and Subtext for what Alfred shows.
3. Add an **Open URL** action and connect the Keyword to it.
4. In its `URL` field, enter:

```
claude://claude.ai/new?q={query}
```

5. Look at the `Encoding` field. Alfred's page says it decides if and how the `{query}` placeholder is encoded into a valid URL string, and Anthropic's page says every value in a link must be URL-encoded. So don't leave the text going through raw.
6. Leave `Open With` as it is at first. Alfred's page says it spots app schemes such as `maps:` and changes Open With to match. If the link still lands in a browser tab, set Open With to Claude.

Open Alfred, type `claude explain this error in plain words`, and press Return. Claude Desktop should open on a new chat with the sentence typed in.

Then try a question with spaces, a question mark and an ampersand. Alfred's page doesn't list the encoding options, and the Keyword page doesn't say how the typed text reaches `{query}`, so one trial run tells you more than the help does. Anthropic's page also says text after about 14,000 characters is cut off.

## Claude Code with a folder

Claude Desktop has a Claude Code link too: `claude://code/new`, with `q` (or its alias `prompt`) for the prompt and `folder` for the working directory. Make a second workflow with a Keyword such as `cc` set to **Argument Optional**, and an Open URL action:

```
claude://code/new?folder=%2FUsers%2Fyou%2Fdemo-project&q={query}
```

The path is sample data, with each slash written as `%2F` because Anthropic's page asks for encoded values. It must be an absolute path. Only the first folder is applied, and a folder that comes from a link is always treated as untrusted: Claude Desktop shows a confirmation dialog before it uses it, even for a folder you've trusted before. That's where you click, and the workflow can't skip it.

If you type no question, `&q=` goes through empty. Try it both ways, or make two workflows.

## A Run Script step instead

Open URL covers most of it. A Run Script action suits a workflow that has to do a few things in order. Alfred's help says the `Language` setting picks the interpreter, with `/bin/zsh --no-rcs` as the default shell. Anthropic's page tests a link from Terminal with this line, and a script can run the same one:

```
open "claude://claude.ai/new?q=Hello"
```

That's fine for a fixed prompt or a fixed folder. Typed text is harder. Alfred's page says `with input as argv` is always preferred over `with input as {query}`, because it needs no escaping, but neither Alfred's page nor Anthropic's says the text gets URL-encoded on its way into a link. The Open URL action has an Encoding field for that, so use it for anything you type.

## What Alfred's own pages offer

Alfred's Gallery has a workflow by the Alfred Team called Brain Outsourcing, which chats with local and hosted models. Its setup table lists Anthropic's Claude among the hosted options and asks for an API endpoint, an API key and a model ID. You type its `chat` keyword to open a chat window. It's a different design from the one above: the chat lives in Alfred, the model is called through an API, and the usage is billed to the key. It's a workflow, so it needs the Powerpack like any other.

Alfred's Powerpack page also mentions AI models through workflows from the Alfred team and the community. The workflow on this page does less. It only hands your words to Claude Desktop.

## Open a cl_quick chat from Alfred

cl_quick is a free menu bar app for the Mac. It opens a Claude chat bar over the app in front, and your own Claude Code does the answering. You need an Apple silicon Mac with macOS 13 or later, and Claude Code signed in. It's independent and isn't affiliated with Anthropic or Alfred.

The same two-object workflow can pass your typed words to it. Make one with a Keyword input, as before, and put cl_quick's `ask` link in the Open URL action's `URL` field:

```
cl-quick://ask?text={query}
```

Type the keyword and a question in Alfred, press Return, and cl_quick's bar opens with the question in its field as a draft. It goes after anything already in the field, and the link never takes the field past 10,000 characters in all. cl_quick doesn't send it: you read it, then press Return. Its README asks for percent-encoded text, spaces as `%20`, and says a `+` stays a plus. That puts the `Encoding` field to work here too, so test with a question that has spaces and an ampersand.

For a particular profile, add `&folder=` and the percent-encoded Claude Code folder, matched as it is for `chat`. `chat` is the link without text, and it only opens the bar:

```
cl-quick://chat?folder=%2FUsers%2Fyou%2F.claude
```

When no chat is under way, the bar opens on the profile that uses that folder. The path is matched as written, and spaces are `%20`, not `+`. `chat` never sends a message and never fills the field.

Selected text has a way in with no workflow at all: right-click ▸ Services ▸ **Ask cl_quick**. The selection arrives quoted in the field, ready to edit and not sent, and anything over 20,000 characters is cut. Chats count against the profile's Claude plan limits. [Quick chats are incognito](/use-cases/claude-code-incognito/): nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account. The [floating window](/use-cases/claude-code-floating-window/) page shows the chat itself, and the [install page](/install/) has the download.

## Which route to pick

- A keyword that starts a Claude Desktop chat: the Open URL workflow above.
- A Claude Code session in a known folder: the second workflow, and the confirmation click.
- A chat inside Alfred's own window, billed to an API key: the Gallery's Brain Outsourcing.
- A small chat bar over any app, on your own Claude Code sign-in: cl_quick, from its own key or from an Open URL action.

Alfred makes more sense when you already live in its workflows and want Claude as one step in a longer chain, such as a Keyword whose text passes through a Run Script step first. A link can only start a chat. It can't read the answer back.

## Keys that collide

Alfred's own hotkey defaults to ⌥Space, per its help. That's also one of cl_quick's presets, and [Claude Desktop's quick entry](/blog/claude-shortcut-mac/) offers Option + Space. cl_quick's default on a new install is ⌃⇧Space, so a clash comes only if you pick ⌥Space for it. If you want ⌘Space for Alfred, its help says Spotlight, input source switching and Dictation can hold that key, and shows where to free it. The [Claude desktop shortcut on a Mac](/blog/claude-shortcut-mac/) page lists the keys Anthropic documents.

If you use Raycast, the same links work in a Quicklink; the [Raycast Claude](/blog/raycast-claude/) page has the steps. {{live:/blog/claude-apple-shortcuts/}}With neither app, an Apple shortcut can open them too: see [Claude Apple Shortcuts](/blog/claude-apple-shortcuts/).{{/live}}
