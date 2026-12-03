---
title: "Claude Code permission request: how to answer it"
description: "A Claude Code permission request, explained: the prompt's choices, permission modes, allow rules, agent view and answering from another device."
h1: "Claude Code permission requests: what each answer does, and where else you can give it"
mainKeyword: "claude code permission request"
kind: how-to
draft: false
published: 2026-12-03
updated: 2026-12-03
author: n-uf
takeaways:
  - "A Claude Code permission request is the prompt Claude Code shows before an action it needs your OK for. In Manual mode that means most file edits, shell commands and web requests; file reads inside your working directories don't ask."
  - "The prompt's choices are Yes, Yes and don't ask again, No and, on some Bash prompts, Yes and switch to auto mode. Tab adds a note to Claude on most prompts, and Esc cancels."
  - "Modes change how often it asks: Shift+Tab switches them in the terminal, and Desktop has a mode selector. Rules in /permissions are checked deny first, then ask, then allow."
  - "In agent view (claude agents) a session that needs a permission decision shows as Needs input. A reply typed in the peek panel doesn't answer a permission prompt: attach to the session with the right arrow and answer it there."
  - "Anthropic documents two ways to answer from another device: Remote Control, which forwards permission prompts to claude.ai/code or the Claude mobile app, and channel servers that declare permission relay."
faq:
  - q: "What does \"Yes, and don't ask again\" save?"
    a: "For a Bash command or a WebFetch domain, a rule in .claude/settings.local.json at the root of your git repository, which later sessions there use too. A file-edit approval isn't saved to the file: it lasts until the session ends. Some prompts offer only a one-time Yes; then add the rule yourself in /permissions."
  - q: "Can I add a note when I answer a permission request?"
    a: "On most prompts, yes. Move to Yes or No, press Tab to open a comment field, type the note and press Enter. On Yes, Claude Code runs the action, then sends your note after the result. On No, the note goes to Claude as the reason and Claude carries on. WebFetch and browser prompts have no comment field."
  - q: "Why does Claude Code still ask for something I allowed?"
    a: "Usually because an ask rule matches too. Anthropic's docs say rules are checked deny first, then ask, then allow, so a matching ask rule prompts even when a more specific allow rule also matches. Some actions, such as a recognized rm of a critical path, are never auto-approved in any mode. Run /permissions to see your rules."
  - q: "What happens if nobody answers a permission request?"
    a: "The session pauses until you answer, Anthropic's docs say, and Remote Control keeps forwarded permission prompts open until you do. For unattended runs, set permissions.denyInsteadOfPrompting to true in your user or managed settings, and calls that would prompt are denied instead. The dontAsk mode also denies anything that would have prompted."
  - q: "Can I answer a permission prompt from agent view's reply box?"
    a: "No. Anthropic's agent view page says that for a permission prompt, or another dialog such as a sandbox prompt, replying in the peek panel doesn't answer it. Attach to the session with the right arrow while the reply input is empty, then answer in the session itself. Plain questions from Claude can be answered from the panel."
sources:
  - title: "Claude Code docs: Configure permissions"
    url: "https://code.claude.com/docs/en/permissions"
    checked: 2026-12-03
    supports: "The tiered permission system and which tool types ask in Manual mode (read-only, Bash, file modification, WebFetch, WebSearch) with the 'don't ask again' behaviour of each; the example Bash prompt with four options (Yes; Yes, and don't ask again for: npm test *; Yes, and switch to auto mode; No) and a footer of Esc to cancel and Tab to amend, from the page's own image description; the third option doesn't appear on every prompt; saved rules go to .claude/settings.local.json at the repository root; a file-modification approval isn't saved to the file and lasts until session end; some prompts offer only a one-time approval, when the prompt can't show everything a saved rule would allow; adding a comment with Tab, and how Yes and No deliver it; No without a comment on a main-conversation prompt stops the turn; /permissions lists rules and their settings files; allow, ask and deny rules and the order deny, ask, allow; an allow rule can't carve an exception out of a deny rule; a matching ask rule prompts even when a more specific allow rule matches; permission modes table; permissions.denyInsteadOfPrompting in user or managed settings; rule example Bash(npm run *)."
    quote: "A permission prompt shows what Claude is about to do, followed by your options."
  - title: "Claude Code docs: Choose a permission mode"
    url: "https://code.claude.com/docs/en/permission-modes"
    checked: 2026-12-03
    supports: "Switch permission modes with Shift+Tab in the CLI, the mode indicator in VS Code, the mode selector in Desktop; the modes table (default, labeled Manual; acceptEdits; plan; auto; dontAsk; bypassPermissions) and what runs without asking in each; manual is an alias for default; with Claude Code v2.1.283 or later auto mode is the built-in starting mode for interactive terminal and VS Code sessions, and a session that would start in auto starts in Manual when auto isn't available; Yes, and switch to auto mode is added to Bash prompts in Manual and acceptEdits when auto mode is available; actions no mode auto-approves (explicit ask rules, recognized rm and rmdir critical-path removals, among others); bypassPermissions only for isolated containers and VMs."
  - title: "Claude Code docs: Manage multiple agents with agent view"
    url: "https://code.claude.com/docs/en/agent-view"
    checked: 2026-12-03
    supports: "claude agents opens agent view, in research preview; sessions grouped by state, the ones that need you at the top; the Needs input state (yellow) covers a question, a permission decision or another prompt only you can answer; interactive sessions open in other terminals don't appear until backgrounded (/bg or the left arrow on an empty prompt); Space opens the peek panel, which shows the exact question; for a permission prompt or another dialog replying doesn't answer it, and you attach with the right arrow while the reply input is empty; hold-mode voice dictation works in the reply input."
    quote: "To answer the dialog, attach with → while the reply input is empty"
  - title: "Claude Code docs: Continue local sessions from any device with Remote Control"
    url: "https://code.claude.com/docs/en/remote-control"
    checked: 2026-12-03
    supports: "Remote Control connects claude.ai/code or the Claude app for iOS and Android to a session running on your machine, which keeps running locally; started with claude remote-control, claude --remote-control or /remote-control; needs a Pro, Max, Ultra, Team or Enterprise plan, a claude.ai sign-in, no API keys, and an Owner to enable it on Team and Enterprise; the /config setting Push when actions required, for permission prompts and questions; the Limitations entry that Claude Code keeps forwarded permission prompts and AskUserQuestion questions open until you answer them."
  - title: "Claude Code docs: Push events into a running session with channels"
    url: "https://code.claude.com/docs/en/channels"
    checked: 2026-12-03
    supports: "Channels are a research preview; if Claude hits a permission prompt while you're away the session pauses for your answer, and channel servers that declare the permission relay capability can forward these prompts so you can approve or deny remotely; the sender allowlist also gates permission relay, and anyone who can reply through the channel can approve or deny tool use, so only allowlist senders you trust."
    quote: "Anyone who can reply through the channel can approve or deny tool use in your session"
  - title: "Claude Code docs: Hooks reference"
    url: "https://code.claude.com/docs/en/hooks"
    checked: 2026-12-03
    supports: "PermissionRequest is a hook event that fires when a tool call needs a permission decision."
  - title: "Claude Code docs: Use Claude Code Desktop"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-12-03
    supports: "Permission modes in Desktop are switched with the mode selector in the row under the prompt box; switch to Manual to approve each change yourself; Cmd+Shift+M opens the permission mode menu in the Code tab; in Desktop, Shift+Tab doesn't cycle permission modes as it does in the terminal."
related:
  - /blog/claude-shortcut-mac/
  - /use-cases/claude-code-floating-window/
---

A Claude Code permission request is the prompt that stops Claude Code until you say yes or no. It shows what Claude is about to do, such as run a command or edit a file, and lists your options under it. How often you see one comes down to the option you pick, the session's permission mode and the rules you've saved, and you can answer it away from the terminal in two ways Anthropic documents. Everything here is from Anthropic's pages as they read on 3 December 2026. n-uf, which publishes this site, is independent and not affiliated with Anthropic.

## What a Claude Code permission request is

Claude Code has a tiered permission system. Anthropic's permissions page lists, for each kind of tool, whether Manual mode asks before the action runs:

| Tool type | Example | Asks in Manual mode? |
|---|---|---|
| Read-only | File reads, Grep | No, within the working directory and added directories |
| Bash commands | Shell execution | Yes, except a built-in set of read-only commands |
| File modification | Edit, write files | Yes, except files such as Claude Code's own plan and auto memory files |
| Web fetch | WebFetch | Yes, except a built-in set of preapproved documentation domains |
| Web search | WebSearch | Yes |

A request is Claude Code stopping at one of the "Yes" rows. The prompt's title tells you which tool it is.

## The choices in a Claude Code permission prompt

Anthropic's example is a Bash prompt for `npm test`. It shows a description, the command and the line "This command requires approval", then asks "Do you want to proceed?" with four options. A footer reads Esc to cancel, Tab to amend.

- **Yes** runs the action this once.
- **Yes, and don't ask again for** a rule, here `npm test *`, runs it and saves that rule.
- **Yes, and switch to auto mode** runs it and moves the session to auto mode. It's added to Bash prompts in Manual and acceptEdits mode, and only when auto mode is available to the session.
- **No** refuses.

What "don't ask again" keeps depends on the tool. For a Bash command or a WebFetch domain it's permanent for that repository: the rule goes to `.claude/settings.local.json` at the root of the git repository and later sessions there use it. WebSearch is saved per repository too. A file-edit approval isn't saved to that file; it lasts until the session ends.

Sometimes a prompt offers only the one-time Yes. Anthropic says that happens when the prompt can't show you everything a saved rule would allow. Approve once, or add the rule yourself in `/permissions`.

### Add a note when you answer

On most prompts you can send Claude a note with your answer. Move to Yes or No, press Tab to open a comment field, type, and press Enter. With Yes, Claude Code runs the action and sends your note after the result. With No, the note goes to Claude as the reason, and Claude keeps working. Pick No without a note on a prompt from the main conversation and Claude Code stops the turn instead. WebFetch and browser prompts don't have the field, and neither do the options that save a rule or allow the action for the rest of the session.

## Permission modes: when Claude Code asks

A permission mode sets what Claude can do without asking. In the terminal, Shift+Tab switches modes. Anthropic's page lists six:

| Mode | What runs without asking |
|---|---|
| default (Manual) | File reads in your working directories, and other actions that need no approval |
| acceptEdits | Reads, file edits and common filesystem commands such as mkdir, touch, mv and cp |
| plan | Reads, plus classifier-approved commands when auto mode is available |
| auto | Everything, with background safety checks by a classifier |
| dontAsk | Reads and pre-approved tools; anything that would prompt is denied |
| bypassPermissions | Everything, and Anthropic says it's for isolated containers and VMs only |

If a session hardly ever asks, check the mode first. With Claude Code v2.1.283 or later, auto mode is the built-in starting mode for interactive terminal and VS Code sessions. When auto mode isn't available to a session, it starts in Manual instead. Some actions are never auto-approved in any mode, including tools matched by an explicit ask rule.

In Claude Desktop's Code tab, the mode selector sits in the row under the prompt box. Anthropic's docs add that Shift+Tab doesn't cycle modes there, and that Cmd+Shift+M opens the permission mode menu. The rest of that tab's keys are on the page about the [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/).

## Fewer prompts with allow rules

`/permissions` lists every rule and the settings file it comes from. Allow rules let Claude use a tool without asking, ask rules always prompt, and deny rules refuse. Claude Code checks deny first, then ask, then allow, and the first match decides. So an allow rule can't carve an exception out of a deny rule, and an ask rule still prompts when a narrower allow rule matches. A rule is a tool name with an optional pattern, such as `Bash(npm run *)`. Anthropic's [permissions page](https://code.claude.com/docs/en/permissions) has the full syntax and the settings files, and it also covers `permissions.denyInsteadOfPrompting`, which makes unattended runs deny what would have prompted. For scripts, the hooks reference lists a `PermissionRequest` event that fires when a tool call needs a permission decision.

## How agent view shows a permission request

Run `claude agents` and Claude Code opens agent view, which Anthropic marks as a research preview. It groups background sessions by state. The one that matters here is Needs input, in yellow: Claude needs something only you can give, and Anthropic's list for it includes "a permission decision". Sessions that need you sit at the top.

Press Space on a row to open the peek panel, which shows the exact question the session is asking. For a plain question, you can type an answer or press a choice's number, then Enter. A permission prompt is different: Anthropic's page says replying doesn't answer it. Attach to the session with the right arrow while the reply input is empty, and answer the prompt there.

A session you have open in another terminal doesn't appear in agent view until you background it, with `/bg` or the left arrow on an empty prompt. For plain questions, the reply input also takes voice dictation in hold mode. {{live:/blog/claude-code-voice-input/}}The page on [Claude Code voice input](/blog/claude-code-voice-input/) covers setting it up.{{/live}} {{live:/blog/claude-speech-to-text/}}[Claude speech to text on a Mac](/blog/claude-speech-to-text/) compares it with the other ways to dictate.{{/live}}

## Answering a Claude Code permission request from another device

**Remote Control.** Anthropic's Remote Control page says it connects claude.ai/code, or the Claude app for iOS and Android, to a session that keeps running on your machine. Start it with `claude remote-control`, `claude --remote-control` or `/remote-control`. It needs a Pro, Max, Ultra, Team or Enterprise plan and a claude.ai sign-in. API keys aren't supported, and on Team and Enterprise an Owner has to turn it on first. In `/config`, the setting Push when actions required covers permission prompts and questions. Claude Code keeps forwarded permission prompts open until you answer them.

**Channels.** A channel pushes messages into a running session from a plugin or MCP server, and channels are a research preview too. Anthropic's page says that if Claude hits a permission prompt while you're away, the session pauses, and channel servers that declare the permission relay capability can forward the prompt so you can approve or deny it remotely. Its warning matters: the sender allowlist also gates permission relay, and anyone who can reply through the channel can approve or deny tool use in your session. Allowlist only people you'd trust with that.

## Which answer for which request

From what the docs above say:

- **A command you've seen before and trust.** Yes, and don't ask again, so the rule is saved for that repository.
- **Something odd.** No, with a note through Tab, so Claude knows why.
- **A run of edits you'd approve anyway.** The option that allows edits for the rest of the session; it lasts until the session ends.
- **More prompts than your work needs.** Check the mode, then add allow rules in `/permissions`.
- **A row marked Needs input in agent view.** Peek to read it, then attach to answer a permission prompt.
- **Away from your desk.** Remote Control, if your plan and sign-in allow it.
