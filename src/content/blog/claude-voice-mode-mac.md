---
title: "Claude voice mode Mac: where it works, why it won't start"
description: "Claude voice mode: Mac setup in Claude Desktop, how it differs from dictation, what to check when it won't start, and what to use instead."
h1: "Claude voice mode on a Mac: how to start it and what to check when it won't"
mainKeyword: "claude voice mode mac"
kind: how-to
draft: true
published: 2026-12-10
updated: 2026-12-10
author: n-uf
takeaways:
  - "Claude voice mode is a spoken conversation: you talk, Claude talks back. Anthropic's help page says it's a beta feature on every plan, in Claude Desktop, on the web and on mobile, started from the sound wave symbol in a new chat."
  - "Dictation is a different feature: your speech becomes text in the message box, and Claude replies in text. Quick Entry's Caps Lock, Claude Code's /voice and macOS Dictation are all dictation."
  - "Anthropic's troubleshooting list includes checking that the microphone permission is on for Claude. On a Mac, Apple puts that in System Settings > Privacy & Security > Microphone."
  - "In Claude Code, dictation is available but voice mode isn't, Anthropic's help page says. cl_quick, an independent Mac app, has no voice conversation either: its mic button starts macOS Dictation."
  - "Voice conversations count toward your regular usage limits. By default Anthropic doesn't keep the audio; the transcript is saved in your chat history."
faq:
  - q: "Which Claude plans include voice mode?"
    a: "All of them. Anthropic's help page lists voice mode as a beta feature on the Free, Pro, Max, Ultra, Team and Enterprise plans. Its Academy guide adds that on paid plans, voice conversations can run on more capable models, Opus and Sonnet as well as Haiku, and can reach connected apps such as email and calendar."
  - q: "Does Claude voice mode use my usage limits?"
    a: "Yes. Anthropic's help page says voice conversations count toward your regular usage limits, based on your plan. Its troubleshooting list ties the two together too: if Claude stops responding in voice mode, check whether you've reached your limits, then try leaving voice mode and going back in, on a stable connection."
  - q: "Can I use Claude voice mode in Claude Code?"
    a: "No. Anthropic's help page says that in Claude Cowork and Claude Code, dictation is available but voice mode isn't. Claude Code's /voice turns your speech into text in the prompt, and Claude answers in text. For a spoken back-and-forth, open a chat in Claude Desktop and click the sound wave symbol instead."
  - q: "Does Claude keep my voice mode recordings?"
    a: "Not by default. Anthropic's help page says your speech is converted to text, the recording is deleted, and the transcript is saved in your chat history like a typed chat. On the Free, Pro, Max and Ultra plans you can choose to share your voice recordings to help improve voice mode and dictation."
  - q: "How do I change the language I speak in voice mode?"
    a: "Set it in Settings > Capabilities, under Voice > Spoken language, or in Settings > General > Voice > Language if Voice isn't there. Changing the app's display language doesn't change it. Anthropic's Academy guide says Claude doesn't detect your language automatically, and languages other than English are in beta."
sources:
  - title: "Claude Help Center: Use voice mode"
    url: "https://support.claude.com/en/articles/11101966-use-voice-mode"
    checked: 2026-11-30
    supports: "Voice mode is a spoken conversation, a beta feature on all plans (Free, Pro, Max, Ultra, Team, Enterprise) on Claude Mobile, Claude Desktop and the web, built to work best from a phone; on the web and Desktop, log in, start a new chat and click the sound wave symbol in the lower right corner, your prompt fills the chat input, and Stop leaves it; hands-free (default) and push-to-talk modes (the page doesn't say which apps have push-to-talk); voice settings in Settings > Capabilities > Voice settings (or Settings > General); voice language under Settings > Capabilities > Voice > Spoken language (or Settings > General > Voice > Language), separate from the display language, languages other than English in beta; starts with the model last used in text chat, model selector during a conversation; Claude Fable isn't available in voice mode; switching between text and voice; web search and connected tools; conversations count toward regular usage limits; the audio isn't kept by default, the transcript is saved in chat history, recordings can be shared on Free, Pro, Max and Ultra; troubleshooting (recognition: quiet place, push-to-talk, microphone permissions for Claude, normal pace; choppy: connection, other apps, battery; stops responding: usage limits, leave and re-enter, connection; interrupting: pause less, push-to-talk, quieter place); 'Interrupt if needed'; dictation vs voice mode; in Claude Cowork and Claude Code dictation is available but voice mode isn't; Enterprise owners who want voice mode disabled contact Support. Marked 'Updated over 3 weeks ago' when re-read on 2026-11-30. No macOS-specific steps, and nothing on a missing sound wave symbol."
    quote: "Check that your device's microphone permissions are enabled for Claude."
  - title: "Claude Academy: How to choose between Claude's Voice Mode and Dictation"
    url: "https://academy.claude.com/tutorials/how-to-choose-between-voice-mode-and-dictation"
    checked: 2026-11-30
    supports: "Dictation gets your words down and Claude replies in text; voice mode helps you work out what you think, a spoken conversation you can interrupt; if you want text back to read and reuse, use dictation; on paid plans voice can run on Opus and Sonnet as well as Haiku and reach connected apps; Claude doesn't detect your language automatically; push-to-talk is described for the iOS and Android apps; you can mute the mic in a voice conversation; uses such as weighing a decision, preparing for an interview or negotiation, practising a language, working through a dense document; start in one and finish in the other (sum up the plan, dictate the follow-up at your desk), since voice conversations are saved like any chat; voice mode on every plan, built first for the phone and also on the web and in the desktop app; dictation on the web, mobile and the desktop app."
  - title: "Claude Help Center: Install Claude Desktop"
    url: "https://support.claude.com/en/articles/10065433-install-claude-desktop"
    checked: 2026-11-30
    supports: "Claude Desktop needs macOS 13 (Ventura) or higher. Marked 'Updated over a week ago' when re-read on 2026-11-30."
    quote: "macOS: macOS 13 (Ventura) or higher"
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-11-30
    supports: "Quick entry's voice input: Caps Lock starts and stops dictation with real-time transcription; off by default because it takes over Caps Lock; macOS 14 or later and the Speech recognition permission for voice dictation. Marked 'Updated over 4 weeks ago'."
  - title: "Claude Code docs: Voice dictation"
    url: "https://code.claude.com/docs/en/voice-dictation"
    checked: 2026-11-30
    supports: "/voice enables dictation in the CLI; hold Space to record, or /voice tap and tap Space to start and again to stop; speech is transcribed live into the prompt; audio streams to Anthropic's servers for transcription; needs a claude.ai account (not an Anthropic API key, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry) and a local microphone (not cloud or SSH sessions); transcription doesn't consume Claude messages or tokens or count toward /usage; on macOS, microphone access for the terminal in System Settings → Privacy & Security → Microphone; hold detection needs key-repeat events, and /voice tap avoids that requirement."
  - title: "Apple Support: Control access to the microphone on Mac"
    url: "https://support.apple.com/guide/mac-help/control-access-to-the-microphone-on-mac-mchla1b1e1fe/mac"
    checked: 2026-11-30
    supports: "System Settings > Privacy & Security > Microphone, with access turned on or off for each app in the list; the Recording Indicator light in Control Center shows when the microphone is in use or has been used recently."
    quote: "Turn access to the microphone on or off for each app in the list."
  - title: "Apple Support: Dictate messages and documents on Mac"
    url: "https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac"
    checked: 2026-11-30
    supports: "Dictation enters text anywhere you can type; turn it on in System Settings > Keyboard > Dictation; start it with the Microphone key, the Dictation keyboard shortcut or Edit > Start Dictation."
  - title: "cl_quick README (v26.11.2)"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "The chat: the mic button left of Send starts macOS Dictation into the field; ⌘D does the same as a click, on and off. Read aloud: the speaker button reads a finished answer with the Mac's own voice, on the device; Claude's own voice isn't available to an app that runs claude -p. Intro: your own Claude Code answers on the profile's account and counts against its limits; the incognito sentences. Install: Apple silicon, macOS 13 or later, Claude Code signed in."
    quote: "Claude's own voice is not available to an app that runs `claude -p`"
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "The 26.11.2 entry: the mic button follows macOS's Dictation: Starting… until it really listens, on when Dictation was started by the Dictation key or shortcut too, and a quiet line if it never starts."
related:
  - /use-cases/claude-voice-input-mac/
  - /blog/claude-read-aloud/
  - /blog/claude-quick-entry/
  - /blog/claude-shortcut-mac/
---

Claude voice mode on a Mac runs in Claude Desktop: start a new chat, click the sound wave symbol, and talk while Claude talks back. Anthropic's help page calls it a beta feature on every plan, in Desktop, on the web and on mobile, and says it's built to work best from a phone. It isn't dictation, and it isn't in Claude Code. Anthropic's and Apple's pages were read on 30 November 2026.

## What is Claude voice mode?

Anthropic's help page describes it as complete spoken conversations with Claude: instead of typing and reading, you speak to Claude and listen to its replies. You can switch between text and voice in the same conversation, and Claude can use web search and the tools you've connected while you talk. Anthropic's Academy guide suggests uses such as weighing a decision, rehearsing an interview or a negotiation, practising a language, and asking your way through a dense document.

Dictation does less. Your words become text in the message box, and Claude replies in text the way it always does. The Academy guide puts the choice in terms of what you want back: text you can read and reuse means dictation, a back-and-forth means voice mode. Every dictation option on a Mac is compared on the page about [Claude voice input on a Mac](/use-cases/claude-voice-input-mac/).

## Does the Claude Mac app have voice mode?

Yes. The help page lists Claude Desktop among the places voice mode runs, and Anthropic's install page says Claude Desktop needs macOS 13 (Ventura) or higher. To start it:

1. Open Claude Desktop, log in and start a new chat.
2. Click the sound wave symbol in the lower right corner of the chat window.
3. Talk. Your words fill the chat input, and Claude answers when you finish.
4. Click **Stop** in the lower right corner to leave voice mode.

Voice mode starts with the model you last used in text chat, and the model selector works during a conversation. Claude Fable isn't available in it. Claude's voice comes from a preset list, under Settings > Capabilities > Voice settings, or Settings > General if Voice isn't there.

Hands-free is the default: Claude listens all the time and answers at natural pauses. The help page also describes push-to-talk, where you hold a button while you speak, for noisy places. It doesn't say which apps have it. Anthropic's Academy guide places push-to-talk in the iOS and Android apps. The same guide says you can mute the mic during a voice conversation whenever you don't want Claude listening.

Voice conversations count toward your regular usage limits. By default the audio isn't kept: your speech is converted to text, the recording is deleted, and the transcript goes into your chat history.

## Why Claude voice mode isn't working on your Mac

Anthropic's page has no macOS-specific steps and nothing about a missing sound wave symbol. These are the causes that Anthropic's and Apple's pages do name, roughly cheapest first.

1. **The microphone permission.** Anthropic's page says to check that your device's microphone permissions are enabled for Claude. Apple puts them in System Settings > Privacy & Security > Microphone, where you turn access on or off for each app in the list. The Recording Indicator in Control Center shows when a microphone is in use.
2. **Where you start it.** The steps start from a new chat. In Claude Cowork and Claude Code there's no voice mode at all, only dictation.
3. **Your organization.** The page tells an Enterprise owner who wants voice mode off for the organization to contact Support. On a work account it may be off for everyone; ask your admin.
4. **Claude doesn't recognize you.** Try a quieter place, push-to-talk, and a normal pace.
5. **Speech is choppy or cuts out.** Check the connection, close apps that use a lot of resources, and make sure the battery isn't low.
6. **Claude stops answering.** Check whether you've reached your usage limits, leave voice mode and go back in, and check the connection.
7. **Claude keeps interrupting.** Pause less between thoughts, switch to push-to-talk, or move somewhere quieter.

It works the other way too. If Claude is heading somewhere you didn't mean, the page says to just start talking, and Claude stops and listens.

## Claude Code's /voice is dictation, not voice mode

In the Claude Code terminal, `/voice` turns on dictation. You hold Space to speak your prompt, or run `/voice tap` and tap Space to start and again to stop, and the words are transcribed live into the prompt. Anthropic's docs say the audio streams to Anthropic's servers, and that it needs a claude.ai account and a local microphone. It isn't available when Claude Code runs on an Anthropic API key, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry, or in cloud and SSH sessions. Transcription doesn't use Claude messages or tokens.

On a Mac, the terminal app needs the same microphone permission as above. One check is specific to it: hold mode watches for key-repeat from your terminal, so if holding Space does nothing, the docs suggest `/voice tap`, which doesn't need it.

Quick Entry's Caps Lock is dictation as well. It's off by default, and needs macOS 14 or later and the Speech recognition permission; the [Claude Quick Entry](/blog/claude-quick-entry/) page has its setup. {{live:/blog/claude-push-to-talk/}}The keys you hold to dictate are compared on the page about [Claude push to talk](/blog/claude-push-to-talk/).{{/live}}

## What cl_quick has instead of voice mode

cl_quick is a free macOS menu bar app that opens a floating chat over any app. Your own Claude Code answers, on the profile's account, so each chat counts against that account's limits. It's independent, not affiliated with Anthropic, and it has no spoken conversation. It has a mic and a speaker.

The mic button, left of Send, starts macOS Dictation into the chat's field, and **⌘D** turns it on and off like a click. The mic follows macOS Dictation: it says "Starting…" until Dictation really listens, it's on when the Dictation key or shortcut started Dictation too, and a quiet line says so if it never starts. Apple's page has you turn Dictation on in System Settings > Keyboard > Dictation. What you dictate becomes a message like any other: quick chats are incognito, so nothing is saved on this Mac, and your messages still go to Anthropic under the profile's account. The [voice input page](/use-cases/claude-voice-input-mac/) covers the mic in full.

The speaker is Read aloud, on a finished answer. It reads the answer with the Mac's own voice, on the device; the README says Claude's own voice isn't available to an app that runs `claude -p`. The [Claude read aloud](/blog/claude-read-aloud/) page has the details.

## Voice mode or dictation: what each gives you

The Academy guide's short version: dictation gets your words down, and voice mode helps you work out what you think.

| | Claude voice mode | Quick Entry's Caps Lock | Claude Code's /voice | macOS Dictation | cl_quick's mic |
|---|---|---|---|---|---|
| Claude talks back | Yes | No | No | No | No |
| What you get | A spoken conversation | Text in a message | Text in the prompt | Text where the cursor is | Text in the chat's field |
| Usage limits | Counts toward them | Not stated | Transcription doesn't count | Not a Claude feature | The message counts, like any chat |
| Starts with | The sound wave symbol | Caps Lock | /voice, then Space | Its keyboard shortcut | The mic button or ⌘D |

For a long, rough request you'd like to read before sending, dictation fits. For thinking aloud with Claude answering, voice mode does.

You don't have to choose once. A voice conversation is saved like any other chat, so the Academy guide suggests talking a problem through in voice mode, asking Claude to sum up the plan, then opening the same chat at your desk and dictating the follow-up.

The [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/) page lists the keys that open Quick Entry and cl_quick.

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. [The install page](/install/) has the steps, and the [FAQ](/faq/) answers the short questions.
