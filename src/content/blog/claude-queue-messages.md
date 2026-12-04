---
title: "Claude queue messages: send the next one while it answers"
description: "Claude queue messages: Claude Code queues what you type while it works, and cl_quick tags it Queued and sends it when the answer before it ends."
h1: "Claude queue messages in Claude Code, Claude Desktop and cl_quick, compared"
mainKeyword: "claude queue messages"
kind: how-to
draft: false
published: 2026-12-04
updated: 2026-12-04
author: n-uf
takeaways:
  - "In Claude Code, you type a message and press Enter while Claude is working, and Claude Code queues it instead of interrupting the turn. Queued messages show in gray until Claude starts on them."
  - "A queued Claude Code message reaches Claude as soon as the running tool calls finish, within the same turn, or goes out when the turn ends. Ctrl+Enter sends it now, Esc interrupts the turn, and Up takes it back."
  - "In Claude Desktop's Code tab, Anthropic's page says to type a correction and press Enter to send it without stopping the running action. For chats in the Claude app, Anthropic's help pages don't describe a queue."
  - "cl_quick, an independent Mac app, queues too: the message shows at once as your bubble tagged Queued, with a ✕ to take it back, and is asked when the answer before it ends. After a failure the bubbles say Held until you send or Retry."
faq:
  - q: "Can I send a message while Claude is still answering in the Claude app?"
    a: "Anthropic's help pages don't say how the Claude app handles a message typed mid-answer. Its page on the combined chat and Cowork experience says only that you can stop or redirect Claude while it works. Claude Code is documented: Enter while Claude works queues the message instead of interrupting the turn."
  - q: "How do I take back a queued message in Claude Code?"
    a: "Press Up from the first line of the input box. Claude Code removes the queued messages and commands from the queue and puts them in the input box, one per line, ahead of any text you had typed. Edit and press Enter to queue them again as one entry, or clear the box to drop them."
  - q: "How do I send a queued Claude Code message right away?"
    a: "Press Ctrl+Enter, or Ctrl+X Ctrl+S in a terminal that doesn't report extended keys. Your queued messages go out right away, with any draft queued behind them. Anthropic's docs say it needs Claude Code v2.1.275 or later. Esc is the other way: it interrupts the turn, and Claude Code then sends what you queued."
  - q: "What does Held mean next to a queued message in cl_quick?"
    a: "The queue has stopped because the next message would meet the same failure again, such as Claude Code missing or not signed in, a crash, a chat that grew too long, or a chat that moved to another profile or account. Press Return, even in an empty field, or Retry to let it go."
  - q: "Does cl_quick keep its queue when I hide the window?"
    a: "Yes. Hiding the panel keeps the queued messages, and they're asked in turn as before. ⌘N throws the queue away along with the chat. Nothing of the queue is written to disk. A queued bubble's ✕ takes one message back out, and its text returns to the field when the field is empty."
sources:
  - title: "Claude Code docs: Interactive mode"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-12-04
    supports: "Queue messages while Claude works: Enter while Claude is working queues the message instead of interrupting the turn, and the queued entries are listed until sent; ! shell commands and most commands queue too, apart from commands such as /status that run at once; sent and queued messages show in gray until Claude starts responding to them; a message queued during tool calls reaches Claude as soon as they finish, within the same turn, and messages still queued at the end of the turn go out in the order typed; commands and shell commands are held until the turn ends and run one at a time; Ctrl+Enter (Ctrl+X Ctrl+S in any terminal, v2.1.275 or later) sends queued messages and the draft right away, moving background-capable work to the background or else interrupting the turn; Esc interrupts the turn without submitting the draft and sends what was queued; /model, /effort and /fast run as soon as sent; Up from the first line takes the queue back into the input box. Side questions with /btw: available while Claude is working, runs independently without interrupting the main turn, sees the conversation except the reply still being written, no tool access, never enters the conversation history."
    quote: "Type a message and press Enter while Claude is working."
  - title: "Claude Code docs: Customize keyboard shortcuts"
    url: "https://code.claude.com/docs/en/keybindings"
    checked: 2026-12-04
    supports: "chat:queueSubmit (Ctrl+X Enter) submits the message marked to wait its turn: while Claude is working, Claude Code queues it and never interrupts the turn; chat:sendNow (Ctrl+Enter, Ctrl+X Ctrl+S) sends queued messages and the draft right away."
  - title: "Claude Code docs: Use Claude Code Desktop"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-12-04
    supports: "In the Code tab you can redirect Claude at any point: click the stop button to interrupt immediately, or type a correction and press Enter to send it without stopping the running action; Claude reads the correction as soon as the current action completes. Cmd+; (macOS) or /btw opens a side chat that can read the main thread up to that point; its answers aren't added to the main conversation automatically."
    quote: "type a correction and press Enter to send it without stopping the running action"
  - title: "Claude Code docs: Use Claude Code in VS Code"
    url: "https://code.claude.com/docs/en/vs-code"
    checked: 2026-12-04
    supports: "Screen reader support: when you send a message while Claude is working, the extension announces 'Message queued.' for that message."
  - title: "Claude Help Center: Claude Cowork and chat are one Claude"
    url: "https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude"
    checked: 2026-12-04
    supports: "In the new Claude experience (chat and Cowork in one conversation, rolling out gradually), you can stop or redirect Claude while it works, and a task started at your desk can be redirected from Claude Mobile. The page doesn't describe a queue or what happens to a message sent while an answer streams."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-04
    supports: "The chat ▸ Send at any time (Return always takes the field at once; while an answer runs the message is queued, a small muted Queued under the bubble with a ✕ that takes it back out, its text returning to the field when the field is empty; asked one by one, oldest first, each as soon as the answer before it has ended, finished, stopped or failed; the same for a message whose pictures or files are still being read, for Explain and Shorter on a selection, and for a full limit; after a failure the next message would meet again, a crash, a chat that got too long, or a moved chat the bubbles say 'Held · send or Retry to go on', the failed answer stays on screen, a Return (an empty field too) or Retry lets it go, typing or reopening the panel does not; ⌘N throws the queue away, hiding keeps it; Stop stays beside Send; Find in chat and Copy chat as Markdown leave queued messages out; nothing written to disk); the intro (your own Claude Code on the profile's account in use, quick chats incognito); What it keeps, and what it sends (Claude Code's two web tools while Links and search is on, no file tools); Install requirements."
    quote: "The queued messages are asked one by one, oldest first"
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-04
    supports: "26.11.2 'Send the next message right away': Return no longer waits for the answer; the message is in the chat as your bubble at once, tagged Queued (with a ✕ to take it back out) while an answer runs, and is asked as soon as the answer before it ends, finished, stopped or failed; the same for a message whose pictures are still being read, for Explain and Shorter, and for a full limit; ⌘N drops the queue; Stop stays beside Send."
related:
  - /use-cases/claude-code-floating-window/
  - /use-cases/claude-code-incognito/
  - /faq/
---

Claude queue messages behaviour is documented for Claude Code: type your next message while Claude is working, press Enter, and Claude Code queues it instead of interrupting the turn. cl_quick queues in its chat too. Return always takes the field, the message shows at once as your bubble tagged "Queued", and it's asked when the answer before it ends. For chats in the Claude app, Anthropic's help pages don't say. Anthropic's pages were read on 4 December 2026.

## Claude Code queue messages, as Anthropic documents them

Press Enter on a message while Claude is working. Claude Code lists it in the conversation until it's sent, and shows it in gray until Claude starts responding to it, so you can see which messages Claude hasn't reached yet. `!` shell commands and most commands queue too. A few run as soon as you send them: `/status`, for one, and `/model`, `/effort` and `/fast`.

When a queued entry goes depends on what it is.

| What you queued | When it reaches Claude |
|---|---|
| A message, while Claude runs tool calls | As soon as those tool calls finish, within the same turn |
| A message still queued when the turn ends | Without another key press, in the order you typed them |
| A command or `!` shell command | Held until the turn ends, then run one at a time, in order |

You can change that from the keyboard.

- **Ctrl+Enter** sends your queued messages, and your draft behind them, right away. It needs Claude Code v2.1.275 or later. In a terminal that doesn't report extended keys, Ctrl+Enter arrives as plain Enter; Ctrl+X Ctrl+S works in any terminal. If Claude is running work that can move to the background, that work moves and Claude reads your messages in the same turn. Otherwise Claude Code interrupts the turn and sends them next.
- **Esc** interrupts the turn without submitting your draft. Claude Code keeps what you queued and sends it right away.
- **Up**, from the first line of the input box, takes the queue back into the box, one message per line, ahead of anything you'd typed. Edit and press Enter to queue it again as one entry, or clear the box to drop it.

There's a binding for the careful case as well. `chat:queueSubmit`, Ctrl+X Enter by default, submits a message marked to take its turn: while Claude works, it's queued and never interrupts.

## A side question that doesn't touch the queue

Sometimes you don't want to steer the task at all, only ask something. Claude Code's `/btw` is available while Claude is working. Anthropic's page says the side question runs on its own without interrupting the main turn, sees the conversation so far except the reply Claude is still writing, has no tools, and never enters the conversation history. In Claude Desktop's Code tab, Cmd+; or `/btw` opens a side chat that reads the main thread up to that point. The tab's other keys are on [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/).

## Claude Desktop's Code tab and VS Code

Anthropic's Desktop page puts it in one sentence: you can redirect Claude at any point, by clicking the stop button to interrupt at once, or by typing a correction and pressing Enter to send it without stopping the running action. Claude reads the correction as soon as the current action completes and adjusts before its next step.

That page doesn't use the word queue. The VS Code page does, in its screen reader notes: when you send a message while Claude is working, the extension announces "Message queued."

## Can you send a message while Claude is responding in the Claude app?

Anthropic's help pages don't say what the Claude app does with a message you type while an answer streams. The closest is the page on the new Claude experience, which merges chat and Cowork into one conversation and is rolling out gradually: it says you can stop or redirect Claude while it works, and redirect a task from Claude Mobile. It doesn't say how, or whether a message sent mid-answer is queued. Without a source, this page makes no claim about the app's behaviour.

## Claude queue messages in cl_quick

cl_quick is a free macOS menu bar app by n-uf, independent and not affiliated with Anthropic. A shortcut opens a floating chat over any app, answered by your own Claude Code on the profile's account in use, so every chat counts against that account's limits. The [Claude Code floating window](/use-cases/claude-code-floating-window/) page covers the chat as a whole.

Return always takes the field at once, and your message is in the chat as a bubble. If an answer is running, a small muted "Queued" sits under the bubble, with a ✕ that takes the message back out. Its text returns to the field when the field is empty.

Queued messages are asked one by one, oldest first, each as soon as the answer before it has ended. How that answer ended doesn't matter: it finished, you pressed Stop, or it failed. Stop stays beside Send while an answer runs, so stopping an answer also moves the queue along. The same rule covers a message whose pictures or files are still being read (it goes once they're in and it's its turn), and Explain and Shorter on a selection, which are queued like a sent message. With a full limit, the queue holds and goes when the limit lets it.

### When the queue says Held

The queue doesn't go on by itself after a failure the next message would meet again: Claude Code missing or not signed in, a crash, a chat that grew too long, or a chat that moved to another profile or account or whose profile was removed. The bubbles then say "Held · send or Retry to go on", and the failed answer stays on screen.

A Return lets the queue go, even in an empty field, and so does Retry. Typing doesn't, and neither does reopening the panel.

### What ends the queue

⌘N throws the queue away with the chat. Hiding the panel keeps it. Nothing of it is written to disk. Find in chat and Copy chat as Markdown (⌥⇧⌘C) both leave queued messages out. {{live:/blog/claude-copy-conversation/}}How that copy works, and the other ways to [copy a Claude conversation](/blog/claude-copy-conversation/), has its own page.{{/live}}

## Claude queue messages in Claude Code and cl_quick, side by side

| | Claude Code | cl_quick |
|---|---|---|
| Send while it works | Enter | Return |
| How a queued message looks | Gray in the conversation | Your bubble with a muted "Queued" under it |
| When it goes | After the running tool calls, or when the turn ends | When the answer before it ends: finished, stopped or failed |
| Take it back | Up from the first line of the input box | The ✕ on the bubble |
| Send it now | Ctrl+Enter, or Esc to interrupt | Stop the answer, and the queue goes on |
| After a failure | Anthropic's page doesn't say | "Held · send or Retry to go on" |

They aren't the same kind of tool, so the table isn't a score. Claude Code works in your project with its tools, and a queued message can steer it in the middle of a turn. cl_quick's Claude Code can't open your files or run commands; with Links and search on it has only the two web tools. So a queued message there simply goes after the answer before it.

For a long task in a project, queue your next thought in Claude Code, and press Ctrl+Enter if it can't hold. For a quick question while another answer is still streaming, cl_quick's Return does it without a terminal tab. Quick chats there are incognito: nothing is saved on this Mac, and your messages still go to Anthropic under the profile's account. The [Claude Code in incognito](/use-cases/claude-code-incognito/) page has the details.

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. [The install page](/install/) has the steps, and the [FAQ](/faq/) has short answers.
