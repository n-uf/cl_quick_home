---
title: "Claude voice input Mac: Quick Entry, voice mode, Dictation"
description: "Claude voice input Mac options: Quick Entry dictation, voice mode, Claude Code's /voice, macOS Dictation and cl_quick's mic, and what to check."
h1: "Claude voice input on a Mac: what each option does and where it fits"
mainKeyword: "claude voice input mac"
key: "Voice input on Mac"
kind: use-case
draft: false
published: 2026-12-05
updated: 2026-12-19
author: n-uf
takeaways:
  - "On a Mac you can talk to Claude through Quick Entry's Caps Lock dictation, the mic in Claude's message box, voice mode, /voice in Claude Code's terminal, or macOS Dictation in any text field."
  - "Dictation turns speech into text you can edit before sending. Voice mode is a spoken conversation where Claude talks back, and it counts toward your usage limits. Claude Code has dictation but no voice mode."
  - "Claude Code's /voice dictates into the terminal prompt: hold Space, or tap with /voice tap. Anthropic's docs say its audio streams to Anthropic's servers, and it needs a claude.ai sign-in and a microphone."
  - "cl_quick's mic button, left of Send, starts macOS Dictation into the chat's field, and ⌘D turns it on and off from the keyboard. With Dictation off in macOS, it says once where to turn it on."
  - "cl_quick is independent and not affiliated with Anthropic. What you dictate becomes a message that still goes to Anthropic under the profile's account."
faq:
  - q: "How do I use voice input with Claude on a Mac?"
    a: "In Claude Desktop, turn on the quick entry voice shortcut (Caps Lock, off by default, macOS 14 or later), press the mic in the message box, or start voice mode from the sound wave symbol. In any text field macOS Dictation works too: turn it on in System Settings > Keyboard > Dictation, then use its shortcut."
  - q: "What is the difference between Claude dictation and voice mode?"
    a: "Dictation turns your speech into text so you can send a written prompt, and Claude replies in text. Voice mode is a spoken conversation where Claude talks back. Anthropic's help page says voice conversations count toward your regular usage limits."
  - q: "Why is Claude dictation not working on my Mac?"
    a: "Start with the causes the sources name. For Quick Entry voice: the voice shortcut is off by default, it needs macOS 14 or later, and it needs the Speech recognition permission in System Settings > Privacy & Security. For macOS Dictation, Apple lists Dictation being off, the wrong language or shortcut, and microphone problems."
  - q: "Which Claude voice options are hold-to-talk, and which are tap?"
    a: "Claude Code's /voice holds Space to record by default, and /voice tap makes it tap to start and again to send. Claude's voice mode has a push-to-talk mode that Anthropic's Academy guide places in the iOS and Android apps. Quick Entry's Caps Lock, macOS Dictation and cl_quick's ⌘D press once to start, again to stop."
  - q: "How does the mic button in cl_quick work?"
    a: "It starts macOS Dictation into the chat's field. ⌘D does the same from the keyboard, on and off, also for a Dictation macOS's own shortcut started. A click again, sending, a new chat or hiding the window stops it. The button says \"Starting…\" until Dictation listens. If Dictation is off in macOS, cl_quick says once where to turn it on."
sources:
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-11-16
    supports: "Voice input as one of three capabilities; Caps Lock to start and stop, real-time transcription, the arrow to send; the voice shortcut off by default because it takes over Caps Lock; the voice dictation prompt (Turn on shortcut, Continue); Settings > Desktop app with Caps Lock, a custom shortcut or disabling it; macOS 14 or later for voice; Speech recognition permission in System Settings > Privacy & Security; Claude Desktop installed and running; transcribed text sent to Claude as part of the message. Marked 'Updated over 2 weeks ago' when re-read on 2026-11-16."
    quote: "disabled by default because it takes over your Caps Lock key"
  - title: "Claude Help Center: Use voice mode"
    url: "https://support.claude.com/en/articles/11101966-use-voice-mode"
    checked: 2026-11-30
    supports: "Voice mode is a spoken conversation; beta on all plans on Claude Mobile, Claude Desktop and the web, built to work best from your phone; on web and Desktop, log in, start a new chat and click the sound wave symbol in the lower right corner, and Stop leaves it; hands-free (default) and push-to-talk, with no list of which apps have push-to-talk; voice conversations count toward regular usage limits; the audio isn't kept by default, the transcript is saved in chat history; troubleshooting (microphone permissions enabled for Claude; usage limits; connection; a quieter place or push-to-talk); an Enterprise owner who wants voice mode off contacts Support; in Claude Cowork and Claude Code, dictation is available but voice mode isn't. Also on the page: the plans are Free, Pro, Max, Ultra, Team and Enterprise; voice settings in Settings > Capabilities > Voice settings (or Settings > General); voice language under Settings > Capabilities > Voice > Spoken language (or Settings > General > Voice > Language), separate from the display language, languages other than English in beta; voice mode starts with the model last used in text chat, with a model selector during a conversation, and Claude Fable isn't available in it; switching between text and voice; web search and connected tools; recordings can be shared on Free, Pro, Max and Ultra; troubleshooting for recognition (a quiet place, push-to-talk, microphone permissions for Claude, a normal pace), choppy speech (connection, other apps, battery), Claude not responding (usage limits, leave and re-enter, connection) and interrupting (pause less, push-to-talk, a quieter place); 'Interrupt if needed'; dictation versus voice mode. No macOS-specific steps, and nothing on a missing sound wave symbol. Re-read on 2026-11-30."
    quote: "Voice conversations count toward your regular usage limits"
  - title: "Claude Help Center: Use dictation on Claude Mobile"
    url: "https://support.claude.com/en/articles/10065434-use-dictation-on-claude-mobile"
    checked: 2026-12-03
    supports: "Dictation turns speech into text so you can send a written prompt and Claude replies in text; voice mode is a full spoken conversation; describes Claude for iOS and Android; the first use of dictation asks for a language; 12 languages (English, French, German, Hindi, Italian, Japanese, Korean, Portuguese, Russian, Spanish, Turkish, Ukrainian), all but English in beta; by default the audio is deleted after conversion. Re-read on 2026-12-03."
  - title: "Claude Academy: How to choose between Claude's Voice Mode and Dictation"
    url: "https://academy.claude.com/tutorials/how-to-choose-between-voice-mode-and-dictation"
    checked: 2026-11-30
    supports: "Dictation is the mic in the message box; in the desktop app you press the mic, speak and send; dictation is available on the web, mobile and the desktop app; dictation gets your words down and Claude replies in text, voice mode is a spoken conversation you can interrupt; push-to-talk is described for the iOS and Android apps; Claude doesn't detect your language automatically in voice mode; if you want text back to read and reuse, use dictation, and voice mode helps you work out what you think; on paid plans voice can run on Opus and Sonnet as well as Haiku and reach connected apps; you can mute the mic in a voice conversation; uses such as weighing a decision, preparing for an interview or negotiation, practising a language and working through a dense document; start in one and finish in the other (sum up the plan, dictate the follow-up at your desk), since voice conversations are saved like any chat; voice mode is on every plan, built first for the phone and also on the web and in the desktop app. (Its 'At a glance' table loads in the browser only and wasn't read.)"
  - title: "Claude Code docs: Voice dictation"
    url: "https://code.claude.com/docs/en/voice-dictation"
    checked: 2026-12-03
    supports: "/voice enables dictation in the Claude Code CLI; /voice hold, /voice tap and /voice off set the mode; hold mode is the default, Space is held with a brief warmup because Claude Code detects a held key by key-repeat events (footer 'keep holding…' then 'listening…'), the transcript waits for Enter unless autoSubmit is set (three words or more); tap mode submits on the second tap when the transcript is three words or more; the key is voice:pushToTalk, rebindable in ~/.claude/keybindings.json, Caps Lock can't be bound; audio streams to Anthropic's servers for transcription and is not processed locally; needs a claude.ai account (not an Anthropic API key directly, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry) and a local microphone, not cloud or SSH sessions; transcription doesn't consume Claude messages or tokens and doesn't count toward /usage; dictation uses the language setting, twenty supported languages, English when empty, with a warning and English fallback for others; the troubleshooting list (needs a Claude subscription, isn't available with a provider, Microphone access is denied, paused after repeated failures, No audio detected, Voice connection failed, WebSocket upgrade rejected, No speech detected) and the tccutil reset Microphone fix with a bundle ID (com.apple.Terminal, com.googlecode.iterm2). Also on the page: speech is transcribed live into the prompt so voice and typing mix in one message; the VS Code extension supports dictation with the same account requirement, not in VS Code Remote sessions (SSH, Dev Containers, Codespaces) because the microphone is local; /voice runs a microphone check that on macOS triggers the permission prompt for the terminal, and shows 'Turned on voice mode (hold). Hold space to record. Dictation language: en (/config to change).'; the setting persists across sessions or is set in the user settings file; the 'hold space to speak' footer hint for the first three sessions, not with a custom status line; tuned for coding vocabulary (regex, OAuth, JSON, localhost) with the project and git branch names as hints; tap-mode recordings that stop by themselves keep the words in the prompt unsent, with a footer message starting 'dictation stopped'; Esc or Ctrl+C cancels a dictation with no panel, question or permission prompt open, stops the microphone, discards the transcript and restores the prompt; dictation uses the language setting, English when empty, a name or BCP 47 code, set in /config, with the warning and English fallback for an unsupported language without changing text responses; the troubleshooting entries (/voice needs a Claude subscription, /voice isn't available with <provider>, Voice mode needs a Claude.ai account, disabled by your organization's policy, Microphone access is denied, Voice input is failing repeatedly and has been paused, No audio detected from microphone, Voice connection failed, Voice stream error: WebSocket upgrade rejected with HTTP <status>, No speech detected, garbled or wrong language); when the terminal isn't listed in macOS Microphone settings, tccutil reset Microphone <bundle-id> (com.apple.Terminal, com.googlecode.iterm2; osascript -e 'id of app \"AppName\"' finds an ID), the warning about running it without a bundle ID, quit with Cmd+Q and reopen, run /voice. Folded in from the Claude Code voice input, speech to text and push to talk pages, whose notes were read on 2026-11-30 and 2026-12-03."
    quote: "Voice dictation streams your recorded audio to Anthropic’s servers for transcription."
  - title: "Apple Support: Dictate messages and documents on Mac"
    url: "https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac"
    checked: 2026-11-16
    supports: "Dictation enters text anywhere you can type; turn it on in System Settings > Keyboard > Dictation; start with the Microphone key, the Dictation keyboard shortcut or Edit > Start Dictation; stop with Escape, the Microphone key or the shortcut; stops after 30 seconds without speech; spoken punctuation, 'new line' and 'new paragraph'; on Apple silicon you can type while speaking; shortcut, languages and microphone source in Keyboard settings; Keyboard settings say whether general text Dictation is processed on the device; with Voice Control on, standard Dictation isn't available."
  - title: "Apple Support: If Dictation on Mac doesn't work as expected"
    url: "https://support.apple.com/guide/mac-help/if-dictation-on-mac-doesnt-work-as-expected-mchlc480652b/mac"
    checked: 2026-11-16
    supports: "Dictation on in Keyboard settings; correct language and region; correct shortcut; an external microphone connected and selected, with enough input volume; the microphone not obstructed; speaking at a normal volume; background noise or a headset; an internet connection may be needed, and Keyboard settings say whether one is."
  - title: "Apple: macOS Golden Gate Feature Availability"
    url: "https://www.apple.com/macos/feature-availability/"
    checked: 2026-12-03
    supports: "The Dictation section lists the languages and regions for Dictation, and a separate list headed 'Dictation: On-Device and Modeless Dictation' with the note 'Requires download of speech models.' Russian (Russia) is on both lists; Ukrainian (Ukraine) is on the Dictation list and not on the on-device list."
  - title: "Claude Code docs: All settings (voice, language)"
    url: "https://code.claude.com/docs/en/settings-reference"
    checked: 2026-12-03
    supports: "The voice setting: Claude Code writes the object when you run /voice; enabled, autoSubmit (hold mode only) and mode (hold or tap); unset means dictation is off; with enabled true and mode unset Claude Code uses hold. The language setting makes Claude respond in another language, and the same value sets the dictation language."
  - title: "Claude Help Center: Share your voice recordings with Anthropic"
    url: "https://support.claude.com/en/articles/17644704-share-your-voice-recordings-with-anthropic"
    checked: 2026-12-03
    supports: "By default Anthropic doesn't keep the audio from voice mode conversations or dictated prompts: speech is converted to text, the recording is deleted, the text is saved in chat history; sharing is available only on Claude for iOS and Android, the setting doesn't appear on the web or in Claude Desktop, and Anthropic doesn't keep recordings from voice mode or dictation there."
    quote: "we don't keep recordings from voice mode or dictation there"
  - title: "Apple Support: Control access to the microphone on Mac"
    url: "https://support.apple.com/guide/mac-help/control-access-to-the-microphone-on-mac-mchla1b1e1fe/mac"
    checked: 2026-11-30
    supports: "System Settings > Privacy & Security > Microphone, with access turned on or off for each app in the list; the Recording Indicator in Control Center shows when the microphone is in use."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "The chat (the mic button left of Send starts macOS Dictation into the field; cl_quick stays in the background and the panel takes the keyboard as it does for the shortcut, so Dictation types into the field and not the app behind; a click again, sending, a new chat or hiding stops it; with Dictation off in macOS it says once where to turn it on; ⌘D does the same as a click, on and off, also for a Dictation macOS's own shortcut started, and is in the keys button's list; Return while dictating stops it and shows the text, Return again sends it; the field grows with what you dictate; Read aloud: the speaker button at the end of a finished answer's footer reads the answer with the Mac's own voice, on the device, and nothing is kept); Settings ▸ General ▸ App ▸ Dictation (Shows text first by default, or Sends at once); Settings ▸ General ▸ App ▸ Shortcut (⌃⇧Space by default on a new install); Intro (the floating chat, your own Claude Code, quick chats are incognito, the exact sentence); Install (Apple silicon, macOS 13 or later, Claude Code signed in). Source copy: sources/README-v26.11.2.md, the README at the v26.11.2 tag."
    quote: "With Dictation off in macOS it says once where to turn it on."
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "The 26.11.2 entry: the mic button follows macOS's Dictation: Starting… until it really listens, on when Dictation was started by the Dictation key or shortcut too, and a quiet line if it never starts."
related:
  - /use-cases/claude-code-floating-window/
  - /blog/claude-read-aloud/
  - /blog/claude-shortcut-mac/
  - /
---

Claude voice input on a Mac comes in several kinds, and they aren't the same feature. Claude Desktop has Quick Entry's Caps Lock dictation and a mic in the message box, both of which turn speech into text, plus voice mode, a spoken conversation where Claude talks back. Claude Code has `/voice` in the terminal. macOS has its own Dictation for any text field. And cl_quick, a free Mac app independent of Anthropic, has a mic button that starts macOS Dictation. Below is each one, from Anthropic's and Apple's own pages, read between 16 November and 3 December 2026.

## Claude voice input on a Mac, side by side

| Option | Where | What your speech becomes | Worth knowing |
|---|---|---|---|
| Quick Entry voice | Claude Desktop, over any app | Text in a quick entry message | Caps Lock, off by default; macOS 14 or later |
| Dictation | The mic in Claude's message box | Text in your message | On the web, mobile and the desktop app |
| Voice mode | Claude Desktop, the web, mobile | A spoken conversation | Beta; counts toward usage limits |
| `/voice` in Claude Code | A terminal | Text in the prompt | Needs a claude.ai sign-in and a microphone |
| macOS Dictation | Any app on your Mac | Text where the cursor is | Set up in System Settings > Keyboard |
| cl_quick's mic button | cl_quick's chat | Text in the chat's field | Starts macOS Dictation; ⌘D toggles it |

Which one fits depends on two things: whether you want a conversation or a draft, and which app you're typing in.

## What Claude's own apps offer

**Quick Entry voice.** Anthropic's page on quick entry in Claude Desktop lists voice input as one of three capabilities: press Caps Lock, dictate, and see your words transcribed in real time. The voice shortcut is off by default because it takes over your Caps Lock key. You turn it on from the voice dictation prompt (tick **Turn on shortcut**, click **Continue**) and manage it in Settings > Desktop app, where you can choose Caps Lock, a custom keyboard shortcut, or turn it off. Press Caps Lock to start, press it again when you finish, check the text, and click the arrow to send. It needs macOS 14 or later and the Speech recognition permission, which you'll find in System Settings > Privacy & Security. The page says the transcribed text goes to Claude as part of your message, like anything you type.

**Dictation in the message box.** Anthropic's help page for Claude Mobile says dictation turns your speech into text so you can send a written prompt, and Claude replies in text. That page covers the iOS and Android apps. Anthropic's Claude Academy guide says dictation is the mic in the message box and is available on the web, mobile and the desktop app. In the desktop app, you press the mic, speak and send.

**Voice mode.** Anthropic describes voice mode as a full spoken conversation: you talk, Claude talks back. It's a beta feature on all plans, on Claude Mobile, Claude Desktop and the web, though Anthropic says it's built to work best from your phone. On the web and in Desktop, you start it with the sound wave symbol in the lower right corner of the chat window. It runs hands-free by default, with Claude listening and answering at natural pauses, or push-to-talk, where you hold a button. Its page says voice conversations count toward your regular usage limits.

Voice mode starts with the model you last used in text chat, and Claude Fable isn't available in it. Anthropic's Academy guide suggests talking a problem through in voice mode, asking Claude to sum up the plan, then dictating the follow-up in the same chat at your desk, since a voice conversation is saved like any other.

## Claude Code's /voice: hold or tap, and language

Run `/voice` in a Claude Code session and it checks the microphone, which on a Mac brings up the permission prompt for your terminal if it was never granted. Anthropic's docs, read on 3 December 2026, show the reply "Turned on voice mode (hold). Hold space to record." `/voice hold`, `/voice tap` and `/voice off` pick the mode directly. The setting stays on across sessions, as a `voice` object in your user settings file; with `enabled` true and no `mode`, Claude Code uses hold. It needs a claude.ai sign-in and a microphone on the machine in front of you, so not a cloud or SSH session, and the audio streams to Anthropic's servers. Transcription doesn't consume Claude messages or tokens and doesn't count toward the limits shown in `/usage`.

- **Hold** is the default. Recording runs while you hold Space and stops when you let go. Claude Code spots a held key by watching for key-repeat, so there's a brief warmup ("keep holding…", then "listening…"). The transcript lands at the cursor and waits for Enter, unless `autoSubmit` is set, which sends on release for a transcript of three words or more.
- **Tap**: tap Space on an empty prompt to start and again to stop. Three words or more are sent; a shorter transcript is inserted but not sent.
- The key is the `voice:pushToTalk` action in `~/.claude/keybindings.json`, and a custom key replaces Space. A modifier combination such as `meta+k` starts on the first keypress. Caps Lock shows an error if you bind it.

Dictation uses the same `language` setting as Claude's replies: twenty languages, and English when it's empty. A language outside the list gets a warning and English dictation, while Claude's text answers keep the language you set. Set it in `/config`.

## macOS Dictation, in any app

Apple's page says Dictation lets you speak to enter text anywhere you can type it. You turn it on in System Settings > Keyboard > Dictation. To start, press the Microphone key if your Mac has one, use the Dictation keyboard shortcut, or choose Edit > Start Dictation. To stop, press Escape, the Microphone key or the shortcut. It also stops on its own after 30 seconds without speech.

More from the same page:

- On a Mac with Apple silicon you can keep typing while you speak.
- You can say the name of a punctuation mark, or "new line" and "new paragraph".
- The shortcut, the languages and the microphone source are set in Keyboard settings.
- Keyboard settings also show whether general text Dictation is processed on your Mac. Apple points you there rather than giving one answer.
- If Voice Control is on, standard Dictation isn't available.

None of this is specific to Claude. Dictation works anywhere you can type, so any message box that takes typing can use it, Claude's included. For Claude voice input on a Mac where an app offers none of its own, this is the one to use.

## Where the audio goes, and which language each option hears

- **macOS Dictation.** The answer is on your Mac. Apple's page says the text below Dictation in Keyboard settings tells you whether what you say, and its transcripts, are processed on your device and not sent to Siri servers, for general text such as messages and notes.
- **Claude Code's `/voice`.** Anthropic's docs say the audio is streamed to its servers for transcription and none of it is processed locally.
- **Quick Entry and the message-box mic.** Anthropic's pages say the transcribed text goes to Claude as part of your message. They don't say whose service does the transcribing.
- **Recordings.** Anthropic's help page says that by default it doesn't keep the audio from voice mode or dictated prompts: the speech becomes text, the recording is deleted and the text stays in your chat history. Sharing recordings is opt-in and only on Claude for iOS and Android; on the web and in Claude Desktop the page says it keeps none.

The language is set in a different place for each option, and the lists differ. macOS Dictation: System Settings > Keyboard > Dictation, then Edit next to Languages; Apple's availability page has a Dictation list and a shorter on-device one, and Ukrainian is on the first only. Claude for iOS and Android asks for a language the first time you dictate and lists 12. Voice mode has its own language setting under Settings > Capabilities > Voice.

## The mic button in cl_quick's chat

cl_quick is a macOS menu bar app that opens a floating chat over any app on a shortcut (⌃⇧Space on a new install), answered by your own Claude Code. The [Claude Code floating window](/use-cases/claude-code-floating-window/) page shows the chat.

![cl_quick bar while the mic button is dictating](/img/qc-dictating.webp "cl_quick's chat bar, drawn from sample data, with the mic button left of Send lit while Dictation runs.")

The mic button sits at the end of the controls row, left of Send, and starts macOS Dictation into the field. cl_quick stays in the background, and its panel takes the keyboard the way it does for the shortcut. So the words go into the chat's field, not into the app behind. A second click on the mic, sending, a new chat or hiding the window stops it. **⌘D** does what a click does, on and off, from the keyboard, and it works on a Dictation that macOS's own shortcut started, too. If Dictation is off in macOS, cl_quick says once where to turn it on.

The button follows macOS's Dictation. It says "Starting…" until Dictation is really listening, it is on when the Dictation key or shortcut started it rather than a click on the mic, and a quiet line tells you if Dictation never starts.

What lands in the field is text you can edit before you send it. Return while dictating stops Dictation and shows the text, and Return again sends it. **Settings ▸ General ▸ App ▸ Dictation** can make the first Return send at once instead: **Shows text first** is the default, **Sends at once** the other choice. The field grows with what you dictate. The text is then your message to Claude Code. cl_quick's quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account. How Dictation handles the audio is Apple's side, and Keyboard settings say where it's processed. For the other direction, the speaker button at the end of a finished answer reads it aloud in the Mac's own voice, on the device.

## When Claude voice input on a Mac doesn't work

These are only the causes a source names, grouped by where you're dictating.

### macOS Dictation and cl_quick

Dictation is also what cl_quick's mic button uses, and the README names one cause for it: Dictation off in macOS, which cl_quick points out once. Apple's troubleshooting page lists: Dictation turned on in Keyboard settings; the right language and region; the right Dictation shortcut; an external microphone connected and selected in Sound or Keyboard settings, with enough input volume; nothing covering the microphone; speaking at a normal volume; less background noise, or a headset; and an internet connection, which Dictation may need.

### Quick Entry

Anthropic's page names three requirements. The voice shortcut is off by default, so turn it on. You need macOS 14 or later. And it needs the Speech recognition permission in System Settings > Privacy & Security. Claude Desktop must also be installed and running.

### Claude Code's /voice

If `/voice` won't start or record, the messages on Anthropic's troubleshooting list point at a few causes:

- **No claude.ai sign-in in use** (`/voice needs a Claude subscription`, `/voice isn't available with <provider>`). An `ANTHROPIC_API_KEY`, an `apiKeyHelper` setting or a third-party provider takes precedence: remove it, restart Claude Code, run `/login`.
- **An organization policy** that turns dictation off. Ask your administrator.
- **`Microphone access is denied`**: System Settings → Privacy & Security → Microphone, turn on your terminal app, run `/voice` again. If the terminal isn't in that list, reset its permission with `tccutil reset Microphone <bundle-id>` (`com.apple.Terminal` or `com.googlecode.iterm2`), quit it with Cmd+Q and run `/voice` again. Without a bundle ID the command takes the microphone from every app on your Mac, Zoom and Slack included.
- **`No audio detected`**: make the right microphone the default input in System Settings → Sound → Input and check its level.
- **Holding Space only types spaces**: dictation is off, so run `/voice hold`. If one or two spaces appear and then nothing, hold detection can't see the key-repeat; `/voice tap` avoids that.

### Voice mode

Voice mode starts in Claude Desktop from a new chat: click the sound wave symbol in the lower right corner, talk, and click **Stop** to leave. Anthropic's help page, read on 30 November 2026, has no macOS-specific steps and nothing about a missing sound wave symbol. The causes it does name, cheapest first:

1. **The microphone permission for Claude.** Apple puts it in System Settings > Privacy & Security > Microphone, where you turn access on or off for each app.
2. **Where you start it.** There's no voice mode in Claude Cowork or Claude Code, only dictation.
3. **Your organization.** The page tells an Enterprise owner who wants voice mode off to contact Support, so on a work account it may be off for everyone.
4. **Recognition and connection.** Try a quieter place, push-to-talk and a normal pace; for choppy speech check the connection; if Claude stops answering, check whether you've reached your usage limits, then leave voice mode and go back in.

## When each kind of Claude voice input on a Mac fits

For a spoken back-and-forth, use voice mode. For a quick question over any app with Claude Desktop, use Quick Entry's Caps Lock. For a long dictated draft in any text field, use macOS Dictation. For a Claude Code prompt in a terminal, use `/voice`. For a Claude Code side question you'd rather say than type, use cl_quick's mic button. Quick Entry's setup and the keys Anthropic documents are on the [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/) page.

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in: see [the install page](/install/) and the [FAQ](/faq/).
