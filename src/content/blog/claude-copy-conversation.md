---
title: "Claude copy conversation: as text or Markdown, app by app"
description: "Claude copy conversation options: /copy and /export in Claude Code, the Claude app's share link and data export, and cl_quick's ⌥⇧⌘C Markdown copy."
h1: "Claude copy conversation options in Claude Code, the Claude app and cl_quick"
mainKeyword: "claude copy conversation"
kind: how-to
draft: false
published: 2026-12-04
updated: 2026-12-04
author: n-uf
takeaways:
  - "In Claude Code, /copy puts one response on the clipboard and /export saves the whole conversation as plain text, to a file or the clipboard. Anthropic's page doesn't say whether Markdown marks survive the export."
  - "In the Claude app, Anthropic's help pages describe a share link, which is a view-only snapshot, and a data export of your whole history from Settings > Privacy. They don't describe a button that copies a whole chat."
  - "cl_quick, an independent Mac app, copies the whole open chat as Markdown with ⌥⇧⌘C: your messages under You:, the answers under Claude:, code fences and languages kept. The copy goes only to the pasteboard."
  - "A cl_quick chat is never saved on the Mac, so copy it before it ends: after 15 minutes idle, on New chat, on another profile or account, or when cl_quick quits."
faq:
  - q: "Does cl_quick's Copy chat as Markdown keep code blocks?"
    a: "Yes. Each answer is copied as it was written, so headings, lists and code blocks keep their fences and languages, and a block left open by a stopped or unfinished answer is closed. Your messages go under a bold You: and the answers under Claude:, with a blank line between all of them."
  - q: "What happens to pictures and files when I copy a cl_quick chat?"
    a: "Only a marker is copied. A picture becomes [image] and a file becomes [file: name], after the text of the message it came with. The picture itself and the file's contents aren't in the copy, so attach them again wherever you paste the chat."
  - q: "Can I copy just one answer in cl_quick?"
    a: "Yes. Each answer's footer has a Copy button, and ⇧⌘C does the same from the keyboard: it copies the answer in view once you've scrolled up, otherwise the latest complete answer. Code blocks have their own Copy. Your own messages copy from the right edge pill's stack, and the copied message lights up."
  - q: "Can I export a Claude conversation from the Claude app?"
    a: "Only as part of a data export of your whole account. On the web app or Claude Desktop, go to Settings > Privacy and click Export data. Anthropic's page says a download link arrives by email, expires 24 hours after it's created and may work only once. The export leaves out the files you uploaded."
  - q: "How do I save a Claude Code conversation to a file?"
    a: "Run /export with a filename, such as /export notes.txt. Anthropic's commands page says it writes the conversation as plain text straight to that file. Without a filename, /export opens a dialog where you copy the conversation to the clipboard or save it to a file. In the VS Code extension, Export session does the same."
sources:
  - title: "Claude Code docs: Commands"
    url: "https://code.claude.com/docs/en/commands"
    checked: 2026-12-04
    supports: "/copy [N] copies the last assistant response to the clipboard, /copy 2 the second-to-last; with code blocks or blockquotes present it shows an interactive picker for individual blocks or the full response; w in the picker writes the selection to a file instead, useful over SSH. /export [filename] exports the current conversation as plain text; with a filename it writes directly to that file, and on v2.1.327 or later refuses one that already exists; without one it opens a dialog to copy to the clipboard or save to a file."
    quote: "Export the current conversation as plain text."
  - title: "Claude Code docs: Use Claude Code in VS Code"
    url: "https://code.claude.com/docs/en/vs-code"
    checked: 2026-12-04
    supports: "Copy a response: hover over a response and click Copy response, or type /copy (/copy 2 for the second-to-last); Copy response and /copy give the response as Claude wrote it. Export session in the Context section, or /export, copies the conversation as plain text or saves it to a file."
  - title: "Claude Help Center: Export your Claude data"
    url: "https://support.claude.com/en/articles/9450526-export-your-claude-data"
    checked: 2026-12-04
    supports: "Data exports for individual users on Free, Pro, Max and Ultra plans include conversation data and the account's user data, but not the original files uploaded; exports list artifacts as links; run from Settings > Privacy on the web app or Claude Desktop (not from iOS or Android) with Export data; a download link arrives by email, expires 24 hours after it's created and may work only once; Team and Enterprise members can export their own chats once an owner turns it on."
    quote: "Individual Claude users can export user information and chat history from Settings > Privacy on the web app or Claude Desktop."
  - title: "Claude Help Center: Share and unshare chats"
    url: "https://support.claude.com/en/articles/10593882-share-and-unshare-chats"
    checked: 2026-12-04
    supports: "Share in the upper right corner of a chat (or the arrow next to the title, then Share session or Share chat) creates a snapshot link; the snapshot holds the messages sent before sharing, including artifacts; later messages stay private unless the snapshot is updated; an attached file isn't included; raw MCP tool data stays hidden."
  - title: "Claude Help Center: Public links for shared chats"
    url: "https://support.claude.com/en/articles/16762437-public-links-for-shared-chats"
    checked: 2026-12-04
    supports: "A public link shares a view-only snapshot that anyone with the link can open without a Claude account; available on Free, Pro, Max and Ultra; viewers can't continue the chat; anyone who can view the page can copy, screenshot or repost what's in it."
    quote: "Anyone who can view the page can copy, screenshot, or repost what's in it."
  - title: "Claude Help Center: Share a chat with specific people"
    url: "https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people"
    checked: 2026-12-04
    supports: "Sharing with specific people by email is available on all plans; invited people see a view-only snapshot and can't reply, copy it into their own account or continue the conversation; Update shared chat replaces the snapshot with the current one."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-04
    supports: "Copy the chat as Markdown (⌥⇧⌘C: each message of yours under a bold You: and each answer under Claude:, as written, fences and languages kept, a blank line between all of them, pastes well into a note or a GitHub issue; [image] and [file: name] after the message's text; a message with no answer has no Claude part; a streaming answer has its text so far; the footer says Copied for a moment; nothing kept, made from the chat in memory, pasteboard only; Cyrillic layouts follow the C key's place); the right-click menu of an answer has Copy chat as Markdown in a group of its own below the quick actions; the queue (Copy chat as Markdown leaves queued messages out); ⇧⌘C copies the answer in view once scrolled up, else the latest complete answer, like the answer's Copy button; code blocks have Copy; the edge handles' Copy for your message in view (the bubble lights for a moment) and for the answer at the view's bottom edge while its footer is out of sight, also while it streams; no backups or exports; incognito and when a chat ends; Install requirements."
    quote: "Nothing is kept: the copy is made from the chat in memory and goes only to the pasteboard."
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-04
    supports: "26.11.1 'Copy the chat as Markdown' (⌥⇧⌘C, You: and Claude:, a block left open by a stopped or unfinished answer is closed, [image] and [file: name], nothing written anywhere but the pasteboard, Copied in the footer) and 'Tables in answers' (Copy and ⌘⇧C still copy the Markdown source); 26.11.2 'Edge pills click … copy your own messages; the copied message lights up'."
related:
  - /use-cases/claude-code-floating-window/
  - /use-cases/claude-code-incognito/
  - /blog/claude-shortcut-mac/
  - /
---

There's no single Claude copy conversation button: what you get depends on where you chat. In Claude Code, `/export` saves the whole conversation as plain text and `/copy` takes one response. In the Claude app, Anthropic's help pages describe a share link and a data export of your whole history, and no button that copies a chat. In cl_quick, ⌥⇧⌘C copies the open chat as Markdown. Anthropic's pages were read on 4 December 2026.

## Copy a conversation in Claude Code

Anthropic's commands page has two commands for this, and they do different jobs.

| Command | What it does |
|---|---|
| `/copy` | Copies the last response to the clipboard |
| `/copy 2` | Copies the second-to-last response; any number counts back from the latest |
| `/export` | Opens a dialog: copy the conversation to the clipboard, or save it to a file |
| `/export notes.txt` | Writes the conversation as plain text straight to that file |

If a response has code blocks or blockquotes, `/copy` shows a picker first, where you take a single block or the whole response. Press `w` there to write the selection to a file instead; the page says that's useful over SSH. `/export` with a filename won't overwrite anything: on v2.1.327 or later it refuses a name that already exists.

The page calls the export plain text. It doesn't say whether headings and code fences survive, so look at one file before you rely on it.

In the VS Code extension, hover over a response and click **Copy response**, or choose **Export session** in the Context section, which does what `/export` does. Anthropic's VS Code page says Copy response and `/copy` give you the response as Claude wrote it.

## Claude copy conversation in the Claude app

Anthropic's help pages give two routes in the Claude app, and neither is a copy button.

**Share.** Click Share in the upper right corner of a chat, or the arrow next to its title and then Share session or Share chat. That makes a snapshot of every message sent so far, artifacts included. Attached files stay out, and so does the raw data from MCP tool calls. Anything you send later stays private until you update the snapshot. A public link (Free, Pro, Max and Ultra plans) opens for anyone who has it, no Claude account needed, and Anthropic's page warns that anyone who can view it can copy, screenshot or repost it. You can also share with specific people by email, on every plan; they get a view-only snapshot and can't continue the chat or copy it into their own account.

**Export.** To export a Claude conversation, you export everything. Individual users on Free, Pro, Max and Ultra plans go to Settings > Privacy on the web app or Claude Desktop and click Export data. It can't be run from the iOS or Android app. The export holds your conversation data and account data, lists artifacts as links, and leaves out the original files you uploaded. A download link comes by email; it expires 24 hours after it's created and may work only once. On Team and Enterprise plans you can export your own chats once an owner turns that on.

For one conversation you want in a note today, that's a lot: everything, by email, on a link that lasts a day. A share link is lighter, but it's a page on Anthropic's side, not text you keep. Anthropic's pages on sharing and export don't mention a button that copies a whole chat or a single message, so this page doesn't claim one either way.

## Copy a Claude chat as Markdown with cl_quick

cl_quick is a free macOS menu bar app by n-uf. A shortcut opens a floating chat over any app, answered by your own Claude Code on the profile's account in use, so every chat counts against that account's limits. It's independent and not affiliated with Anthropic. The [Claude Code floating window](/use-cases/claude-code-floating-window/) page covers the chat as a whole.

⌥⇧⌘C copies the whole open chat: each message of yours under a bold **You:**, each answer under **Claude:**, and a blank line between all of them. Answers go in as they were written, so headings, lists and code blocks keep their fences and languages. A code block left open by a stopped answer is closed. The result pastes cleanly into a note or a GitHub issue.

![cl_quick chat with a code block and Copy buttons](/img/qc-answer.webp "cl_quick's chat window, drawn from sample data: a code block with its Copy button, and under the answer Copy, Ask again, Read aloud and the answered-by line.")

Copied with ⌥⇧⌘C, the chat in that picture comes out like this:

````markdown
**You:**

How do I find which process is using port 3000 on macOS?

**Claude:**

Use `lsof`:

```zsh
lsof -nP -iTCP:3000 -sTCP:LISTEN
```

The **PID** column is the process. Stop it with `kill <PID>`.

- `-nP` keeps addresses and ports as numbers, which is faster.
- `-sTCP:LISTEN` shows only the server, not its clients.
````

It's in an answer's right-click menu too: **Copy chat as Markdown** sits in a group of its own, below Explain, Shorter and Ask about this. On a keyboard layout whose letters aren't Latin, such as Cyrillic, ⌥⇧⌘C follows the place of the C key.

Some things don't come through as they are:

- **Pictures and files.** A picture is `[image]` and a file is `[file: name]`, after the text of its message. The content isn't copied. {{live:/blog/claude-paste-image-mac/}}Attaching them again is covered in [Claude paste image on a Mac](/blog/claude-paste-image-mac/).{{/live}}
- **A failed message** has no Claude part. An answer still streaming goes in with the text so far.
- **Queued messages** are left out. {{live:/blog/claude-queue-messages/}}The page on [Claude queue messages](/blog/claude-queue-messages/) explains the queue.{{/live}}

The answer's footer says "Copied" for a moment, as it does for a single answer. Nothing is kept: the copy is made from the chat in memory and goes only to the pasteboard. cl_quick has no export and no backups, so this copy is the way to keep a chat.

## Copy one answer, or one of your own messages

You don't need the whole chat every time. Each answer has a Copy button in its footer, and every code block has its own. ⇧⌘C does it from the keyboard: it copies the answer in view once you've scrolled up, otherwise the latest complete answer. A table copies as its Markdown source, not as the grid you see.

The two thin pills at the edges of the answers have Copy as well. Rest the pointer on the right one and its stack offers Copy for your own message in view; the copied message lights up for a moment. The left one's stack has Copy for the answer at the bottom edge of the view while that answer's footer is out of sight. It works while the answer streams, and takes the text so far.

## Claude copy conversation, side by side

| You want | Use | What you get |
|---|---|---|
| A whole Claude Code conversation in a file | `/export notes.txt` | Plain text, written where you say |
| One Claude Code response | `/copy`, or Copy response in VS Code | The response as Claude wrote it; add a number to `/copy` for an earlier one |
| A Claude app chat to show someone | Share | A view-only snapshot that nobody can continue |
| Everything you've said to Claude | Export data in Settings > Privacy | An emailed link, valid 24 hours |
| A cl_quick side chat, as notes | ⌥⇧⌘C | Markdown on the pasteboard, nothing saved |

The cl_quick row has a deadline. Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account. A chat ends after 15 minutes idle, on New chat, on another profile or account, if `claude` crashes, or when cl_quick quits, and then there's nothing left to copy. Press ⌥⇧⌘C before you start a new chat or leave it for long. What that incognito covers is on [Claude Code in incognito](/use-cases/claude-code-incognito/).

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. [The install page](/install/) has the steps, and the [FAQ](/faq/) has short answers.
