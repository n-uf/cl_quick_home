---
title: "Claude Code voice input: /voice, language and fixes on Mac"
description: "Claude Code voice input starts with /voice: what it needs, how to set the dictation language, and what each microphone error on a Mac asks of you."
h1: "Claude Code voice input on a Mac: turn it on, set the language, fix the mic"
mainKeyword: "claude code voice input"
kind: how-to
draft: false
published: 2026-12-03
updated: 2026-12-03
author: n-uf
takeaways:
  - "Voice input in Claude Code is the /voice command. It turns dictation on and runs a microphone check, which on a Mac brings up the system permission prompt for your terminal if it was never granted."
  - "It needs a claude.ai sign-in and a local microphone. Anthropic's docs say the audio streams to Anthropic's servers and isn't processed locally."
  - "Dictation uses the same language setting as Claude's responses and falls back to English when it's empty. A language outside Anthropic's list of twenty makes /voice warn you and use English for dictation only."
  - "Each error on Anthropic's troubleshooting list has one fix. If your terminal is missing from the macOS Microphone list, reset its permission with tccutil and its bundle ID, quit it with Cmd+Q and run /voice again."
faq:
  - q: "Does /voice work in the VS Code extension?"
    a: "Yes. Anthropic's voice page says the Claude Code VS Code extension supports dictation with the same claude.ai account requirement. It doesn't work in VS Code Remote sessions, including SSH, Dev Containers and Codespaces, because the microphone is on your machine and the extension runs on the remote host. Cmd+D starts or stops it while Claude is focused."
  - q: "Can I turn on dictation in Claude Code's settings instead of running /voice?"
    a: "Yes. Add a voice object with enabled set to true to your user settings file; running /voice writes the same object for you. Its mode is hold or tap, and Claude Code uses hold when you leave mode out. Unset, dictation stays off, and it still needs a claude.ai sign-in either way."
  - q: "Why does /voice say it isn't available with my provider?"
    a: "Because /voice works only while a claude.ai account is your active sign-in. If ANTHROPIC_API_KEY, ANTHROPIC_AUTH_TOKEN, an apiKeyHelper setting or a third-party provider is in use, it takes precedence over the claude.ai sign-in. Anthropic's troubleshooting list says to remove it and restart Claude Code, or to run /login if you aren't signed in."
  - q: "My terminal isn't in the macOS Microphone list. What do I do?"
    a: "Reset its microphone permission so macOS asks again. Run tccutil reset Microphone with your terminal's bundle ID, such as com.apple.Terminal or com.googlecode.iterm2, quit the terminal with Cmd+Q, reopen it and run /voice. Anthropic warns that without the bundle ID the command revokes microphone access from every app on the Mac."
sources:
  - title: "Claude Code docs: Voice dictation"
    url: "https://code.claude.com/docs/en/voice-dictation"
    checked: 2026-12-03
    supports: "Speak prompts in the Claude Code CLI, transcribed live into the prompt so voice and typing mix in one message; requirements (audio streams to Anthropic's servers and is not processed locally; a claude.ai account, not available with an Anthropic API key directly, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry; a local microphone, not in cloud or SSH sessions); transcription doesn't consume Claude messages or tokens or count toward /usage; the VS Code extension supports dictation with the same account requirement, not in VS Code Remote sessions (SSH, Dev Containers, Codespaces) because the microphone is local; /voice runs a microphone check that on macOS triggers the permission prompt for the terminal, and shows 'Turned on voice mode (hold). Hold space to record. Dictation language: en (/config to change).'; /voice, /voice hold, /voice tap, /voice off; persists across sessions or set in the user settings file; the 'hold space to speak' footer hint for the first three sessions, not with a custom status line; tuned for coding vocabulary (regex, OAuth, JSON, localhost) with the project and git branch names as hints; tap-mode recordings that stop by themselves keep the words in the prompt unsent, with a footer message starting 'dictation stopped'; Esc or Ctrl+C cancels a dictation with no panel, question or permission prompt open, stops the microphone, discards the transcript and restores the prompt, and does nothing else in that press; dictation uses the language setting, English when empty, the twenty supported languages, a name or BCP 47 code, /config, the warning and English fallback for an unsupported language without changing text responses; the troubleshooting entries used in the table (/voice needs a Claude subscription, /voice isn't available with <provider>, Voice mode needs a Claude.ai account, disabled by your organization's policy, Microphone access is denied, Voice input is failing repeatedly and has been paused, No audio detected from microphone, Voice connection failed, Voice stream error: WebSocket upgrade rejected with HTTP <status>, No speech detected, garbled or wrong language); Terminal not listed in macOS Microphone settings (tccutil reset Microphone <bundle-id>, com.apple.Terminal, com.googlecode.iterm2, osascript -e 'id of app \"AppName\"', the warning about running it without a bundle ID, quit with Cmd+Q and reopen, run /voice). Re-read in full on 2026-12-03 (the page's .md copy); new since the draft's notes but not used: dictation in agent view, a 'terminal detached' stop reason, WSLg, Linux and Windows entries."
    quote: "Audio is not processed locally."
  - title: "Claude Code docs: All settings (voice, language)"
    url: "https://code.claude.com/docs/en/settings-reference"
    checked: 2026-12-03
    supports: "The voice setting: Claude Code writes the object when you run /voice; enabled (Boolean), autoSubmit (hold mode only) and mode (hold or tap); unset means dictation is off, and with enabled true and mode unset Claude Code uses hold; voice dictation requires a claude.ai account. The language setting makes Claude respond in a language other than English, isn't checked by Claude Code, and the same value sets the dictation language, which has a fixed list."
  - title: "Claude Code docs: Use Claude Code in VS Code"
    url: "https://code.claude.com/docs/en/vs-code"
    checked: 2026-12-03
    supports: "claude-vscode.toggleDictation, Cmd+D on Mac (Ctrl+D on Windows and Linux), starts or stops voice dictation and needs Claude focused."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-03
    supports: "Intro (a floating chat over any app, answered by your own Claude Code); The chat (the mic button left of Send starts macOS Dictation into the field). Source copy: sources/README-v26.11.2.md, the README at the v26.11.2 tag."
related:
  - /blog/claude-quick-entry/
  - /blog/claude-shortcut-mac/
  - /use-cases/claude-code-floating-window/
---

Claude Code voice input is the `/voice` command. Run it in a Claude Code session, let your terminal use the microphone, and what you say is transcribed into the prompt as you talk, so you can mix speaking and typing in one message. It needs a claude.ai sign-in and a microphone on the machine in front of you. Below: setup, the dictation language, and what each error message on a Mac asks of you, from Anthropic's docs as they read on 3 December 2026.

## What it needs

| You need | What the docs say |
|---|---|
| A claude.ai sign-in | The speech-to-text service works only when you sign in with a claude.ai account. It isn't available when Claude Code uses an Anthropic API key directly, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry. |
| A local microphone | Dictation doesn't work in cloud sessions or SSH sessions. |
| Your terminal allowed to record | On macOS, turning dictation on runs a microphone check, which brings up the system permission prompt for your terminal if it has never been granted. |
| An organization that allows it | An administrator policy can turn dictation off. |

Your audio streams to Anthropic's servers for transcription; the docs say it isn't processed locally.

## Turn on Claude Code voice input with /voice

Run `/voice`. Claude Code checks the microphone and answers with a line like this one from the docs:

```
/voice
Turned on voice mode (hold). Hold space to record. Dictation language: en (/config to change).
```

"Voice mode" there is Claude Code's name for its dictation: what you say becomes text in the prompt. `/voice` on its own turns it on or off, and `/voice hold`, `/voice tap` and `/voice off` pick the mode directly. {{live:/blog/claude-push-to-talk/}}Which key you hold or tap, and how the two modes behave, is on the [Claude push to talk](/blog/claude-push-to-talk/) page.{{/live}}

The setting stays on across sessions. Running `/voice` writes it to your user settings file, and you can put it there yourself:

```json
{
  "voice": {
    "enabled": true
  }
}
```

With `enabled` true and no `mode`, Claude Code uses hold, Anthropic's settings reference says. For your first three sessions with dictation on, the footer shows a `hold space to speak` hint while the prompt is empty, unless you have a custom status line.

Transcription is tuned for code. The docs name `regex`, `OAuth`, `JSON` and `localhost` as terms it gets right, and it adds your project name and git branch name as hints.

## Set the Claude Code dictation language

Dictation uses the same `language` setting that sets the language Claude answers in, so a change applies to both. If the setting is empty, dictation is in English.

Anthropic lists twenty dictation languages: Czech, Danish, Dutch, English, French, German, Greek, Hindi, Indonesian, Italian, Japanese, Korean, Norwegian, Polish, Portuguese, Russian, Spanish, Swedish, Turkish and Ukrainian. Set yours in `/config`, or in your settings file with the language's name or its BCP 47 code:

```json
{
  "language": "japanese"
}
```

For a language that isn't on the list, `/voice` warns you when you turn it on and dictation falls back to English. Claude's text answers keep the language you set. If a transcript comes out garbled or in the wrong language, check this setting first.

## Cancel a recording

With no panel, question or permission prompt open, Esc or Ctrl+C cancels a dictation. Claude Code stops the microphone, discards the transcript and puts the prompt back as it was. In that press, Esc doesn't interrupt Claude's response and Ctrl+C doesn't clear the prompt.

In tap mode a recording can also stop by itself. Your words then stay in the prompt, unsent, and a footer line that starts `dictation stopped` gives the reason.

## When Claude Code voice input won't start or record

These are the messages on Anthropic's troubleshooting list that can come up on a Mac, in the list's order.

| What you see | What it means | What to do |
|---|---|---|
| `/voice needs a Claude subscription` or `/voice isn't available with <provider>` | A claude.ai account isn't your active sign-in | Run `/login`. If `ANTHROPIC_API_KEY`, `ANTHROPIC_AUTH_TOKEN`, an `apiKeyHelper` setting or a third-party provider is in use, it takes precedence: remove it and restart Claude Code |
| `Voice mode needs a Claude.ai account` | Claude Code found no usable claude.ai sign-in | Run `/login` |
| `Voice mode is disabled by your organization's policy` | An administrator policy turns dictation off | Ask your administrator |
| `Microphone access is denied` | macOS hasn't let your terminal use the microphone | System Settings → Privacy & Security → Microphone, turn on your terminal app, then run `/voice` again |
| `Voice input is failing repeatedly and has been paused` | Three failures within 10 seconds | Claude Code waits until 10 seconds after the first of them. Fix the cause, such as the input device or the permission, then try again |
| `No audio detected from microphone` | Recording started but captured silence | In System Settings → Sound → Input, make the right microphone the default and check its level isn't muted or near zero |
| `Voice connection failed` | The recording never reached the transcription service | Check your network and try again |
| `Voice stream error: WebSocket upgrade rejected with HTTP <status>` | A server refused the connection. A status in the 400s usually means a stale sign-in, or a proxy or bot-protection service answering instead | Run `/login`, and look for a VPN or proxy if it keeps happening |
| `No speech detected` | Audio arrived but no words were recognized | Speak closer to the microphone, cut background noise, and check that the dictation language is the one you speak |

### If your terminal isn't listed under Microphone

Open System Settings → Privacy & Security → Microphone. If your terminal app isn't there, there's no switch to turn on. Anthropic's fix is to reset its permission so the next `/voice` asks again:

1. Run `tccutil reset Microphone <bundle-id>` with your terminal's identifier: `com.apple.Terminal` for the built-in Terminal, `com.googlecode.iterm2` for iTerm2. For another terminal, `osascript -e 'id of app "AppName"'` prints it.
2. Quit the terminal with Cmd+Q, not just by closing its windows, and open it again. macOS doesn't ask a process that's already running.
3. Start Claude Code and run `/voice`. macOS asks; allow it.

Without a bundle ID the command takes the microphone away from every app on your Mac, Zoom and Slack included, and each has to ask again. Don't run it during a call.

## Other ways to speak to Claude on a Mac

`/voice` is for prompts in a Claude Code session. Claude Desktop has its own dictation, Quick Entry's Caps Lock, and the [Claude Quick Entry](/blog/claude-quick-entry/) page covers it. {{live:/blog/claude-voice-mode-mac/}}A spoken conversation, with Claude talking back, is voice mode, on the [Claude voice mode on a Mac](/blog/claude-voice-mode-mac/) page.{{/live}} {{live:/use-cases/claude-voice-input-mac/}}macOS Dictation, and the mic button in cl_quick's floating chat that starts it, are compared with the rest on [Claude voice input on a Mac](/use-cases/claude-voice-input-mac/).{{/live}}

cl_quick, which this site is about, is a free Mac app by n-uf that opens a [floating Claude chat](/) over any app, answered by your own Claude Code. It's independent and not affiliated with Anthropic, and the [FAQ](/faq/) has its short answers.
