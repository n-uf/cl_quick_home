---
title: "Claude read aloud: have answers spoken on a Mac"
description: "How to make Claude read aloud on a Mac: Claude's own voice mode, the Mac's Speak selection, and the Read aloud button in cl_quick's chat window."
h1: "Claude read aloud on a Mac: voice mode, Speak selection and cl_quick"
mainKeyword: "claude read aloud"
kind: how-to
draft: false
published: 2026-12-07
updated: 2026-12-07
author: n-uf
takeaways:
  - "Anthropic's pages don't describe a button that reads a written Claude reply aloud. They describe voice mode, a spoken conversation, in Claude Desktop, on the web and on mobile."
  - "The Mac can read any selected text itself: turn on Speak selection in System Settings > Accessibility > Read & Speak, then press Option-Esc. Press it again to stop."
  - "cl_quick, an independent Mac app, has a Read aloud button on each finished answer. It uses the Mac's own voice, on the device: the text never leaves the Mac, and nothing is kept."
  - "In Claude Code, /voice is dictation, for speaking your prompt. Anthropic's help page says voice mode isn't available there."
faq:
  - q: "Does Claude have a read aloud button?"
    a: "Not one that Anthropic's pages describe for a written reply. They describe voice mode, a spoken conversation that you start from the sound wave symbol in Claude Desktop, on the web or on mobile. For an answer that's already on your screen, the Mac's Speak selection can read it, on Option-Esc by default."
  - q: "How do I make my Mac read Claude's answer out loud?"
    a: "Turn on Speak selection in System Settings > Accessibility > Read & Speak, select the answer, and press Option-Esc. Press it again to stop. If nothing is selected, Apple says the text items in the current window are spoken. In many apps, Edit > Speech > Start Speaking does the same job from the menu."
  - q: "How do I change the voice or speed when my Mac reads aloud?"
    a: "Pick a voice from the System voice menu in Read & Speak, then click the info button next to it for speed and volume. The controller also changes the rate while the Mac reads. More voices download from Apple over the internet, and a voice can't be used until its download is complete."
  - q: "Why does my Mac say nothing when I press Option-Esc?"
    a: "Usually Speak selection is off, or there's nothing to read: Apple says a sound plays when no text is available to speak. Turn Speak selection on in Read & Speak, select the text, and check that the output volume is up and Mute is off under System Settings > Sound > Output."
  - q: "Which voice does cl_quick's Read aloud use?"
    a: "The best voice installed for the answer's language, its README says: a Premium voice first, then an Enhanced one. Between voices of the same quality it takes the one you chose in System Settings, then your region's accent. With only compact voices, it uses your chosen voice. Novelty voices and a Personal Voice are never used."
sources:
  - title: "Claude Help Center: Use voice mode"
    url: "https://support.claude.com/en/articles/11101966-use-voice-mode"
    checked: 2026-11-30
    supports: "Voice mode is a beta feature for all plans on Claude Mobile, Claude Desktop and the web, built to work best from a phone; on the web and Desktop, start a new chat and click the sound wave symbol in the lower right corner, and Stop to leave it; switching between text and voice in one conversation; a preset list of voices, changed in Settings > Capabilities > Voice settings (or Settings > General if Voice isn't there); voice conversations count toward regular usage limits; the transcript is saved in chat history and the audio isn't kept by default; troubleshooting for choppy speech (connection, other apps, battery) and for Claude not responding (usage limits, leave and re-enter, connection); in Claude Cowork and Claude Code dictation is available but voice mode isn't. Marked 'Updated over 3 weeks ago' when re-read on 2026-11-30. The page describes no button that reads a written reply aloud."
    quote: "Voice conversations count toward your regular usage limits"
  - title: "Claude Code docs: Voice dictation"
    url: "https://code.claude.com/docs/en/voice-dictation"
    checked: 2026-11-30
    supports: "/voice turns on dictation in the Claude Code CLI, where speech is transcribed live into the prompt input; hold Space to record, or /voice tap; audio is streamed to Anthropic's servers for transcription."
  - title: "Claude Platform docs: Models overview"
    url: "https://platform.claude.com/docs/en/about-claude/models/overview.md"
    checked: 2026-11-30
    supports: "All current models support text and image input, text output, multilingual capabilities, vision and tool use; audio output isn't in that list. (The URL now resolves to /docs/en/models/overview.md; the sentence is unchanged.)"
    quote: "All current models support text and image input, text output, multilingual capabilities, vision, and tool use."
  - title: "Claude Platform docs: Prompting best practices"
    url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"
    checked: 2026-11-30
    supports: "An example instruction for answers read by a text-to-speech engine: never use ellipses, since the engine won't know how to pronounce them."
    quote: "Your response will be read aloud by a text-to-speech engine, so never use ellipses"
  - title: "Apple Support: Have your Mac speak text that's on the screen"
    url: "https://support.apple.com/guide/mac-help/have-your-mac-speak-text-thats-on-the-screen-mh27448/mac"
    checked: 2026-11-30
    supports: "The macOS 27 page (also the macOS 26 one): System Settings > Accessibility > Read & Speak, turn on Speak selection; the default shortcut Option-Esc, pressed again to stop; with no selection, the available text items in the current window are spoken; a sound plays if there is nothing to speak; Edit > Speech > Start Speaking / Stop Speaking in many apps; the controller (speaking rate, one sentence forward or back, pause and resume, stop; shown Automatically, Never or Always), especially useful for long text; highlighting words or sentences; a shortcut to turn Speak selection on or off under Keyboard > Keyboard Shortcuts > Accessibility."
    quote: "By default, your Mac speaks text when you press the keyboard shortcut Option-Esc."
  - title: "Apple Support: Have your Mac speak text that's on the screen (macOS 15 page)"
    url: "https://support.apple.com/guide/mac-help/mh27448/15.0/mac/15.0"
    checked: 2026-11-30
    supports: "The same steps on the macOS Sequoia 15 version of the page, where the Accessibility pane is called Spoken Content."
  - title: "Apple Support: Change Read & Speak settings for accessibility on Mac"
    url: "https://support.apple.com/guide/mac-help/change-read-speak-settings-for-accessibility-spch638/mac"
    checked: 2026-11-30
    supports: "The pane's options, among them Speak selection, System speech language, System voice (how fast or loud it speaks) and Detect languages; voices aren't available in all languages; if the Mac speaks without being asked, VoiceOver may be on, and Command-F5 turns it off."
  - title: "Apple Support: Change the voice your Mac uses to speak text"
    url: "https://support.apple.com/guide/mac-help/change-the-voice-your-mac-uses-to-speak-text-mchlp2290/mac"
    checked: 2026-11-30
    supports: "Choose a voice from the System voice menu; the Info button next to it lists more voices, which download from Apple (internet needed) and aren't available until the download is complete; speed and volume under the same button."
  - title: "Apple Support: If you can't hear your Mac speak"
    url: "https://support.apple.com/guide/mac-help/if-you-cant-hear-your-mac-speak-mchlp1381/mac"
    checked: 2026-11-30
    supports: "Turn on Speak selection; the output volume up and Mute unselected (System Settings > Sound > Output); VoiceOver's state (Command-F5)."
  - title: "cl_quick README (v26.11.2)"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "The chat, Read aloud: the speaker button at the end of a finished answer's footer, after the retry arrow (tooltip 'Read aloud'); the Mac's own voice, on the device, the text never leaves the Mac and nothing is kept; Claude's own voice isn't available to an app that runs claude -p; the button becomes a stop glyph ('Stop reading') and a second press stops it; one answer at a time, another answer's speaker moves the reading; Esc or hiding the panel, a new chat and an answer that starts again also stop it; the answer's plain text is read, Markdown marks left out and a code block said as 'code block'; voice choice (Premium, then Enhanced including the natural Siri voices; between voices of the same quality the one chosen in Spoken Content, then the region's accent; compact voices only: the chosen voice for your language, the system default for another); Premium voices are a free download under System voice > Manage Voices...; novelty voices and a Personal Voice are never used; no key. Intro: your own Claude Code answers on the profile's account and counts against its limits; the incognito sentences. Install: Apple silicon, macOS 13 or later, Claude Code signed in."
    quote: "reads the answer with the Mac's own voice, on the device"
  - title: "cl_quick CHANGELOG (v26.11.2)"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "26.11.1: 'Read an answer aloud': the speaker button after the retry arrow; press again, hide the panel, start a new chat or ask again to stop; a Premium voice, else an Enhanced one, and only with neither the Spoken Content voice; Premium voices are a free download (Manage Voices...); nothing is sent or kept."
related:
  - /use-cases/claude-voice-input-mac/
  - /blog/claude-shortcut-mac/
  - /use-cases/claude-code-floating-window/
  - /
---

Anthropic's pages don't describe a Claude read aloud button for written replies. What they describe is voice mode, a spoken conversation in which Claude talks back, in Claude Desktop, on the web and on mobile. To hear an answer you already have, there are two other ways on a Mac: the system's Speak selection, which reads selected text on Option-Esc, and the Read aloud button under each finished answer in cl_quick, a free Mac app for Claude Code. Anthropic's and Apple's pages were read on 30 November 2026.

## Can Claude read its answers aloud?

Not as a button, going by Anthropic's pages. The nearest thing is voice mode. Anthropic's help page calls it a beta feature on every plan, in Claude Mobile, Claude Desktop and on the web, and says it's built to work best from a phone. On the web and in Desktop you start a new chat and click the sound wave symbol in the lower right corner. You talk, Claude answers out loud, and you can switch between text and voice in the same conversation.

So the speech comes as part of a conversation you start. The page doesn't describe a way to replay a written answer you already have. A few more facts from it:

- Voices come from a preset list. To change yours, go to Settings > Capabilities and scroll to Voice settings, or to Settings > General if Voice isn't there.
- Voice conversations count toward your regular usage limits.
- The transcript is saved in your chat history. By default the audio isn't kept.

Claude Code has no voice mode at all: the help page says that in Claude Cowork and Claude Code, dictation is available but voice mode isn't. Claude Code's own `/voice` is that dictation. You hold Space and speak your prompt, and its docs say the audio goes to Anthropic's servers for transcription. That's speech going in, not answers coming out. {{live:/blog/claude-voice-mode-mac/}}The page on [Claude voice mode on a Mac](/blog/claude-voice-mode-mac/) covers where voice mode runs and what to check when it won't start.{{/live}}

On the API side, Anthropic's models overview lists text output for its current models and no audio output, and its prompting guide has an example instruction for answers that a text-to-speech engine will read: never use ellipses, because the engine won't know how to say them.

## Claude read aloud with the Mac itself

Apple's page says your Mac can speak the text you select whenever you press a keyboard shortcut. That works on a Claude answer like on any other text. To set it up:

1. Open System Settings and click Accessibility in the sidebar. You may need to scroll.
2. Click **Read & Speak**. Apple's page for macOS 15 calls this pane Spoken Content.
3. Turn on **Speak selection**.
4. Select the answer and press Option-Esc, the default shortcut. Press it again to stop.

With nothing selected, Apple says the available text items in the current window are spoken. In many apps, Edit > Speech > Start Speaking does the same, and Stop Speaking ends it.

Click the info button next to Speak selection for the rest. A controller can show on screen while the Mac reads (automatically, never or always), with the speaking rate, a sentence forward or back, pause and stop; Apple calls it especially useful for long text. Words or sentences can be highlighted as they're spoken. And under System Settings > Keyboard > Keyboard Shortcuts > Accessibility you can set a key that turns Speak selection on and off.

## The Read aloud button in cl_quick

cl_quick is a macOS menu bar app that opens a floating chat over any app on a shortcut. Your own Claude Code answers, on the profile's account, so every chat counts against that account's limits. cl_quick is independent and not affiliated with Anthropic. The [Claude Code floating window](/use-cases/claude-code-floating-window/) page shows the chat.

Each finished answer in the chat window has a footer. The speaker at its end, after the retry arrow, is **Read aloud**.

![cl_quick answer with the Read aloud speaker in its footer](/img/qc-answer.webp "A cl_quick answer, drawn from sample data. The footer shows copy, retry, the speaker, the model and the time.")

The README says it reads the answer with the Mac's own voice, on the device. For this, the text never leaves the Mac, and nothing is kept. It also says why: Claude's own voice isn't available to an app that runs `claude -p`, so this is macOS's speech. The chat itself works as before. Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account.

How it behaves:

- While it reads, the speaker turns into a stop glyph ("Stop reading"). Press it again to stop.
- One answer reads at a time. Press another answer's speaker and the reading moves there.
- Esc or hiding the panel, a new chat, and an answer that starts again (**Ask again**) also stop it.
- You hear the answer's plain text. Bold, links, headings, list marks and table pipes are left out, and a code block isn't read: you hear "code block" in its place.
- There's no key for it. You press the button.

### Which voice it uses

The README says cl_quick reads in the best voice installed for the answer's language, or your Mac's own voice when it can't tell the language. It prefers a Premium voice, then an Enhanced one, and counts the natural Siri voices among those. Between two voices of the same quality, it takes the one you chose in System Settings, then your region's accent.

If only compact voices are installed, an answer in your language is read in the voice chosen in System Settings > Accessibility, and one in another language in the system's default voice for it. Novelty voices and a Personal Voice are never used.

Better voices are a free download from the same place: System voice ▸ Manage Voices…, then a Premium voice such as Ava or Zoe. Premium and Enhanced are the README's words; the Apple pages read for this article don't use them.

## Which way fits

| | Claude voice mode | The Mac's Speak selection | cl_quick's Read aloud |
|---|---|---|---|
| What it does | A spoken conversation with Claude | Reads selected text, or the window's text | Reads one finished answer |
| Reads a reply that's already written | Not described on Anthropic's page | Yes, once you select it | Yes, from the answer's footer |
| Where | Claude Desktop, the web, mobile | Text on your screen, in any app | cl_quick's chat window |
| Voice | Anthropic's preset list | The system voice | The best installed voice for the language |
| Usage limits | Counts toward your regular limits | Not a Claude feature | The reading sends nothing |
| Needs | Any plan, Free to Enterprise | Speak selection turned on | Apple silicon, macOS 13 or later, Claude Code signed in |

Voice mode suits talking something through. Speak selection reads text anywhere, a web page or an email as much as a Claude reply. cl_quick's button reads an answer that's already in its window, with nothing to select.

## When it stays silent or stops

Apple's checks for Speak selection are short. Is something selected, and is Speak selection on? Is the output volume up and Mute off, under System Settings > Sound > Output? If nothing can be read, Apple says a sound plays instead. If the Mac talks when you didn't ask it to, VoiceOver may be on; Command-F5 turns it off. Some languages have no voice, and a voice you've just picked won't work until its download is complete.

In cl_quick, the speaker is in a finished answer's footer, so look for it once the answer is complete. Since it's the Mac's own voice, Apple's volume check applies too. If the reading stops early, it's one of the stops listed above: a second press, Esc, hiding the window, a new chat, **Ask again**, or another answer's speaker.

For voice mode, Anthropic's page has its own list. If the voice sounds choppy or cuts out, check the connection, close other heavy apps and make sure the battery isn't low. If Claude stops responding, check whether you've reached your usage limits, then leave voice mode and go back in.

## Speed and voice

On the Mac, the speed is in two places: the controller while it reads, and the System voice settings. In Read & Speak, click the info button next to **System voice** for speed and volume, and for the list of more voices. A voice with a download button next to it comes from Apple, which needs an internet connection.

cl_quick's README describes no speed setting of its own. What it describes is the voice choice above.

## The other direction: speaking to Claude

Hearing answers is one half. Speaking your question is the other: dictation, Quick Entry's Caps Lock and cl_quick's mic button are compared on the page about [Claude voice input on a Mac](/use-cases/claude-voice-input-mac/). Quick Entry's keys, including its voice shortcut, are on the [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/) page.

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. [The install page](/install/) has the steps, the [FAQ](/faq/) answers the short questions, and the home page shows the [Claude quick chat](/) on one screen.
