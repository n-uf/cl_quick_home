---
title: "Claude Code asking questions: answer them or stop them"
description: "Claude Code asking questions explained: what AskUserQuestion is, how to answer it, get more or fewer questions, and how its timeout and subagents work."
h1: "Claude Code asking questions: what AskUserQuestion does and how to control it"
mainKeyword: "claude code asking questions"
kind: how-to
draft: false
published: 2026-12-03
updated: 2026-12-03
author: n-uf
takeaways:
  - "When Claude Code shows you a multiple-choice question, it is calling its built-in AskUserQuestion tool. You answer by picking an option, or by typing your own text in the Other row or the notes field."
  - "For more questions, use plan mode or ask Claude to interview you. For fewer, Anthropic's pages describe auto mode and the Proactive output style. No permission mode answers a question for you."
  - "By default a question stays open until you answer it. The askUserQuestionTimeout setting, 60s, 5m or 10m, makes an unanswered one close and lets Claude go on without you."
  - "Subagents can't ask questions (a fork of the conversation is the one exception), and a claude -p run offers the tool only when something can receive the question."
  - "In agent view you can answer a question from the peek panel. Remote Control keeps forwarded questions open until you answer."
faq:
  - q: "Why does Claude Code keep asking me questions?"
    a: "Because Claude calls AskUserQuestion whenever it needs a decision or a clarification, as Anthropic's tools reference puts it. The Agent SDK page adds that clarifying questions are especially common in plan mode, where Claude explores the code before it proposes a plan. Auto mode and the Proactive output style both steer Claude toward asking less."
  - q: "Does bypassPermissions mode skip Claude Code's questions?"
    a: "No. Anthropic's permission modes page lists AskUserQuestion among the actions no mode auto-approves, bypassPermissions included, so the question still comes to you. dontAsk mode goes the other way: it denies the tool even when an allow rule matches, so Claude can't ask at all. To be asked less often, use auto mode or the Proactive style."
  - q: "How long does a Claude Code question stay open?"
    a: "Until you answer it, by default. Set askUserQuestionTimeout to 60s, 5m or 10m, in your user settings.json or in /config, and an unanswered question closes after that long. It submits any options you'd already picked and tells Claude you may be away. While your terminal window is focused, the timer doesn't count down."
  - q: "Can a subagent ask me a question?"
    a: "Not an ordinary one. Anthropic's subagents page says AskUserQuestion is removed from every subagent, even when it's listed in the tools field; only forks of the current conversation skip that filter. The page doesn't say what a subagent does instead. Our suggestion, not Anthropic's: settle the question before the subagent starts, or put the answer in its prompt."
  - q: "Does Claude Code ask questions when I run it with claude -p?"
    a: "Only when something can receive them. Anthropic's hooks reference says a -p run offers AskUserQuestion only when it has a permission host, such as an Agent SDK canUseTool callback. With --permission-prompts none, Claude Code removes the tools that need a person's answer, AskUserQuestion included, so Claude can't call them."
sources:
  - title: "Claude Code docs: Tools reference"
    url: "https://code.claude.com/docs/en/tools-reference"
    checked: 2026-12-03
    supports: "AskUserQuestion is a built-in tool that asks multiple-choice questions to gather requirements or clarify ambiguity; questions stay open until you answer them by default; tool names are the exact strings you use in permission rules, subagent tool lists and hook matchers; 'AskUserQuestion tool behavior': Claude uses it when it needs a decision or a clarification, and you answer by picking an option or typing your own text through the Other row or the notes field; 'Question auto-continue timeout': askUserQuestionTimeout (60s, 5m or 10m) in user settings.json or the Question auto-continue timeout row in /config; the dialog closes, submits options already selected, tells Claude you may be away from your keyboard, Claude proceeds on its own judgment and can re-ask later; a countdown for the last 20 seconds; any key restarts the timer; no countdown while the terminal reports its window is focused; questions in a background session, in screen reader mode or under Remote Control wait for an answer; the timeout applies only to AskUserQuestion's multiple-choice questions."
    quote: "Questions stay open until you answer them."
  - title: "Claude Code docs: Customize keyboard shortcuts"
    url: "https://code.claude.com/docs/en/keybindings"
    checked: 2026-12-03
    supports: "The contexts table describes Select as 'Generic select/list components'; Select actions and defaults: select:next Down, J, Ctrl+N; select:previous Up, K, Ctrl+P; select:accept Enter; select:cancel Escape. The page ties the Select context to questions only through cancelling: bind another key to select:cancel in the Select context to cancel a single-select question from the Other row (example Ctrl+Q in ~/.claude/keybindings.json, works in INSERT or NORMAL mode); in screen reader mode or a question where you can select several options, cancel with Escape; pick a Ctrl or Alt key, since a bare letter or digit goes to the Other row and doesn't reach your bindings. The page doesn't say the question dialog uses the Select context's keys to move between options."
  - title: "Claude Code docs: Interactive mode"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-12-03
    supports: "'Cancel a question in vim mode': when you're typing your own answer in the Other row of a question Claude asks, press Esc twice to cancel the question; to cancel with a single key press, bind another key."
  - title: "Claude Code docs: Choose a permission mode"
    url: "https://code.claude.com/docs/en/permission-modes"
    checked: 2026-12-03
    supports: "Plan mode researches and proposes changes without making them: Claude reads files, runs shell commands to explore and writes a plan, but doesn't edit your source; enter it with Shift+Tab or a /plan prefix, or start with claude --permission-mode plan. Auto mode nudges Claude to keep working without stopping for clarifying questions, though Claude still asks when your prompt or a skill explicitly relies on it; the Proactive output style is named for stronger autonomous behavior. With Claude Code v2.1.283 or later, auto mode is the built-in starting permission mode for interactive terminal and VS Code sessions. 'Actions no mode auto-approves' (bypassPermissions included) lists tools that require user interaction, the built-in AskUserQuestion tool among them; dontAsk mode denies AskUserQuestion even if allow rules match it."
  - title: "Claude Code docs: Configure permissions"
    url: "https://code.claude.com/docs/en/permissions"
    checked: 2026-12-03
    supports: "A bare tool name like Bash in a deny rule removes the tool from Claude's context entirely, so Claude never sees it; permission rules are enforced by Claude Code, not by the model, and instructions in your prompt or CLAUDE.md shape what Claude tries to do. The page shows no deny rule for AskUserQuestion."
    quote: "removes the tool from Claude’s context entirely, so Claude never sees it"
  - title: "Claude Code docs: Output styles"
    url: "https://code.claude.com/docs/en/output-styles"
    checked: 2026-12-03
    supports: "The Proactive built-in style: Claude starts implementing as soon as you send a task and makes reasonable assumptions about routine decisions rather than stopping to ask; it doesn't switch to plan mode unless you ask for a plan; switching to it doesn't change your permission mode, so permission prompts appear as before. /output-style <style> (the command ignores case), /config and Output style, or the outputStyle field in a settings file (case-sensitive: Proactive). An output style gives Claude instructions and doesn't guarantee that something always or never happens."
  - title: "Claude Code docs: Best practices for Claude Code"
    url: "https://code.claude.com/docs/en/best-practices"
    checked: 2026-12-03
    supports: "'Brainstorm with Claude first': ask Claude to interview you when you don't know exactly what you want; the example prompt ends 'Interview me until you could write the spec, then write it to SPEC.md.'; Claude comes back with multiple-choice questions about the parts you haven't pinned down and keeps asking until the answers add up to a spec; once SPEC.md exists, start a fresh session to build from it."
  - title: "Claude Code docs: Create custom subagents"
    url: "https://code.claude.com/docs/en/sub-agents"
    checked: 2026-12-03
    supports: "'Available tools': the first filter removes a short list of tools from every subagent, even when listed in the tools field, and AskUserQuestion is on that list; forks skip both filters and receive their parent conversation's exact tool pool."
  - title: "Claude Code docs: Run Claude Code programmatically"
    url: "https://code.claude.com/docs/en/headless"
    checked: 2026-12-03
    supports: "In dontAsk mode AskUserQuestion is denied even when an allow rule matches; with --permission-prompts none Claude Code removes the tools that need an answer from a person, such as AskUserQuestion, so Claude can't call them (the flag requires v2.1.259 or later); a permission host is an Agent SDK app with a canUseTool callback, or an MCP tool passed with --permission-prompt-tool."
  - title: "Claude Code docs: Hooks reference"
    url: "https://code.claude.com/docs/en/hooks"
    checked: 2026-12-03
    supports: "'Tools that require user interaction': AskUserQuestion and ExitPlanMode require user interaction; in non-interactive mode with -p, Claude Code offers them only when the run has a permission host to receive the prompt, such as an Agent SDK canUseTool callback; a PreToolUse hook can answer AskUserQuestion by returning permissionDecision allow with updatedInput holding the original questions and an answers object."
  - title: "Claude Code docs: Manage multiple agents with agent view"
    url: "https://code.claude.com/docs/en/agent-view"
    checked: 2026-12-03
    supports: "claude agents opens agent view, in research preview; Space opens the peek panel, which shows the exact question a session is asking you; a question with predefined choices lists them by number, and with the reply input empty you press a choice's number to fill it in, then Enter to send it, or type your own answer; a question without predefined choices takes a typed answer, and Tab fills in a suggested reply to edit; a permission prompt or other dialog is answered by attaching; with voice dictation in hold mode you can dictate in the reply input."
    quote: "press a choice’s number to fill it in, then Enter to send it"
  - title: "Claude Code docs: Continue local sessions from any device with Remote Control"
    url: "https://code.claude.com/docs/en/remote-control"
    checked: 2026-12-03
    supports: "Remote Control connects claude.ai/code or the Claude app for iOS and Android to a Claude Code session running on your machine; Claude Code keeps forwarded permission prompts and AskUserQuestion questions open until you answer them."
  - title: "Claude Code docs: Use Claude Code Desktop"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-12-03
    supports: "In a local Code-tab session the askUserQuestionTimeout setting doesn't apply, so a question from Claude stays open for a user to answer."
  - title: "Claude Code docs: Handle approvals and user input (Agent SDK)"
    url: "https://code.claude.com/docs/en/agent-sdk/user-input"
    checked: 2026-12-03
    supports: "Permission requests and AskUserQuestion clarifying questions both trigger the canUseTool callback; Claude generates the questions and options and you can't add your own questions to this flow; the question format (question, a header of at most 12 characters, 2 to 4 options with label and description, multiSelect); the response passes through the original questions plus an answers object keyed by question text with the selected labels; for multi-select, an array of labels or labels joined with ', '; for an Other choice, the user's own text; if you specify a tools array, include AskUserQuestion; clarifying questions are especially common in plan mode, where Claude explores the codebase and asks questions before proposing a plan."
  - title: "Claude Code docs: Common workflows"
    url: "https://code.claude.com/docs/en/common-workflows"
    checked: 2026-12-03
    supports: "When writing prompts for scheduled tasks, be explicit about what success looks like and what to do with results; the task runs autonomously, so it can't ask clarifying questions."
related:
  - /blog/claude-code-permission-request/
  - /blog/claude-code-voice-input/
  - /blog/claude-shortcut-mac/
---

Claude Code asking questions is the built-in AskUserQuestion tool at work. When Claude needs a decision or a clarification, it stops and shows you a multiple-choice question in the terminal. You pick an option or type your own answer, and it carries on with what you said. You can get more of these questions or fewer, and answer them from another screen, with features Anthropic documents. This page follows code.claude.com as it read on 3 December 2026, and it says so where a page is silent. cl-quick.n-uf.com is independent and not affiliated with Anthropic.

## What is AskUserQuestion?

Anthropic's tools reference lists AskUserQuestion as a built-in tool that asks multiple-choice questions "to gather requirements or clarify ambiguity". The same page says tool names are the exact strings you use in permission rules, subagent tool lists and hook matchers. If you go looking for it in any of those, this is the spelling.

The Agent SDK page shows what a question is made of: the question text, a header of at most 12 characters, two to four options that each have a label and a description, and a flag for whether you may pick more than one. Claude writes all of it.

A question isn't a permission request. A permission request asks whether Claude may run a command or edit a file. A question asks how you want something done, or what you meant. For the other kind, see [how to answer a Claude Code permission request](/blog/claude-code-permission-request/): its choices, and what each one saves.

## How to answer a Claude Code question

The tools reference puts it in one line: pick an option, or type your own text through the Other row or the notes field.

The keybindings page has no key list for the question dialog. The closest it comes is the Select context, which it describes as "generic select/list components". It ties that context to questions in one place only: a key bound to `select:cancel` there cancels a question. It doesn't say the dialog uses the Select context's keys to move between options. For what they're worth, these are that context's defaults:

| Action | Select context default |
|---|---|
| Next option | Down, J or Ctrl+N |
| Previous option | Up, K or Ctrl+P |
| Accept the selection | Enter |
| Cancel the selection | Escape |

Escape is the one the page names for questions. In screen reader mode, or in a question where you can select several options, it's how you cancel. Anthropic's pages don't say which key ticks an option in such a question, what the notes field is for, or what Claude does after you cancel.

The Other row is a text field. A bare letter or digit you press there goes into the answer and never reaches your bindings. In vim mode, press Esc twice to cancel while you're typing in the Other row: the first press only switches the row to NORMAL mode. For a one-press cancel, bind a Ctrl or Alt key to `select:cancel` in the Select context, in `~/.claude/keybindings.json`:

```json
{
  "bindings": [
    { "context": "Select", "bindings": { "ctrl+q": "select:cancel" } }
  ]
}
```

That's Anthropic's own example. Ctrl+Q then closes a question where you pick one option, from the Other row, in INSERT or NORMAL mode.

## Is there a Claude Code question mode?

Anthropic's pages don't name one. Two things come close.

**Plan mode.** Claude reads files, runs shell commands to explore and writes a plan, but doesn't edit your source. Press Shift+Tab to cycle to it, start a prompt with `/plan`, or launch with `claude --permission-mode plan`. The Agent SDK page says clarifying questions are especially common in plan mode, because Claude explores the codebase and asks before it proposes a plan. The modes are compared side by side in [the permission request guide](/blog/claude-code-permission-request/).

**An interview.** The best-practices page suggests asking Claude to interview you when you don't know exactly what you want yet. Its example prompt is about rate limiting an API and ends: "Interview me until you could write the spec, then write it to SPEC.md." Claude comes back with multiple-choice questions about the parts you haven't pinned down, and keeps asking until the answers add up to a spec. Then the page recommends a fresh session that builds from the written file.

## How to stop Claude Code asking questions

No setting answers a question for you. The permission modes page lists AskUserQuestion among the actions no mode auto-approves, bypassPermissions included. What you can change is how often Claude asks.

1. **Say so in the prompt.** The permissions page says instructions in your prompt or CLAUDE.md shape what Claude tries to do. It gives no wording for this, and an instruction is a request, so Claude may still ask.
2. **Auto mode.** It nudges Claude to keep working without stopping for clarifying questions. Claude still asks when your prompt or a skill explicitly relies on it. With Claude Code v2.1.283 or later, auto mode is the built-in starting mode for interactive terminal and VS Code sessions, so you may be in it already.
3. **The Proactive output style.** Claude starts work as soon as you send a task and makes reasonable assumptions about routine decisions rather than stopping to ask. Run `/output-style proactive`, pick it under Output style in `/config`, or set `"outputStyle": "Proactive"` in a settings file, where the value is case-sensitive. It leaves your permission mode alone, so permission prompts appear as before. Anthropic adds that a style gives Claude instructions and doesn't guarantee behaviour.

Removing the tool altogether is the firmest idea and the least documented. Anthropic's pages show no example for this tool. What they do say is general. The tools reference calls tool names "the exact strings you use in permission rules". The permissions page says a bare tool name in a deny rule "removes the tool from Claude's context entirely, so Claude never sees it". Neither page applies this to AskUserQuestion, and neither says how Claude behaves once it can't ask.

## The ask user question timeout

By default a question stays open until you answer it. The `askUserQuestionTimeout` setting changes that. Set it to `60s`, `5m` or `10m` in your user `settings.json`, or use the Question auto-continue timeout row in `/config`.

After a question sits that long with no input, the dialog closes by itself. It submits any options you'd already selected and tells Claude you may be away from your keyboard, so Claude goes on with its own judgment and can ask again later. A countdown shows for the last 20 seconds, and any key restarts the timer. While your terminal reports that its window is focused, the timer doesn't count down.

Some questions wait whatever the setting says: one in a background session, in screen reader mode, or while the session is connected to Remote Control. The timeout covers only multiple-choice questions. In Claude Desktop's local Code tab it doesn't apply at all, and a question stays open for you there. That tab's own keys are on the page about the [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/).

## Questions in subagents, scripts and scheduled tasks

**Subagents.** Anthropic's subagents page lists AskUserQuestion among the tools removed from every subagent, even when you list it in the tools field. The one exception it names is a fork of the current conversation, which skips that filter and gets the parent's exact tool pool. The page doesn't say what a subagent does when it would have asked.

**Scripts.** With `claude -p`, Claude Code offers AskUserQuestion only when the run has a permission host to receive the question: an Agent SDK `canUseTool` callback, or an MCP tool passed with `--permission-prompt-tool`. `--permission-prompts none` removes the tools that need a person's answer, AskUserQuestion included. In dontAsk mode the tool is denied even when an allow rule matches it.

**Scheduled tasks.** The common workflows page says a scheduled task runs autonomously, so it can't ask clarifying questions. Write its prompt to say what success looks like and what to do with the results.

## Answering a question from agent view or another device

Run `claude agents` and Claude Code opens agent view, which Anthropic marks as a research preview. Press Space on a session's row to open the peek panel, which shows the exact question the session is asking. If the question has predefined choices, the panel numbers them. With the reply input empty, press a number to fill it in, then Enter to send it, or type your own answer. If it has no choices, type an answer; when the empty input shows a suggested reply, Tab fills it in for you to edit. A permission prompt works differently: you attach to the session to answer it.

Hold-mode voice dictation works in the reply input as well. [Claude Code voice input](/blog/claude-code-voice-input/) covers turning it on, and [Claude speech to text on a Mac](/blog/claude-speech-to-text/) compares it with the other ways to dictate.

Remote Control connects claude.ai/code or the Claude app for iOS and Android to a session that keeps running on your machine. Anthropic's page says Claude Code keeps forwarded permission prompts and AskUserQuestion questions open until you answer them. It doesn't describe how a question looks on the phone or in the browser.

## Handling the questions in your own app

If you build on the Agent SDK, questions arrive in your `canUseTool` callback, the same one that receives permission requests. Check whether the tool name is AskUserQuestion, show the questions and their options, and return the original `questions` with an `answers` object that maps each question's text to the chosen label. For several picks, pass an array of labels or join them with ", ". For an Other answer, pass the person's own text. Claude writes the questions, and you can't add your own to this flow. If you restrict Claude with a `tools` array, include AskUserQuestion in it, or Claude can't ask.

Outside the SDK, the hooks reference shows a `PreToolUse` hook answering a question: it returns `allow`, with `updatedInput` holding the original questions and the answers.
