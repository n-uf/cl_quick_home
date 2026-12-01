---
title: "Claude incognito chat disappeared: can you get it back?"
description: "Claude incognito chat disappeared? Anthropic's help page says a closed one can't be reopened or saved to history. What to copy first, and how to exit."
h1: "Claude incognito chat disappeared: why it's gone and what to save next time"
mainKeyword: "claude incognito chat disappeared"
kind: how-to
draft: true
published: 2026-12-24
updated: 2026-12-24
author: n-uf
takeaways:
  - "Anthropic's help page says a closed incognito chat can't be reopened, and that an incognito chat can't be converted to a regular chat or saved to your history."
  - "Closing is the exit: you click the x in the upper right corner of the incognito chat. Anthropic's page says to save anything important before you do."
  - "The page says incognito chats are retained for 30 days by default, but it describes no way to ask for a closed chat back."
  - "A regular chat that's missing may have been deleted: Anthropic's page says a deleted chat leaves your history at once and is deleted from its back-end systems within 30 days."
  - "In cl_quick, an independent Mac app, quick chats are incognito too; ⌥⇧⌘C copies the whole open chat as Markdown before it ends."
faq:
  - q: "Can I get a closed Claude incognito chat back?"
    a: "No, going by Anthropic's help page. It says that once closed, incognito chats cannot be reopened, and it tells you to save anything important before you end the session. The page describes no restore request. Anthropic still retains the chat for 30 days by default, but that isn't a way back to it."
  - q: "Can I turn a Claude incognito chat into a regular one?"
    a: "No. Anthropic's help page says that once you start an incognito chat, it can't be converted to a regular chat or saved to your history. If you want Claude to skip memory but keep the chat, turn off Memory in the plus menu before your first message instead. That chat stays in your history."
  - q: "How do I get out of incognito mode in Claude?"
    a: "Close the incognito chat with the x in its upper right corner. Anthropic's memory article says to close your current incognito chat when you want Claude to start remembering your conversations again. Then start a new chat without clicking the ghost icon. The chat you closed can't be reopened, so copy anything you need first."
  - q: "Why is a normal Claude chat missing from my history?"
    a: "It may have been deleted. Anthropic's page on deleting chats says a deleted conversation is removed from your history immediately and from its back-end systems within 30 days. Look in the left sidebar or under Chats and tasks on claude.ai. If it was in a project, Claude's chat search finds it only from inside that project."
sources:
  - title: "Claude Help Center: Use incognito chats"
    url: "https://support.claude.com/en/articles/12260368-use-incognito-chats"
    checked: 2026-11-30
    supports: "Incognito chats are temporary conversations not saved to chat history or memory; all plans; retained for either 30 days (default) or longer under an organization's custom data retention setting (Enterprise); Team and Enterprise: organizational data exports for account Owners, 30 days for safety or longer under the organization's policy, Compliance API; the ghost icon and the 'Incognito chat' label; the 'x' in the upper right closes the chat; once closed they cannot be reopened and the page says to save important information first; cannot be converted to a regular chat or saved to history; not available in projects; memory-off alternative that keeps the chat in history; Claude won't pull information from incognito chats when searching previous conversations; the note that with the new Claude experience Claude can't create files or run code in incognito chats. Marked 'Updated this week' when re-read on 2026-11-30 (it now also mentions the monthly recap); the whole page was read. The page names no export or save button for an incognito chat and no way to ask for a closed one back."
  - title: "Claude Help Center: Use Claude's chat search and memory to build on previous context"
    url: "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context"
    checked: 2026-11-30
    supports: "Close your current incognito chat when you're ready for Claude to start remembering your conversations again; the 'Memory' option doesn't appear in incognito chats; searching past chats is on paid plans (Pro, Max, Ultra, Team, Enterprise), covers all chats outside projects and, within each project, that project's conversations; Claude won't pull information from incognito chats when searching. Marked 'Updated this week' when re-read on 2026-11-30."
  - title: "Claude Help Center: Delete or rename a conversation"
    url: "https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation"
    checked: 2026-11-30
    supports: "Find a conversation in the left sidebar or under 'Chats and tasks'; a deleted conversation is removed from your conversation history immediately and deleted from Anthropic's back-end systems within 30 days. The page mentions no undo. Marked 'Updated over a week ago' when re-read on 2026-11-30."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Quick chats are incognito (the exact sentence); a chat lives only in the running claude and ends after 15 minutes idle, on New chat (⌘N), on another profile or account, if claude crashes, or when cl_quick quits; the window says 'This chat ended after 15 minutes idle. Nothing was saved.' and the next message starts a new chat; ⌥⇧⌘C copies the whole open chat as Markdown (**You:** and **Claude:**, [image] and [file: name]), nothing kept, to the pasteboard only; ⇧⌘C and the Copy button copy one answer. Source copy: sources/README-v26.11.2.md, the README at the v26.11.2 tag."
related:
  - /blog/claude-incognito-chats/
  - /use-cases/claude-code-incognito/
  - /blog/claude-shortcut-mac/
  - /
---

If your Claude incognito chat disappeared after you closed it, it can't be brought back. Anthropic's help page says that once an incognito chat is closed, it can't be reopened. It also says an incognito chat can't be converted to a regular chat or saved to your history. So an empty spot in the sidebar where the chat used to be is how the feature works, not a fault. This page covers what to copy before you close one, how to leave incognito on purpose, and what to check when the missing chat wasn't incognito at all. Anthropic's pages were read on 30 November 2026.

## Can you recover a Claude incognito chat?

Not by any route Anthropic documents. The help page puts it in one line: "Once closed, incognito chats cannot be reopened." The next sentence tells you to save any important information before you end the session.

Here is what the page says about each thing you might try.

| You want to | What Anthropic's page says |
|---|---|
| Reopen a closed incognito chat | You can't |
| Turn it into a regular chat | You can't: it can't be converted or saved to your history |
| Find it in your chat history | It was never saved there |
| Find it by asking Claude to search old chats | Claude won't pull information from incognito chats when searching |
| Keep the chat but skip memory | Don't use incognito: turn off Memory in the "+" menu before your first message |
| Start incognito inside a project | Not available: there's no ghost icon in a project |

The page doesn't say what happens if the tab reloads or the connection drops mid-chat. It only describes closing the chat with the x.

## Does Anthropic still have a closed chat?

For a while, yes, but that isn't a way to get it back. The page says that while incognito chats aren't saved to your chat history, "they are retained for either 30 days (default)", or longer under an organization's custom data retention setting, which it lists for Enterprise plans.

On Team and Enterprise plans, incognito chats are also included in the organizational data exports that account Owners can run, and in the Compliance API on Enterprise. Those are admin tools. The page doesn't offer either as a way for you to get a closed chat back, and it has no request form. Who can see an incognito chat, and for how long, is covered on the [are Claude incognito chats private](/blog/claude-incognito-chats/) page.

## How to exit incognito in Claude

Leaving incognito and ending the chat are the same click. To start one, the page says, you click the ghost icon in the upper right corner of a new chat outside a project, and a black border and an "Incognito chat" label appear in the upper left corner. To finish, you click the "x" in the upper right corner. Anthropic's memory article says the same from the other side: close your current incognito chat when you want Claude to start remembering your conversations again.

There's no switch that turns an open incognito chat back into a normal one. Close it, then start a new chat without clicking the ghost icon.

One more line from the page: if you have the new Claude experience, Claude can't create files or run code in incognito chats. So you can't ask Claude to make you a file of the conversation before you close it.

## What to save before you close an incognito chat

Anthropic's page names no export button and no save option for an incognito chat. That leaves copying by hand: select what matters and paste it into a note before you click the x. In a long chat, copy as you go.

If all you wanted was for Claude to ignore your memory in one conversation, you may not need incognito. The page describes a second option: turn off "Memory" in the "+" menu before you send your first message. Claude won't use or add to memory in that chat, but the chat stays in your history, and Claude can still find it when you search past chats from other conversations. Pick that when you might want the chat later. The memory article adds that the "Memory" option doesn't appear inside incognito chats.

## Claude incognito chat disappeared, or just a regular chat?

If you never clicked the ghost icon, check these in order. They come from Anthropic's pages on deleting chats and on chat search.

1. **Look in the sidebar.** On claude.ai, find the conversation in the left sidebar, or click "Chats and tasks" for your full chat history.
2. **Was it deleted?** Anthropic's page says a deleted conversation is removed from your history immediately and deleted from its back-end systems within 30 days. The page mentions no undo.
3. **Was it in a project?** The memory article says chat search covers a project's conversations only from within that project. Open the project and search there.
4. **Ask Claude to find it.** Searching past chats is on paid plans (Pro, Max, Ultra, Team and Enterprise): you ask Claude about what you discussed, and it searches your chats. It won't find incognito ones.
5. **Was it incognito after all?** If the chat never appeared in your history and the window had a black border, it was, and the sections above apply.

## A cl_quick chat that vanished

cl_quick is a free macOS menu bar app by n-uf, independent and not affiliated with Anthropic. It opens a floating chat on a shortcut, answered by your own Claude Code on the profile's account in use, so the chat counts against that account's limits. Its README puts the rule in one sentence: **Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account.** That's cl_quick's own incognito, not Anthropic's, and an ended chat can't be reopened either.

A chat lives only in the running `claude`, so it ends after 15 minutes idle, on New chat, on another profile or account, or when cl_quick quits; the [FAQ](/faq/#incognito) lists every case. The [Claude Code in incognito](/use-cases/claude-code-incognito/) page explains how it differs from Anthropic's incognito chats.

To keep a chat, copy it while it's open. **⌥⇧⌘C** copies the whole chat as Markdown: each of your messages under a bold **You:**, each answer under **Claude:**, with headings, lists and code blocks as written. A picture shows as `[image]` and a file as `[file: name]`, so it pastes cleanly into a note or a GitHub issue. The copy is made from the chat in memory and goes only to the pasteboard; nothing is kept. ⇧⌘C, or the Copy button under an answer, copies a single answer. The [Claude desktop shortcut Mac](/blog/claude-shortcut-mac/) page has the keys that open the chat.

## Which route fits when a chat can vanish

For a chat in the Claude app you may want back, skip incognito and turn off Memory for that chat. For one you want gone, use the ghost icon, and copy out what you'll need before you click the x. For a quick Claude Code question over another app, cl_quick's chat is incognito by design, so press ⌥⇧⌘C before you step away. [The install page](/install/) has the steps, the [FAQ](/faq/) answers what cl_quick keeps and sends, and the home page shows the [Claude quick chat](/) on one screen.
