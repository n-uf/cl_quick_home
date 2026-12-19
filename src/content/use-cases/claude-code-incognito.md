---
title: "Claude Code in incognito: a chat that saves nothing"
description: "Claude Code in incognito: cl_quick runs each quick chat with session saving off, so nothing is saved on your Mac. Anthropic still gets the messages."
h1: "Claude Code in incognito: ask a question and leave no transcript"
mainKeyword: "claude code in incognito"
key: "Claude Code in incognito"
kind: use-case
draft: false
published: 2026-11-18
updated: 2026-12-19
author: n-uf
takeaways:
  - "By default Claude Code saves each session as a transcript on your Mac, in the profile's projects/ folder, and keeps it 30 days."
  - "Claude Code can run with session saving off. cl_quick runs every quick chat that way, so nothing is saved on this Mac and a chat is never resumed."
  - "cl_quick's incognito is about your Mac only. Your messages still go to Anthropic under the profile's account, like any Claude Code use."
  - "A chat ends after 15 minutes idle, on New chat (⌘N), on another profile or account, if claude crashes, or when cl_quick quits."
  - "The Claude app's incognito chats are a different feature, run by Anthropic: out of history, memory and training, yet kept 30 days by default and, on Team and Enterprise, in organization exports. cl_quick is independent and not affiliated with Anthropic."
faq:
  - q: "Is there an incognito mode in Claude Code?"
    a: "Not by that name. Claude Code's docs, as of November 2026, don't use the word incognito. They describe two ways to turn session saving off: the --no-session-persistence flag and the CLAUDE_CODE_SKIP_PROMPT_HISTORY environment variable. cl_quick runs every quick chat with --no-session-persistence and calls those chats incognito."
  - q: "Can I get an ended cl_quick incognito chat back?"
    a: "No. A chat lives only in the running claude, so once it ends, after 15 minutes idle, on New chat or when cl_quick quits, it can't be reopened and nothing was saved to bring it back. Copy it while it's open: ⌥⇧⌘C copies the whole chat as Markdown, and the copy goes only to the pasteboard."
  - q: "Is a cl_quick chat saved anywhere on my Mac?"
    a: "No. A chat lives only in the running claude and ends with it, and Claude Code writes no transcript for it. Images and attached files stay in memory, and a file you drop is read, never copied. Any claude start may still refresh a timestamp in the profile's .claude.json and back that file up. That is Claude Code's housekeeping."
  - q: "Are the pages and files I give cl_quick stored?"
    a: "Not by cl_quick. Attached PDFs and text files go to Claude Code inside the message and are kept in memory only, never copied to a file or cache. With Links and search on, Claude Code fetches pages for that answer only. The page text and your files go to the model as part of the chat, under the profile's account."
  - q: "How is this different from Claude's incognito chats?"
    a: "Claude's incognito chats are a Claude app feature, run by Anthropic. Anthropic's page says they aren't saved to chat history or memory, aren't used for training, and are retained 30 days by default. cl_quick's incognito is Claude Code with session saving off, and it only covers what is saved on your Mac."
sources:
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Intro (quick chats are incognito, the exact sentence, how a chat ends, the idle message); Copy chat as Markdown (⌥⇧⌘C copies the whole open chat, each message under You: or Claude:, a picture as [image] and a file as [file: name], made from the chat in memory and sent only to the pasteboard; ⇧⌘C or an answer's Copy button copies one answer); Profiles (a profile is a Claude Code folder, Work is ~/.claude-work); The chat (Copy, Stop, Retry, the pickers change the running claude; Images: scaled down in memory, no file is made, a dropped file is read and never copied, a thumbnail until the chat ends; the camera key: macOS's own picker writes the file into a private folder of cl_quick's own, the picture is read into memory and the file deleted at once, a crash's leftover goes at the next launch, never the clipboard; Files: PDFs and text files, kept in memory only, never written to a temporary file, cache or the app's folder; Links and search: on by default, Claude Code's two web tools); Settings ▸ General ▸ App ▸ Updates (about once a day, GitHub Releases, anonymous, off means no request) and ▸ Chat ▸ Links and search; What it keeps, and what it sends (--no-session-persistence, the update check: api.github.com, User-Agent cl_quick, updates.json, the check on a signed-in folder with Claude Code 2.1.318, AGENTS.md plugin and auto memory turned off, the .claude.json timestamp and backup, Links and search: the pages are fetched by Claude Code for that answer only, the text goes to the model as part of the chat, under your account, and cl_quick stores none of it, attached files go inside the message, stay in the chat's conversation under the same account and are kept in memory only (nothing copied to a temporary file, a cache or the app's folder), Claude Code has no file tools, no tools but the two web tools when Links and search is on, no MCP servers, no settings files, Remove… in Settings ▸ General). Source copy: sources/README-v26.11.2.md, the README at the v26.11.2 tag."
    quote: "nothing is saved on this Mac"
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "The 26.11.2 entry 'A camera key in the bar' (the file macOS writes sits in a private folder only until it is read into memory). The earlier entries (still in the CHANGELOG at the v26.11.2 tag; the 26.11.1 and 26.11.2 entries don't change them): the 'Incognito chats' entry: no transcript, nothing resumed, the ways a chat ends (15 minutes idle with the window open or hidden, New chat, another profile or account, a crash or a needed sign-in, quit); 'Images in the chat' (nothing is saved); 'Files in the chat' (kept in memory only); 'Links and search' (Claude Code's two web tools, nothing stored); 'Ask about the selected text' (nothing about it is kept); 'An update notice' (about once a day, anonymous, Settings ▸ General's Updates turns it off; it is on the APP page since the 26.11.1 entry 'Custom instructions')."
  - title: "Claude Code docs: CLI reference"
    url: "https://code.claude.com/docs/en/cli-reference"
    checked: 2026-11-16
    supports: "--no-session-persistence: sessions are not saved to disk and cannot be resumed; print mode only; CLAUDE_CODE_SKIP_PROMPT_HISTORY does the same in any mode; example claude -p --no-session-persistence \"query\"."
    quote: "sessions are not saved to disk and cannot be resumed"
  - title: "Claude Code docs: Sessions"
    url: "https://code.claude.com/docs/en/sessions"
    checked: 2026-11-16
    supports: "Sessions are saved continuously to local transcript files so you can return after exiting; claude --continue and claude --resume; transcripts are JSONL at ~/.claude/projects/<project>/<session-id>.jsonl by default."
  - title: "Claude Code docs: Explore the .claude directory"
    url: "https://code.claude.com/docs/en/claude-directory"
    checked: 2026-11-16
    supports: "Transcripts and history are not encrypted at rest, OS file permissions are the only protection; cleanupPeriodDays defaults to 30 days; with CLAUDE_CONFIG_DIR set, every ~/.claude path and .claude.json live under that folder; ~/.claude.json holds app state and account details; backups/ keeps earlier copies made when Claude Code rewrites it."
  - title: "Claude Code docs: Environment variables"
    url: "https://code.claude.com/docs/en/env-vars"
    checked: 2026-11-16
    supports: "CLAUDE_CODE_SKIP_PROMPT_HISTORY=1 skips writing prompt history and session transcripts to disk; such sessions don't appear in --resume, --continue or up-arrow history."
  - title: "Claude Code docs: Data usage"
    url: "https://code.claude.com/docs/en/data-usage"
    checked: 2026-11-16
    supports: "Retention by account type (Free, Pro, Max and Ultra: 5 years if model improvement is allowed, 30 days if not; Team, Enterprise and API: 30 days standard); training on Free, Pro, Max and Ultra data when the setting is on, including Claude Code use; privacy settings at claude.ai/settings/data-privacy-controls."
  - title: "Claude Code docs (full text, llms-full.txt)"
    url: "https://code.claude.com/docs/llms-full.txt"
    checked: 2026-11-16
    supports: "The English docs don't contain the word 'incognito' (searched the full text)."
  - title: "Claude Help Center: Use incognito chats"
    url: "https://support.claude.com/en/articles/12260368-use-incognito-chats"
    checked: 2026-11-16
    supports: "All plans; incognito chats in the Claude app aren't saved to chat history or memory, aren't used for training, are retained 30 days by default or longer under an organization's custom retention (Enterprise); Claude won't pull from them when searching previous conversations; the ghost icon, outside projects; can't be converted or reopened; Team and Enterprise: organizational data exports for account Owners, Compliance API (Enterprise); Memory off in the '+' menu keeps the chat in your history. Marked 'Updated over 2 weeks ago' when re-read on 2026-11-16."
    quote: "aren't saved to your chat history or to Claude’s memory"
  - title: "Claude Privacy Center: Is my data used for model training? (consumer products, 16 March 2026)"
    url: "https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training"
    checked: 2026-11-16
    supports: "Incognito chats are not used to improve Claude, even with Model Improvement on; the article covers consumer products and those accounts' Claude Code use."
    quote: "Your Incognito chats are not used to improve Claude"
  - title: "Claude Help Center: Use Claude's chat search and memory to build on previous context"
    url: "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
    checked: 2026-11-16
    supports: "For Team and Enterprise: incognito chats aren't visible in members' chat histories, but remain available to owners through data export and are subject to the organization's retention policies; incognito chats are included in organizational data exports."
  - title: "Claude Help Center: Access the Compliance API"
    url: "https://support.claude.com/en/articles/13015708-access-the-compliance-api"
    checked: 2026-11-16
    supports: "The Compliance API lets an organization pull activity feed events, chat data and file content; available to Enterprise plan organizations."
  - title: "Claude Help Center: Use Claude Code with your Pro, Max, or Ultra plan"
    url: "https://support.claude.com/en/articles/11145838-use-claude-code-with-your-pro-max-or-ultra-plan"
    checked: 2026-11-16
    supports: "Limits are shared across Claude and Claude Code, so all activity in both tools counts against the same limits."
related:
  - /
  - /faq/
  - /install/
---

Claude Code in incognito means asking it something without the exchange landing in your session history. By default, Claude Code saves every session as a transcript on your Mac. A chat run with session saving off keeps nothing there, and cl_quick, a free macOS menu bar app, runs every quick chat that way. Your messages still go to Anthropic under the profile's account. cl_quick is independent and not affiliated with Anthropic.

## Why Claude Code keeps a transcript

Anthropic's docs say Claude Code saves a session to a local transcript file continuously as you work. That's what lets you come back to it with `claude --continue` or `claude --resume`. The file is JSONL, at `~/.claude/projects/<project>/<session-id>.jsonl` by default, and Claude Code deletes it after 30 days unless you change `cleanupPeriodDays`. The same docs say transcripts aren't encrypted at rest. File permissions are the only protection.

For project work, that's what you want. For a side question it's less welcome: a pasted error with a hostname in it, a half-formed idea, something you'd rather not leave in a file for a month.

## Claude Code in incognito mode: is there one?

Not by that name. Claude Code's docs, as of November 2026, don't use the word "incognito". They do describe two ways to turn saving off:

- `--no-session-persistence` means sessions aren't saved to disk and can't be resumed. The CLI reference lists it for print mode, as in `claude -p --no-session-persistence "query"`.
- The `CLAUDE_CODE_SKIP_PROMPT_HISTORY=1` environment variable skips writing prompt history and transcripts in any mode. Sessions started with it don't show up in `--resume`, `--continue` or up-arrow history.

"Incognito" is cl_quick's word for the first. cl_quick runs Claude Code with `--no-session-persistence`, on a shortcut, in a floating chat. {{live:/use-cases/claude-code-floating-window/}}The [Claude Code floating window](/use-cases/claude-code-floating-window/) page shows the whole chat.{{/live}}

## What a cl_quick incognito chat does

cl_quick puts it in two sentences. **Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account.**

A chat lives only in the running `claude`, so it ends when that does:

- after 15 minutes idle, whether the window is open or hidden;
- on New chat (⌘N);
- when you switch to another profile or account;
- if `claude` crashes or needs a sign-in;
- when cl_quick quits.

The window then says "This chat ended after 15 minutes idle. Nothing was saved." Your next message starts a new chat. An ended chat can't be reopened, since nothing was saved to bring back. To keep one, copy it while it's open: **⌥⇧⌘C** copies the whole chat as Markdown, each of your messages under **You:** and each answer under **Claude:**, a picture as `[image]` and a file as `[file: name]`. The copy is made from the chat in memory and goes only to the pasteboard; nothing is kept. ⇧⌘C or an answer's Copy button copies a single answer.

While a chat is open, Claude remembers the earlier turns, as in any chat. **Stop** ends an answer where it is and the chat goes on. Changing Model or Thinking changes the running `claude`, so the conversation stays. If Claude Code stops mid-answer, the window keeps what arrived and says the chat ended. **Retry** asks the last question in a new chat.

Images follow the same rule. Paste a screenshot or drop image files and each is scaled down in memory and sent in the same connection as the text. No file is made for it, a file you drop is read and never copied, and the chat shows it only as a thumbnail until it ends. The camera key in the bar, which takes a screenshot, does make a file for a moment, because macOS's own picker writes one. It goes into a private folder of cl_quick's own, and cl_quick reads the picture into memory and deletes the file at once. A leftover from a crash goes at the next launch, and cl_quick never uses the clipboard for it. Text you bring in with **Ask cl_quick** from the Services menu isn't kept either.

PDFs and text files you attach are kept in memory only, too. Nothing is copied to a temporary file, a cache or cl_quick's folder, and a file you drop or copy is only read. With **Links and search** on, which is the default, Claude Code fetches pages for an answer. cl_quick stores none of the page text, so the chat stays incognito. The text goes to the model as part of the chat, under your account.

cl_quick also turns off two things that would leave a trace. It turns off Claude Code's auto memory, so no memory folder appears. And it stops Claude Code's built-in AGENTS.md plugin from noting the session's id in `plugins/store/`.

![cl_quick chat ended after 15 minutes idle](/img/qc-ended.webp "cl_quick's chat window after 15 minutes idle, drawn from sample data. The window says the chat ended and nothing was saved.")

| | Claude Code, by default | cl_quick quick chat |
|---|---|---|
| Transcript on disk | Yes, in the profile's `projects/` folder | None |
| Kept | 30 days by default | Until the chat ends |
| Can be resumed | Yes, with `--resume` or `--continue` | Never |
| Messages go to Anthropic | Yes | Yes |
| Account used | The one Claude Code is signed in to | The profile's account in use |

## What still happens

**Anthropic still gets your messages.** A quick chat is Claude Code, so Anthropic's rules for Claude Code apply. Anthropic's data usage page, read on 16 November 2026, says retention depends on your account type. For Free, Pro, Max and Ultra it's 5 years if you allow model improvement and 30 days if you don't. For Team, Enterprise and the API it's 30 days as standard. The page also says Anthropic trains on Free, Pro, Max and Ultra data when that setting is on, including Claude Code use. Session saving isn't part of those rules, so cl_quick's incognito doesn't change them. The setting itself is at claude.ai/settings/data-privacy-controls.

**The chat counts against the account's limits.** Anthropic's help page says limits are shared across Claude and Claude Code. A quick chat draws on the same limits as everything else on that account. For usage, limits and accounts, see [cl_audit](https://cl-audit.n-uf.com), n-uf's sibling app.

**cl_quick checks for updates.** Apart from your messages, this is the one thing cl_quick sends. About once a day it asks GitHub Releases for its latest release, anonymously, with the User-Agent "cl_quick", and keeps the time of the check and the newest version seen in `updates.json`. Nothing is downloaded or installed by the app. **Settings ▸ General ▸ App ▸ Updates** turns it off, and then no request is made. With Links and search on, Claude Code may also fetch pages or search the web for an answer. That is Claude Code at work on the message, not cl_quick, and the pages count toward the account's usage.

**Claude Code does its own housekeeping.** Any `claude` start, chat or not, may refresh a feature-flag timestamp in the profile's `.claude.json` and take a backup copy of that file. Anthropic's docs say `.claude.json` holds app state and account details, and that `backups/` keeps copies made when Claude Code rewrites it. None of that is your chat.

So this is a Claude Code private chat in one sense: private from the history on your Mac. It isn't private from Anthropic.

## How to check that Claude Code in incognito saved nothing

The README reports its own check, run on a signed-in folder with Claude Code 2.1.318. No file named the chat's session id or work folder, and no folder for the chat appeared under `projects/`.

You can also take a look yourself. This isn't the README's check, just a read-only way to see what Claude Code wrote recently:

1. Open a quick chat, ask a throwaway question and wait for the answer.
2. In Terminal, list the transcripts written in the last ten minutes:

```bash
find ~/.claude/projects -name '*.jsonl' -mmin -10
```

3. For a profile on another folder, put that folder in place of `~/.claude` (Work is `~/.claude-work`). Anthropic's docs say that with `CLAUDE_CONFIG_DIR` set, the same paths live under that folder.
4. Nothing from the quick chat should be listed. Any other Claude Code session you had running will show up, so expect to recognise what does.
5. For contrast, ask something in `claude` in a terminal and run the command again. A new file appears.

## How it differs from the Claude app's incognito chats

The Claude app has incognito chats of its own, started with a ghost icon outside a project. That's a feature of Anthropic's service, and Anthropic's pages say this about it:

- It isn't saved to your chat history or Claude's memory, chat search won't find it, and it isn't used for training, even with Model Improvement on (the consumer privacy article of 16 March 2026).
- It isn't gone at once: it's retained for 30 days by default, or longer under an organization's custom retention setting on Enterprise.
- On Team and Enterprise plans, incognito chats are included in the organizational data exports that account Owners can run, and on Enterprise in the Compliance API. Incognito keeps a chat out of your own history, not out of your organization's exports.
- A closed one can't be reopened or turned into a regular chat. To have Claude skip memory but keep the chat, turn off Memory in the "+" menu before your first message; that chat stays in your history.
- Claude Code isn't covered: the ghost icon is for chats in the Claude app, and Claude Code's docs don't use the word incognito.

The two work at different layers. cl_quick's incognito is Claude Code with session saving off, and it only covers what's written on your Mac. It isn't Anthropic's incognito, and neither keeps your messages from Anthropic.

## What it suits, and what it doesn't

It suits a side question you don't want in your history, asked from whatever app you're in: a [Claude quick chat](/) on a key.

It doesn't suit work on a project. cl_quick gives Claude Code no MCP servers, no settings files and, apart from its two web tools while Links and search is on, no tools, so it can't open your files or run commands. That work belongs in Claude Code in a terminal, which saves its session. And since nothing is saved, copy what you want to keep. Each answer has a Copy button under it.

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. [The install page](/install/) has the steps, and the [FAQ](/faq/) has short answers. If you stop using it, **Remove…** in Settings ▸ General moves cl_quick's folder and any old quick chats to the Trash and quits the app. Your Claude Code folders, sign-ins and other sessions stay.
