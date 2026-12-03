---
title: "Claude speech to text on Mac: Dictation and Claude's own"
description: "Claude speech to text on a Mac: macOS Dictation, Claude Desktop's mic, Quick Entry's Caps Lock and /voice in Claude Code, and where each one's audio goes."
h1: "Claude speech to text on a Mac: four ways in, and where the audio goes"
mainKeyword: "claude speech to text"
kind: how-to
draft: false
published: 2026-12-03
updated: 2026-12-03
author: n-uf
takeaways:
  - "Speech reaches Claude as text on a Mac four ways: macOS Dictation in any text field, the mic in Claude's message box, Quick Entry's Caps Lock, and /voice in Claude Code. Only /voice's tap mode sends by default, and only a transcript of three words or more."
  - "Apple's Keyboard settings say whether macOS Dictation for general text runs on your Mac and stays off Siri servers. Anthropic's docs say /voice streams audio to Anthropic's servers and isn't processed locally."
  - "Anthropic's pages don't say where Quick Entry's transcription runs. They say the text goes to Claude as part of your message, and that Anthropic doesn't keep dictation recordings on the web or in Claude Desktop."
  - "Claude dictation language is set separately for each option, and the lists differ: 20 for Claude Code's /voice, 12 for dictation in the Claude mobile apps, and Apple's own list for Dictation with a shorter one for on-device dictation."
faq:
  - q: "Does macOS Dictation send my speech to Apple?"
    a: "Not always, and your Keyboard settings say which. Apple's page says the text below Dictation in System Settings > Keyboard tells you whether what you say, and its transcripts, are processed on your Mac and not sent to Siri servers. That covers general text such as messages and notes, not dictating in a search box."
  - q: "Where does Quick Entry's dictation get transcribed?"
    a: "Anthropic's pages don't say. The Quick Entry help page says your speech is transcribed to text in real time and the text goes to Claude as part of your message. It also asks for the macOS Speech recognition permission. Which company's service does the transcribing isn't stated, so don't assume either one."
  - q: "Can I check the text before it's sent to Claude?"
    a: "Yes, in most cases. macOS Dictation, the mic in Claude's message box and Quick Entry all leave the text for you to read and send. Claude Code's /voice does too in hold mode, its default, unless you turn on autoSubmit: release the key, then press Enter. In tap mode, the second tap sends a transcript of three words or more."
  - q: "Can the Claude API turn audio into text?"
    a: "Anthropic's pages list no way to do it, as of 3 December 2026. The models overview says current models take text and image input and give text output, and neither it nor the features overview lists audio input or a speech-to-text endpoint. To get spoken words into a prompt, transcribe them first with one of the options here."
  - q: "How do I change the dictation language on a Mac?"
    a: "Open System Settings > Keyboard, go to Dictation, click Edit next to Languages and select a language and region. With more than one set up, Apple's page says you can switch while dictating: click the language next to the cursor, or press the Globe key if your Mac has one. Not every language is available."
sources:
  - title: "Apple Support: Dictate messages and documents on Mac (macOS 27 Golden Gate)"
    url: "https://support.apple.com/guide/mac-help/use-dictation-mh40584/mac"
    checked: 2026-12-03
    supports: "The guide shown for macOS 27 Golden Gate (older versions selectable). Dictation enters text anywhere you can type; the note that Keyboard settings say whether voice inputs and transcripts for general text Dictation (messages and notes, not a search box) are processed on the device and not sent to Siri servers; not available in all languages or regions; with Apple Intelligence in macOS 27, an on-device model improves spelling, punctuation and capitalization (English, Mac models with M3 and later and at least 12 GB of unified memory); Voice Control on means standard Dictation isn't available; turn on in System Settings > Keyboard > Dictation, then Enable; the prompt to share audio recordings (Share Audio Recordings or Not Now) and where to change it (Privacy & Security > Analytics & Improvements > Improve Siri & Dictation); start with the Microphone key, the Dictation shortcut or Edit > Start Dictation; press and hold the Microphone key activates Siri; stop with Escape, the Microphone key or the shortcut; no timeout, and it stops after 30 seconds without speech; type while you speak on Apple silicon; the Shortcut pop-up and Customize (Option-Z); Languages > Edit, switching language by clicking the language next to the cursor. Re-read 2026-12-03 for the languages section: 'Dictate in another language' says you can change the language you dictate in or set up Dictation for multiple languages and switch as needed; Keyboard settings > Dictation, Edit next to Languages, select a language and region (deselect to remove); with more than one language you can switch while dictating by clicking the language next to the cursor (shown as abbreviations or characters) or pressing the Globe key (if available) and choosing one; the page says nothing about following the keyboard's input source. Apple has no separate 'Change Dictation settings' page for macOS 27 in this guide: that address shows this same page."
    quote: "With Dictation, you can speak to enter text anywhere you can type it."
  - title: "Apple Support: If Dictation on Mac doesn't work as expected (macOS 27 Golden Gate)"
    url: "https://support.apple.com/guide/mac-help/if-dictation-on-mac-doesnt-work-as-expected-mchlc480652b/mac"
    checked: 2026-12-03
    supports: "You may need an internet connection; Keyboard settings say whether you need one or whether general text Dictation is processed on your device. If your Mac has trouble recognizing dictated text, one listed fix is 'Choose the correct language and region.'"
  - title: "Apple: macOS Golden Gate Feature Availability"
    url: "https://www.apple.com/macos/feature-availability/"
    checked: 2026-12-03
    supports: "The Dictation section lists the languages and regions for Dictation, and a separate list headed 'Dictation: On-Device and Modeless Dictation' with the note 'Requires download of speech models.' Russian (Russia) is on both lists; Ukrainian (Ukraine) is on the Dictation list and not on the on-device list."
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-12-03
    supports: "Quick entry on all plans in Claude Desktop on macOS; voice input with Caps Lock and real-time transcription; macOS 14 or later for voice dictation; Claude Desktop installed and running (can be in the background); 'The voice dictation shortcut is disabled by default because it takes over your Caps Lock key'; press Caps Lock to start, again to stop, review, then the arrow to send; the Voice shortcut menu (Caps Lock, custom, off) in Settings > Desktop app; the Speech recognition permission in System Settings > Privacy & Security; the FAQ answer that dictation transcribes in real time and the text is sent to Claude as part of the message. The page doesn't say where the transcription runs. Dated November 2, 2026."
    quote: "The transcribed text is sent to Claude as part of your message, just like any other text input."
  - title: "Claude Help Center: Use dictation on Claude Mobile"
    url: "https://support.claude.com/en/articles/10065434-use-dictation-on-claude-mobile"
    checked: 2026-12-03
    supports: "Dictation on all plans, non-English languages in beta; dictation turns speech into text and Claude replies in text; the 12 languages (English, French, German, Hindi, Italian, Japanese, Korean, Portuguese, Russian, Spanish, Turkish, Ukrainian); by default the audio is deleted after conversion. Describes Claude for iOS and Android. Marked 'Updated yesterday' on 2026-12-03; the list is unchanged. First use of dictation asks you to select your preferred language; to change it, open the side menu, tap the gear (or your initials or photo) to open Settings; on Free, Pro, Max and Ultra plans tap 'Voice and dictation', then 'Language' under Dictation; on Team and Enterprise plans tap 'Voice', then 'Language'."
  - title: "Claude Help Center: Share your voice recordings with Anthropic"
    url: "https://support.claude.com/en/articles/17644704-share-your-voice-recordings-with-anthropic"
    checked: 2026-12-03
    supports: "By default Anthropic doesn't keep the audio from voice mode conversations or dictated prompts: speech is converted to text, the recording is deleted, the text is saved in chat history; sharing is available only on Claude for iOS and Android, the setting doesn't appear on the web or in Claude Desktop, and Anthropic doesn't keep recordings from voice mode or dictation there."
    quote: "we don't keep recordings from voice mode or dictation there"
  - title: "Claude Help Center: Use voice mode"
    url: "https://support.claude.com/en/articles/11101966-use-voice-mode"
    checked: 2026-12-03
    supports: "Dictation converts speech to text, voice mode is a two-way conversation; in Claude Cowork and Claude Code, dictation is available but voice mode isn't. Voice mode supports many more languages than English (beta) on all plans, on Claude Mobile, Claude Desktop and the web; set it under Settings > Capabilities > Voice > Spoken language, or Settings > General > Voice > Language if Voice isn't there; changing the app's display language doesn't change the voice language; you can also ask Claude to switch languages during a voice conversation. Marked 'Updated today' on 2026-12-03. Re-read 2026-12-03 (second lane): the Cowork and Claude Code answer now opens 'In the new Claude experience, voice mode works in any conversation, including ones where Claude is working on a task' and still says dictation is available there but voice mode isn't; the page body doesn't use that answer."
  - title: "Claude Academy: How to choose between Claude's Voice Mode and Dictation"
    url: "https://academy.claude.com/tutorials/how-to-choose-between-voice-mode-and-dictation"
    checked: 2026-12-03
    supports: "Anthropic's own Academy site. Dictation is 'like typing with your voice': on a computer you press the mic, speak and send when ready; your speech becomes text in the message box, where you can edit it before sending; Claude replies in text; dictation is available on the web, mobile and the desktop app. For voice mode, Claude doesn't detect your language automatically: pick it in settings, or prompt Claude to switch, before you start."
  - title: "Claude Code docs: Voice dictation"
    url: "https://code.claude.com/docs/en/voice-dictation"
    checked: 2026-12-03
    supports: "/voice turns dictation on in the Claude Code CLI; the audio streams to Anthropic's servers for transcription and is not processed locally; needs a claude.ai account (not an Anthropic API key, Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry) and a local microphone, and doesn't work in cloud or SSH sessions; transcription doesn't consume Claude messages or tokens and doesn't count toward /usage; the VS Code extension also supports it; hold mode (the default) inserts the transcript and waits for Enter unless autoSubmit is set; tap mode submits after the second tap when the transcript is three words or more, fewer words are inserted but not submitted; the 20 dictation languages and the language setting (empty means English; an unsupported language makes /voice warn on enable and fall back to English for dictation only, Claude's text responses unaffected). Re-read 2026-12-03 (second lane): in the VS Code extension an empty language setting uses VS Code's accessibility.voice.speechLanguage before English, hence 'in a terminal' on the page."
    quote: "Voice dictation streams your recorded audio to Anthropic's servers for transcription."
  - title: "Claude Platform docs: Models overview"
    url: "https://platform.claude.com/docs/en/models/overview"
    checked: 2026-12-03
    supports: "All current models support text and image input and text output. Neither this page nor the Features overview (https://platform.claude.com/docs/en/build-with-claude/overview, fetched the same day) lists audio input."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-03
    supports: "The mic button left of Send starts macOS Dictation into the chat's field. Source copy: sources/README-v26.11.2.md, the README at the v26.11.2 tag."
related:
  - /blog/claude-quick-entry/
  - /blog/claude-shortcut-mac/
  - /use-cases/claude-code-floating-window/
---

Claude speech to text on a Mac comes from four places. macOS Dictation is Apple's and works in any text field. Claude Desktop has a mic in the message box, and Quick Entry dictates on Caps Lock. Claude Code has `/voice`. All four turn your words into text before Claude sees them, and by default all but one leave that text for you to send. The exception is Claude Code's tap mode, which sends a transcript of three words or more on its own. What differs is where your audio goes, and Apple's and Anthropic's pages answer that differently. This page follows them as they read on 3 December 2026. n-uf, which publishes this site, is independent and not affiliated with Anthropic or Apple.

## Four ways to get Claude speech to text on a Mac

| Option | Where it works | Who transcribes, per the owner's page | The audio |
|---|---|---|---|
| macOS Dictation | Any text field | Apple. Keyboard settings say whether general text is processed on your Mac | Apple asks if you want to share recordings; Not Now declines |
| The mic in Claude's message box | Claude Desktop and the web | Anthropic's pages don't say | Not kept on the web or in Claude Desktop, per Anthropic |
| Quick Entry's Caps Lock | Over any app, with Claude Desktop running | Anthropic's pages don't say | The text goes to Claude with your message; no recordings kept in Claude Desktop |
| `/voice` in Claude Code | A terminal, and the VS Code extension | Anthropic's servers, not your Mac | Streamed to Anthropic's servers for transcription |

Anthropic's Academy guide says dictation is "like typing with your voice". You speak, the words land in the message box where you can edit them, and Claude answers in text as usual. That's the whole job here. Voice mode, where Claude talks back, is a separate feature. {{live:/blog/claude-voice-mode-mac/}}It has its own page: [Claude voice mode on a Mac](/blog/claude-voice-mode-mac/).{{/live}}

## Turn on macOS Dictation

Apple's page says Dictation lets you speak to enter text anywhere you can type it. A Claude message box counts, in the app or in a browser tab. The steps below are from Apple's Mac User Guide for macOS 27 (Golden Gate); the guide has a version menu for older releases.

1. Open System Settings and click Keyboard in the sidebar. You may need to scroll.
2. Go to Dictation, switch it on and click Enable.
3. Start it with the Microphone key if your keyboard has one, the Dictation shortcut, or Edit > Start Dictation.
4. Stop it with Escape, the Microphone key or the shortcut.

The Shortcut pop-up in the same pane picks another start key, and Customize takes any combination, Option-Z for example. There's no timeout on how long you dictate, though Dictation stops by itself after 30 seconds without speech. On a Mac with Apple silicon you can keep typing while you speak. Press and release the Microphone key; Apple says holding it activates Siri instead. And if Voice Control is on, standard Dictation isn't available.

When you turn Dictation on, Apple may ask whether to share audio recordings. Share Audio Recordings lets Apple store audio of your Siri and Dictation interactions, and Apple may review a sample. Not Now declines. You can change your mind in System Settings > Privacy & Security > Analytics & Improvements > Improve Siri & Dictation.

For macOS 27 with Apple Intelligence, Apple adds that dictation uses an on-device model to improve spelling, punctuation and capitalization. That's in English, on Mac models with M3 or later and at least 12 GB of unified memory.

## Where the audio goes, per Apple and Anthropic

**Apple.** There's no single answer; your Mac's settings give it. Apple's page says to read the text below Dictation in Keyboard settings. It tells you whether what you say, and its transcripts, are processed on your device and not sent to Siri servers, for general text such as messages and notes (not a search box). Apple's troubleshooting page adds that Dictation may need an internet connection, and that the same text says whether it does.

**Claude Code.** The docs are direct: `/voice` streams your recorded audio to Anthropic's servers for transcription, and none of it is processed locally. It needs a claude.ai sign-in and a local microphone, so it doesn't work in cloud or SSH sessions. Transcription doesn't use Claude messages or tokens, and doesn't count toward the limits in `/usage`.

**Claude Desktop and Quick Entry.** Anthropic's Quick Entry page says your speech is transcribed in real time and the text goes to Claude as part of your message, like anything you type. It asks for the Speech recognition permission in System Settings > Privacy & Security. Whether Apple's service or Anthropic's does the transcribing, the page doesn't say, and no other Anthropic page we read does either.

**Recordings.** A separate Anthropic help page says that by default it doesn't keep the audio of voice conversations or dictated prompts. The speech becomes text, the recording is deleted, and the text stays in your chat history. Sharing recordings is opt-in and only on Claude for iOS and Android. On the web and in Claude Desktop the setting doesn't appear, and Anthropic doesn't keep recordings there.

## Speech to text in Claude Desktop and Quick Entry

In Claude Desktop's message box, the Academy guide says, you press the mic, speak, and send when you're ready. It lists dictation on the web, on mobile and in the desktop app.

Quick Entry is the other route, and it works over whatever app you're in. Its help page says the voice shortcut is disabled by default because it takes over your Caps Lock key. It needs macOS 14 or later, the Speech recognition permission, and Claude Desktop running, in the background if you like. Press Caps Lock, speak, press it again, read the transcript, then click the arrow to send. The Voice shortcut menu in Settings > Desktop app offers Caps Lock, a custom shortcut, or off. Setup and the rest of its features are on the [Claude Quick Entry](/blog/claude-quick-entry/) page.

## Claude Code's /voice

In a terminal, run `/voice`, then hold Space while you talk. That's hold mode, the default: when you let go, the transcript sits in the prompt until you press Enter. Run `/voice tap` instead and you tap Space to start and again to stop. After that second tap, a transcript of three words or more is sent straight away, and a shorter one waits in the prompt. Hold mode can send on release too, for three words or more, if you set `autoSubmit` in the `voice` settings. {{live:/blog/claude-code-voice-input/}}Setup, the language setting and microphone fixes are on the page about [Claude Code voice input](/blog/claude-code-voice-input/).{{/live}}

## Claude dictation language: what each option listens for

Each option sets its language in a different place, and the lists don't match.

**macOS Dictation.** Apple's page has a section called "Dictate in another language". Open System Settings > Keyboard, go to Dictation, click Edit next to Languages, then select a language and region. Deselect one to remove it. Dictation isn't available in every language or region, so check Apple's feature availability page first: it has a Dictation list and a shorter one for on-device dictation, which notes "Requires download of speech models." Russian is on both, Ukrainian on the first only.

Select more than one language and you can switch while you dictate: click the language next to the cursor, shown as an abbreviation or a character, or press the Globe key if your keyboard has one and pick from there. Apple's page doesn't say Dictation follows your keyboard's input source, so don't count on it.

For a Mac that has trouble recognizing dictated text, Apple's troubleshooting page lists one line on language: "Choose the correct language and region." It says no more than that. Our reading, if Dictation seems to hear the wrong language: check the Languages list in Keyboard settings, then the language shown beside the cursor.

**Claude's apps.** On Claude for iOS and Android, dictation asks for your language the first time you use it. To change it, open Settings and tap "Voice and dictation", then "Language" under Dictation. On Team and Enterprise plans, tap "Voice", then "Language". The list has 12 languages: English, French, German, Hindi, Italian, Japanese, Korean, Portuguese, Russian, Spanish, Turkish and Ukrainian, with everything but English in beta. Voice mode, where Claude talks back, has its own setting in the apps, Claude Desktop and on the web: Settings > Capabilities > Voice > Spoken language, or Settings > General > Voice > Language if Voice isn't there. The app's display language doesn't change it, and Anthropic's Academy guide says that in voice mode Claude doesn't detect your language automatically. Anthropic's Quick Entry page names no languages, and we found no Anthropic page that lists them for the Claude Desktop mic.

**Claude Code.** `/voice` takes its language from the same `language` setting as Claude's replies. It covers 20 languages, and in a terminal it uses English when the setting is empty. A language outside the list gets a warning and English dictation, while Claude's replies keep the language you set. How to set it is on the page about [the Claude Code dictation language](/blog/claude-code-voice-input/).

## Is there a Claude speech to text API?

Not that Anthropic's pages list, as of 3 December 2026. The models overview says all current models take text and image input and give text output. Neither it nor the features overview mentions audio input or a speech-to-text endpoint. If you need a transcript in a prompt, make it with one of the options above and paste it in.

## Matching the option to the job

The right Claude speech to text option depends on where you're typing and where you're happy for the audio to go.

- **A long draft in any text field.** macOS Dictation. It isn't tied to Claude, and Keyboard settings tell you whether it stays on your Mac.
- **A quick question over any app.** Quick Entry's Caps Lock, if you have Claude Desktop and can give up the key.
- **A prompt to Claude Code in a terminal.** `/voice`, knowing the audio goes to Anthropic's servers.
- **Text you want to read before it goes anywhere.** macOS Dictation, the message box mic, Quick Entry, or `/voice` in hold mode. Tap mode sends three words or more without asking.

If you chat with Claude Code in cl_quick, an independent Mac app, its mic button starts macOS Dictation in the chat's field; the [Claude Code floating window](/use-cases/claude-code-floating-window/) page shows that chat.

The keys behind these options, Caps Lock and Space included, are on the page about the [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/). {{live:/use-cases/claude-voice-input-mac/}}For the same options next to Claude's spoken voice mode, see [Claude voice input on a Mac](/use-cases/claude-voice-input-mac/).{{/live}} {{live:/blog/claude-push-to-talk/}}Which keys you hold and which you tap is on the [Claude push to talk](/blog/claude-push-to-talk/) page.{{/live}}
