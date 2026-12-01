---
title: "Claude push to talk: hold a key to dictate on a Mac"
description: "Claude push to talk on a Mac: hold Space in Claude Code, Caps Lock in Quick Entry, macOS Dictation's shortcut, and voice mode's hold button."
h1: "Claude push to talk on a Mac: which keys you hold, which you tap"
mainKeyword: "claude push to talk"
kind: how-to
draft: true
published: 2027-01-14
updated: 2027-01-14
author: n-uf
takeaways:
  - "On a Mac, Claude push to talk is in Claude Code's terminal: /voice turns dictation on and you hold Space to record. Anthropic's docs call that hold mode push-to-talk; /voice tap switches to tap to start, tap to send."
  - "Claude's voice mode has a push-to-talk mode, where you hold a button while speaking. The help page says to switch to it but gives no steps, and Anthropic's Academy guide places it in the iOS and Android apps."
  - "Quick Entry's Caps Lock is not hold-to-talk: Anthropic's page says press it once to start dictating and again to stop. It is off by default and needs macOS 14 or later."
  - "macOS Dictation starts on the Dictation shortcut or the Microphone key and stops on Escape or the same key; Apple's page says that holding the Microphone key brings up Siri."
  - "cl_quick, an independent Mac app, has a mic button and ⌘D that start macOS Dictation into the chat field. It isn't hold-to-talk."
faq:
  - q: "How do I change the push-to-talk key in Claude Code?"
    a: "Rebind the voice:pushToTalk action in ~/.claude/keybindings.json. It defaults to Space and uses one key at a time, so a custom key replaces Space. For hold mode, Anthropic's docs suggest a modifier combination such as meta+k, which starts recording on the first keypress with no warmup. Caps Lock can't be bound, since terminals don't receive it."
  - q: "Can I hold Caps Lock to talk in Claude Quick Entry?"
    a: "Not as Anthropic's page describes it. Its steps say to press Caps Lock once to start dictating and press it again when you finish speaking, then click the arrow to send. The page lists Caps Lock, a custom shortcut or off for the Voice shortcut, and says it's off by default because it takes over your Caps Lock key."
  - q: "Which languages does Claude Code voice dictation support?"
    a: "Twenty, according to Anthropic's docs, including English, Ukrainian, Russian, German, French, Spanish and Japanese. Dictation uses the same language setting that controls Claude's responses, and defaults to English when that's empty. Set it in /config. If your language isn't on the list, /voice warns you and falls back to English for dictation only."
  - q: "Does Claude Code voice dictation count toward my usage?"
    a: "No, say Anthropic's docs: transcription doesn't consume Claude messages or tokens and doesn't count toward the limits shown in /usage. It does stream your recorded audio to Anthropic's servers for transcription; audio isn't processed locally. It needs a claude.ai sign-in and a local microphone, so it doesn't work over SSH or in cloud sessions."
  - q: "Is macOS Dictation a hold-to-talk key?"
    a: "No. Apple's page says to press and release the Microphone key to start Dictation, or use the Dictation keyboard shortcut, and to press Escape, the Microphone key or the shortcut to stop. Holding the Microphone key activates Siri instead, if Siri is on. Dictation also stops by itself after 30 seconds with no speech."
sources:
  - title: "Claude Code docs: Voice dictation"
    url: "https://code.claude.com/docs/en/voice-dictation"
    checked: 2026-11-30
    supports: "Speak prompts in the Claude Code CLI with hold or tap dictation; /voice enables it and shows 'Turned on voice mode (hold). Hold space to record. Dictation language: en (/config to change).'; /voice hold, /voice tap and /voice off set the mode; on macOS the system microphone permission prompt for your terminal; hold mode is push-to-talk (recording while you hold the key, the default mode); Space is the default key, with a brief warmup because Claude Code detects a held key by key-repeat events, footer 'keep holding…' then 'listening…'; the first key-repeat characters are removed when recording starts; speech appears dimmed; the transcript is inserted at the cursor and waits for Enter unless autoSubmit is set (three words or more); tap mode starts on a tap with an empty prompt and submits on the second tap when the transcript is three words or more, fewer are inserted but not submitted; modifier combinations like meta+k start on the first keypress; voice:pushToTalk in the Chat context, rebindable in ~/.claude/keybindings.json, one key at a time, a custom key replaces Space; Caps Lock can't be bound; if holding Space only adds spaces dictation is off (/voice hold), if only one or two appear hold detection needs key-repeat, switch to /voice tap; audio is streamed to Anthropic's servers for transcription, not processed locally; the speech-to-text service needs a claude.ai account and 'is not available when Claude Code is configured to use an Anthropic API key directly, Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry'; a local microphone, not cloud or SSH sessions; transcription doesn't consume Claude messages or tokens or count toward /usage; the language setting, 20 supported languages, English by default, set in /config, fallback to English with a warning."
  - title: "Claude Help Center: Use voice mode"
    url: "https://support.claude.com/en/articles/11101966-use-voice-mode"
    checked: 2026-11-30
    supports: "Voice mode is a beta feature on all plans on Claude Mobile (iOS and Android), Claude Desktop and the web, built to work best from your phone; hands-free mode is the default; 'switch to push-to-talk mode' in a noisy environment, where you hold a button while speaking and release it when you're done; the page gives no steps for switching and doesn't say which apps have it; voice conversations count toward usage limits. Marked 'Updated over 3 weeks ago' when re-read on 2026-11-30."
  - title: "Claude Academy: How to choose between Claude's Voice Mode and Dictation"
    url: "https://academy.claude.com/tutorials/how-to-choose-between-voice-mode-and-dictation"
    checked: 2026-11-30
    supports: "Voice mode settings: hands-free, or, in the iOS and Android apps, push-to-talk, where Claude hears you only while you hold the button and letting go sends what you said; for dictation, where the app offers hold to talk, you can hold the mic while you talk and let go to send (no app named)."
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-11-30
    supports: "Double-tap Option opens a text box from any app; voice input: press Caps Lock to dictate with real-time transcription; the voice shortcut is disabled by default because it takes over Caps Lock; Turn on shortcut and Continue in the voice prompt; press Caps Lock once to start and again when finished, review, click the arrow to send; Settings > Desktop app (or Settings > System under This computer) offers Caps Lock, a custom keyboard shortcut or disabling; macOS 14 or later for voice dictation; Speech recognition permission; the transcribed text is sent to Claude as part of your message. Marked 'Updated over 4 weeks ago' when re-read on 2026-11-30."
  - title: "Apple Support: Dictate messages and documents on Mac"
    url: "https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac"
    checked: 2026-11-30
    supports: "Turn Dictation on in System Settings > Keyboard > Dictation; start with the Microphone key, the Dictation keyboard shortcut or Edit > Start Dictation; press and release the Microphone key to start, press and hold it to activate Siri; stop with Escape, the Microphone key or the shortcut; stops automatically after 30 seconds without speech; on Apple silicon you can keep using the keyboard while you speak; the Shortcut pop-up menu and Customize for a key of your own; languages under Dictation, Edit next to Languages; Keyboard settings show whether general text Dictation is processed on the device."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "The mic button left of Send starts macOS Dictation into the field (cl_quick stays in the background and the panel takes the keyboard, so Dictation types into the field, not the app behind); ⌘D does the same as a click, on and off, also for a Dictation macOS's own shortcut started; a click again, sending, a new chat or hiding stops it; with Dictation off in macOS it says once where to turn it on; Return while dictating stops it and shows the text, Return again sends it; Settings ▸ General ▸ App ▸ Dictation can make the first Return send at once; quick chats are incognito and messages go to Anthropic under the profile's account. Source copy: sources/README-v26.11.2.md, the README at the v26.11.2 tag."
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "The 26.11.2 entry: the mic button follows macOS's Dictation: Starting… until it really listens, on when Dictation was started by the Dictation key or shortcut too, and a quiet line if it never starts."
related:
  - /use-cases/claude-voice-input-mac/
  - /blog/claude-voice-mode-mac/
  - /blog/claude-quick-entry/
  - /blog/claude-shortcut-mac/
---

Claude push to talk on a Mac means Claude Code's terminal. Run `/voice` to turn on dictation, then hold Space to record; Anthropic's docs call that hold mode push-to-talk. Claude's voice mode also has a push-to-talk mode, but Anthropic's own guide places it in the iOS and Android apps. Quick Entry's Caps Lock and macOS Dictation both work the other way: press once to start, press again to stop. Everything below is from Anthropic's and Apple's pages, read on 30 November 2026, plus what cl_quick does with its mic.

## Claude push to talk, hold or tap, app by app

| Where | Key | Hold or tap | Needs |
|---|---|---|---|
| Claude Code in a terminal | Space (rebindable) | Hold is the default; `/voice tap` makes it tap to start, tap to send | A claude.ai sign-in and a local microphone |
| Claude voice mode | A button on screen | Push-to-talk mode: hold while speaking | The iOS and Android apps, per Anthropic's Academy guide |
| Quick Entry in Claude Desktop | Caps Lock, a custom shortcut or off | Press to start, press to stop | macOS 14 or later; off by default |
| macOS Dictation | The Dictation shortcut or the Microphone key | Press to start, press to stop | Dictation on in System Settings > Keyboard |
| cl_quick's chat | The mic button or ⌘D | Click or ⌘D to start, again to stop | macOS Dictation |

## Claude Code: hold Space

Run `/voice`. Claude Code checks the microphone, and on a Mac the system permission prompt appears for your terminal app if it hasn't been granted before. Anthropic's docs show the reply "Turned on voice mode (hold). Hold space to record." followed by the dictation language. `/voice hold`, `/voice tap` and `/voice off` set the mode directly.

In hold mode, recording runs while you hold the key and stops when you let go. Claude Code spots a held key by watching for the rapid key-repeat events your terminal sends, so there's a brief warmup: the footer says "keep holding…", then "listening…". The first couple of repeated characters land in the prompt and are removed once recording starts. Your words appear dimmed as you speak, and when you release, the transcript goes in at the cursor. By default it waits for Enter. Set `"autoSubmit": true` in the `voice` settings and it sends on release, as long as the transcript is at least three words.

The docs give two ways round the warmup. Rebind to a modifier combination such as `meta+k`, which starts on the first keypress, or switch to tap mode. In tap mode you tap Space with an empty prompt to start and tap again to stop. A transcript of three words or more is sent; a shorter one is inserted but not sent, so a stray tap doesn't fire off a single word.

The key is the `voice:pushToTalk` action in the Chat context, rebindable in `~/.claude/keybindings.json`. It takes one key at a time, and a custom key replaces Space. Caps Lock can't be used: the docs say some keys aren't delivered to terminal applications, and Caps Lock shows an error if you bind it.

If holding Space only types spaces, dictation is probably off; run `/voice hold`. If one or two spaces appear and then nothing, dictation is on but can't see the held key: hold detection needs key-repeat, and won't work with key-repeat turned off at the OS level. `/voice tap` avoids that.

It needs a claude.ai sign-in. The docs say the speech-to-text service "is not available when Claude Code is configured to use an Anthropic API key directly, Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry". It also needs a local microphone, so not over SSH or in cloud sessions. Your audio streams to Anthropic's servers for transcription and isn't processed locally, and transcription doesn't consume Claude messages or tokens or count toward `/usage`.

## Claude voice mode's push-to-talk

Voice mode is a spoken conversation, not dictation. Anthropic's help page describes hands-free as the default, and tells you to "switch to push-to-talk mode" in a noisy place, where you hold a button while speaking and release it when you're done. It gives no steps for switching and doesn't say which apps have it. Anthropic's Academy guide on voice mode and dictation is more specific: it places push-to-talk in the iOS and Android apps. For dictation, the same guide says that where the app offers hold to talk, you can hold the mic while you talk and let go to send, without naming an app. The [Claude voice mode on Mac](/blog/claude-voice-mode-mac/) page covers what voice mode needs on the desktop and why it may not start.

## Quick Entry's Caps Lock: not a hold key

Quick Entry is the Claude Desktop feature that opens a text box over any app on a double-tap of Option. Its voice shortcut is separate, and Anthropic's page says it's off by default because it takes over your Caps Lock key. To use it, tick **Turn on shortcut** in the voice prompt and click **Continue**. Then:

1. Press Caps Lock once to start dictating.
2. Speak. Your words are transcribed in real time.
3. Press Caps Lock again to stop.
4. Check the text, and click the arrow to send.

That's a toggle. In Settings > Desktop app, the Voice shortcut menu offers Caps Lock, a custom keyboard shortcut or turning it off. The page lists macOS 14 or later and the Speech recognition permission, and says the transcribed text is sent to Claude as part of your message. [Claude Quick Entry](/blog/claude-quick-entry/) has the rest of its setup.

## macOS Dictation: a shortcut that works anywhere

Apple's Dictation works in any app where you can type, Claude's included. Turn it on in System Settings > Keyboard > Dictation. To start, press the Microphone key if your Mac has one, use the Dictation keyboard shortcut, or choose Edit > Start Dictation. Apple's note on the Microphone key: press and release it to start; press and hold it and you get Siri, if Siri is on.

To stop, press Escape, the Microphone key or the shortcut. Dictation also stops by itself after 30 seconds with no speech. On a Mac with Apple silicon you can keep typing while you speak. To choose your own shortcut, open the **Shortcut** pop-up menu under Dictation and pick one, or choose Customize and press the keys you want. So Dictation has a shortcut, but no hold-to-talk.

The language is under Dictation: click Edit next to Languages and pick a language and region. Apple's page says Keyboard settings also show whether general text Dictation is processed on the device. The page on [Claude voice input on a Mac](/use-cases/claude-voice-input-mac/) compares these options side by side.

## cl_quick's mic button and ⌘D

cl_quick is a free macOS menu bar app by n-uf, independent and not affiliated with Anthropic. A shortcut opens a floating chat over any app, answered by your own Claude Code on the profile's account in use, so every chat counts against that account's limits. Its mic button, left of Send, starts macOS Dictation into the field. ⌘D does what a click does, on and off, and it works on a Dictation that macOS's own shortcut started, too.

![cl_quick chat bar with the mic on while dictating](/img/qc-dictating.webp "cl_quick's chat bar, drawn from sample data: a question in the field, Haiku and thinking Off below it, and the mic button lit left of Send.")

It isn't hold-to-talk: a click starts it, and a second click, sending, a new chat or hiding the window stops it. The button keeps up with macOS, too. It shows "Starting…" until Dictation is really listening, it's on when you started Dictation with the Dictation key or shortcut instead, and if Dictation never starts, a quiet line tells you. cl_quick stays in the background and its panel takes the keyboard, so the words land in the field, not in the app behind. If Dictation is off in macOS, cl_quick says once where to turn it on. Return while dictating stops it and shows the text, and Return again sends it; **Settings ▸ General ▸ App ▸ Dictation** can make the first Return send at once. The text you send is a message to Claude Code: quick chats are incognito, so nothing is saved on this Mac, and your messages still go to Anthropic under the profile's account. The [Claude desktop shortcut Mac](/blog/claude-shortcut-mac/) page has the key that opens the chat.

## Which one when

To hold a key while you dictate a prompt in a terminal, use Claude Code's Space. For a spoken back-and-forth in a noisy room, voice mode's push-to-talk on your phone. For a quick question over any app with Claude Desktop, Quick Entry's Caps Lock. For a long draft in any text field, macOS Dictation. For a Claude Code question over whatever app you're in, cl_quick's mic and ⌘D. [The install page](/install/) has cl_quick's steps, and the [FAQ](/faq/) answers what it keeps and sends.
