---
title: "Claude desktop shortcut Mac: the keys Anthropic documents"
description: "Claude desktop shortcut Mac keys from Anthropic's pages: double-tap Option, Option + Space, the Code tab, and a chat over any app on ⌃⇧Space."
h1: "Claude desktop shortcuts on a Mac: open it, chat, dictate, avoid clashes"
mainKeyword: "claude desktop shortcut mac"
kind: how-to
draft: false
published: 2026-11-28
updated: 2026-12-19
author: n-uf
takeaways:
  - "The Claude desktop shortcut that opens Claude from any app on a Mac is a double-tap of the Option key, set in Settings > Desktop app. Option + Space or a custom shortcut also works."
  - "A separate voice shortcut, Caps Lock by default, is off until you turn it on. Cmd+/ in the Code tab lists that tab's shortcuts."
  - "Quick Entry can also attach a screenshot or an application window. In Claude Code in a terminal, Option+T toggles extended thinking and Option+P switches the model; cl_quick steps both with the fn arrows."
  - "cl_quick, an independent Mac app, opens a floating Claude Code chat on a shortcut, ⌃⇧Space on a new install, warns only about real clashes with macOS's shortcuts or another app's key, and needs no Accessibility permission for it. Its Services entry, Ask cl_quick, opens the same chat with the text you selected."
  - "Claude's Option + Space choice is the same key as ⌥Space, one of cl_quick's presets. cl_quick can't see other apps' shortcuts, so if you pick ⌥Space and use Claude's Option + Space, change one."
faq:
  - q: "What is the keyboard shortcut to open Claude Desktop on a Mac?"
    a: "Double-tap the Option key from any app. It opens quick entry, a text box where you type a message and start a new chat. Claude Desktop has to be running, and the shortcut has to be on in Settings > Desktop app."
  - q: "How do I change the Claude desktop shortcut on Mac?"
    a: "Open Claude Desktop, go to Settings > Desktop app (or Settings > System, under This computer, in the older layout), and next to Quick access shortcut pick Double-tap Option, Option + Space or a custom keyboard shortcut. The Voice shortcut menu offers Caps Lock, a custom shortcut, or disabling it entirely."
  - q: "What is the keyboard shortcut for Claude's thinking mode on a Mac?"
    a: "In Claude Code in a terminal, Option+T toggles extended thinking without setting Option as Meta; Option+P switches the model and needs that setting. Option+T does nothing on models that always think, such as Sonnet 5.5. Anthropic's help article names no key for the Claude app's chat. In cl_quick, fn↑ and fn↓ step thinking."
  - q: "Why isn't my Claude shortcut working on a Mac?"
    a: "Something quick entry needs may be missing, or another shortcut may hold the key. Check that Claude Desktop is running (the background is fine), the shortcut is on in Settings > Desktop app, and Claude Desktop has the Accessibility permission. If a custom key collides with one like Spotlight's Command-Space, Anthropic suggests Option + Space or another custom shortcut."
  - q: "Can I open a Claude chat over any app without Claude Desktop?"
    a: "Yes, with cl_quick, if you use Claude Code. Press ⌃⇧Space (the Shortcut of a new install) and a chat bar opens over the app you're in, answered by your own Claude Code on the profile's account in use. cl_quick is independent of Anthropic and isn't Claude's quick entry. It needs an Apple silicon Mac and macOS 13 or later."
sources:
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-12-03
    supports: "Double-tap Option opens Claude from any app; the quick access shortcut choices (Double-tap Option as the default, Option + Space, Custom keyboard shortcut); the voice shortcut (Caps Lock, a custom shortcut, or disabled; off by default because it takes over Caps Lock); the setup prompts (Turn on shortcut, Continue); Settings > Desktop app, or Settings > System under This computer in the older layout; Claude Desktop installed and running, possibly in the background; macOS 12 or later (14 for voice); Accessibility, Screen recording and Speech recognition permissions; turn off either shortcut or both; Option + Space or a custom shortcut on a conflict; macOS only, not Windows; quick entry is on all plans (Free, Pro, Max, Ultra, Team, Enterprise) using Claude Desktop on macOS; its three capabilities (Instant access, Visual context, Voice input); the text box starts a new chat, and New chat shows the five most recent conversations; the steps for a screenshot ('Drag to take a screenshot'), an application window and voice dictation; the transcribed text is sent to Claude as part of the message; the common use cases; you don't need to have the Claude window visible; the page doesn't say where the new chat appears once you send, and doesn't describe follow-up messages from the box; Accessibility is required for quick entry functionality; on a conflict with other apps, Option + Space or a custom keyboard shortcut that doesn't conflict with them. Dated November 2, 2026 (dateModified 2026-11-02T17:43:26Z, hover title 'Updated over a month ago') when re-read on 2026-12-03, so unchanged since the 2026-11-16 read; the whole page was read and has no troubleshooting section."
    quote: "Double-tap the Option key to open Claude from any app."
  - title: "Claude Code docs: Use Claude Code Desktop (Keyboard shortcuts)"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-12-03
    supports: "Cmd+/ shows all shortcuts in the Code tab; the macOS keys table (Cmd N, Cmd W, Ctrl Tab / Ctrl Shift Tab, Esc, Cmd Shift D, Cmd Shift B, Cmd ;, Cmd Shift M, I and E); the table applies to the Code tab; Shift+Tab doesn't cycle permission modes in Desktop; on Windows and Linux Cmd becomes Ctrl, Cmd+Option becomes Alt, Cmd+Ctrl becomes Ctrl+Alt."
    quote: "Press Cmd+/ on macOS or Ctrl+/ on Windows to see all shortcuts available in the Code tab."
  - title: "Claude Code docs: Voice dictation"
    url: "https://code.claude.com/docs/en/voice-dictation"
    checked: 2026-11-16
    supports: "In the Claude Code CLI, /voice turns dictation on; hold Space to record, or /voice tap and tap Space to start and again to send; the key is the voice:pushToTalk action, rebindable in ~/.claude/keybindings.json; needs a claude.ai account and a local microphone; on macOS, the terminal gets the microphone permission prompt; some keys aren't delivered to terminal apps and Caps Lock shows an error if bound; in hold mode use Space or a modifier combination like meta+k, which starts recording on the first keypress."
  - title: "Claude Help Center: Open Claude Desktop with a link"
    url: "https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link"
    checked: 2026-11-16
    supports: "Claude Desktop responds to the claude:// URL scheme; claude://claude.ai/new opens a new chat, with q to prefill the prompt; links can be used from a website, a script or another app. Dated June 30, 2026."
  - title: "Claude Help Center: Install Claude Desktop"
    url: "https://support.claude.com/en/articles/10065433-install-claude-desktop"
    checked: 2026-12-03
    supports: "Claude Desktop needs macOS 13 (Ventura) or higher; available on macOS, Windows and Linux (beta); on Linux, Quick Entry, the global hotkey, works on X11 and relies on the desktop's GlobalShortcuts portal on native Wayland."
    quote: "macOS: macOS 13 (Ventura) or higher"
  - title: "Claude Code docs: Interactive mode"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-12-03
    supports: "Option+T (macOS) or Alt+T toggles extended thinking: 'Has no effect on Opus 5.5, Sonnet 5.5, Haiku 5.5, or the Fable models, which always use extended thinking. Works on macOS without configuring Option as Meta'. Option+P or Alt+P switches models without clearing your prompt. Option/Alt shortcuts (Alt+B, Alt+F, Alt+D, Alt+Y, Alt+P) need Option configured as Meta in your terminal."
  - title: "Claude Code docs: Customize keyboard shortcuts"
    url: "https://code.claude.com/docs/en/keybindings"
    checked: 2026-12-03
    supports: "/keybindings creates or opens ~/.claude/keybindings.json; chat:modelPicker (Meta+P) and chat:thinkingToggle (Meta+T); meta is the Option key on macOS; arrow keys move the effort slider in the model picker and in /effort, which needs v2.1.284 or later."
  - title: "Claude Code docs: Model configuration"
    url: "https://code.claude.com/docs/en/model-config"
    checked: 2026-12-03
    supports: "/model opens the picker, and Enter saves the model as the default while s keeps it to the session; Option+T toggles thinking for the current session, /config saves alwaysThinkingEnabled; thinking can't be turned off on Opus 5.5, Sonnet 5.5, Haiku 5.5 or the Fable models, where the effort level decides how much they think."
  - title: "Claude Code docs: Terminal configuration"
    url: "https://code.claude.com/docs/en/terminal-config"
    checked: 2026-12-03
    supports: "Most terminals don't send Option as a modifier by default, so Option shortcuts do nothing until 'Use Option as Meta Key' or its equivalent is on: Apple Terminal under Settings, Profiles, Keyboard; iTerm2 under Profiles, Keys, General with both Option keys set to Esc+; VS Code's terminal.integrated.macOptionIsMeta."
  - title: "Claude Help Center: Change the model, effort, and thinking settings"
    url: "https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings"
    checked: 2026-12-03
    supports: "The model menu next to the send button controls model, effort and thinking; the page names no keyboard shortcut; the thinking toggle doesn't appear for models where thinking is always on; changes can be made at any point in a conversation and apply from Claude's next response. Updated 2 December 2026."
  - title: "anthropics/claude-code issue #10535: Quick entry should not auto-open main Claude Desktop window"
    url: "https://github.com/anthropics/claude-code/issues/10535"
    checked: 2026-12-03
    supports: "A feature request, opened 2025-10-29, that quick entry not open the main Claude Desktop window automatically; closed 2026-01-12 with state reason 'not planned'."
  - title: "anthropics/claude-code issue #49597: Quick Entry should support follow-up messages in the popup without opening the main window"
    url: "https://github.com/anthropics/claude-code/issues/49597"
    checked: 2026-12-03
    supports: "A feature request, opened 2026-04-16, for follow-up messages in the Quick Entry popup without opening the main window; closed 2026-04-20 with state reason 'not planned'."
  - title: "Apple Support: Spotlight keyboard shortcuts on Mac"
    url: "https://support.apple.com/guide/mac-help/spotlight-keyboard-shortcuts-mh26783/mac"
    checked: 2026-12-03
    supports: "Command-Space bar opens or closes the Spotlight window; Option-Command-Space bar opens a Finder window with the search field selected."
  - title: "Apple Support: Write in another language on Mac"
    url: "https://support.apple.com/guide/mac-help/write-in-another-language-on-mac-mchlp1406/mac"
    checked: 2026-12-03
    supports: "Control-Space bar selects the last input source used; Control-Option-Space bar selects the next input source in the Input menu."
  - title: "Apple Support: Create keyboard shortcuts for apps on Mac"
    url: "https://support.apple.com/guide/mac-help/create-keyboard-shortcuts-for-apps-mchlp2271/mac"
    checked: 2026-12-03
    supports: "macOS keeps keyboard shortcuts in System Settings > Keyboard > Keyboard Shortcuts."
  - title: "Apple Support: Take a screenshot on Mac"
    url: "https://support.apple.com/en-us/102646"
    checked: 2026-11-30
    supports: "with macOS 27 and Siri's AI turned on, Command-Shift-Space asks about the active window"
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Settings ▸ General ▸ App ▸ Shortcut (⌃⇧Space by default on a new install, with ⇧⌘Space and ⌥Space as the other presets, Other… for any key with ⌘, ⌃ or ⌥, or Off; a shortcut saved by an earlier version is kept as it is; warns only about real clashes: a macOS shortcut that uses the key, as this Mac has them set, or a key another app holds when macOS refuses to register it ('taken by another app'), with a button that picks a preset none of macOS's own shortcuts uses; other apps' shortcuts can't be read and macOS lets two apps register the same key, so nothing else is guessed at; registered the way macOS's own app shortcuts are, no Accessibility permission to give); Intro (the bar, the chat window floating on every Space until Esc, never brings another app forward); Install (Apple silicon, macOS 13 or later, Claude Code signed in); The chat (Return, Shift-Return, Esc or ⌘W, ⌘N, ⇧⌘C copies the answer in view once you have scrolled up, else the latest complete answer); Keyboard layouts (the chat's shortcuts and paste work on Cyrillic layouts such as Russian and Ukrainian too: on a layout whose letters aren't Latin they follow the key's place); With cl_audit (other apps can open a quick chat with cl-quick://chat?folder=<percent-encoded Claude Code folder>: the bar opens on the profile that uses that folder when no chat is under way; cl-quick://ask?text=<percent-encoded text> opens the bar the same way and puts the text into the field as a draft, so Raycast and other launchers can hand a question over, and it never sends: you read the draft and press Return). The chat's pickers (README, The chat): under the field the model (Haiku by default) and thinking (off by default) sit together in one outlined group; click a bar to pick it; click the right half of a control's label for the next value up and the left half for the one before; the scroll wheel steps too, and so do fn↑ and fn↓ (thinking) and fn→ and fn← (model), wherever the keyboard is in the panel, which on a Mac keyboard are Page Up, Page Down, End and Home, and the dedicated keys do the same; with ⌘, ⌥ or ⌃ they are not cl_quick's, nor are ⇧End and ⇧Home; ⇧fn↑ and ⇧fn↓ scroll the answers; a warm tint marks Fable and thinking at Extra or Max; the model bars are the newest Haiku, Sonnet, Opus and Fable the account has, as Claude Code lists them, and a family the account lacks isn't offered; Thinking is Off or the efforts the chosen model takes (Low, Medium, High, Extra, Max) and a step it doesn't take moves to the nearest; a pick holds for that chat and a new chat goes back to the defaults; Settings ▸ General ▸ CHAT ▸ Model and Thinking set what new chats start with; the pickers change the running claude, so a chat keeps its conversation; the keys button lists the shortcuts. Source copy: sources/README-v26.11.2.md, the README at the v26.11.2 tag."
    quote: "if the key also opens something else, pick another"
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "The 26.11.2 entry 'cl-quick://ask?text=… for launchers' (Raycast and other apps can open the bar with their text already in the field as a draft, after what is there, up to 10 000 characters; it never sends; folder works as in chat). The 26.11.1 entry 'Other apps can open a quick chat on a profile: cl-quick://chat?folder=…' and the 26.11.1 entry 'The opener's presets are ⌃⇧Space, ⇧⌘Space and ⌥Space' (a new install opens with ⌃⇧Space; ⌥Space stays for people used to it; a shortcut you already saved is kept). The earlier entry (still in the CHANGELOG at the v26.11.2 tag): the 'Ask about the selected text in the app you're in' entry: right-click ▸ Services ▸ Ask cl_quick (also the app menu ▸ Services); a keyboard shortcut can be set in System Settings ▸ Keyboard ▸ Keyboard Shortcuts ▸ Services; the bar opens with the selection quoted in the field, ready to edit and not sent; no Accessibility permission, macOS hands the selection over; nothing about it is kept."
related:
  - /use-cases/claude-code-floating-window/
  - /blog/claude-screenshot-shortcut-mac/
  - /use-cases/claude-voice-input-mac/
  - /
---

The Claude desktop shortcut on a Mac is a double-tap of the Option key. From any app, once Claude Desktop is running and the shortcut is on, it opens quick entry: a text box where you type a message and start a new chat. You can change it to Option + Space or a key of your own in Settings > Desktop app. Below are the shortcuts Anthropic's pages document, then one more: a key that opens a floating Claude Code chat over any app, from cl_quick, which is independent and not affiliated with Anthropic.

## Claude desktop shortcut Mac keys, from Anthropic's pages

All of these come from Anthropic's own pages, read again on 3 December 2026.

| Keys | What they do | Source |
|---|---|---|
| Double-tap Option | Opens quick entry from any app (the default) | Quick entry help page |
| Option + Space | The other preset for the quick access shortcut | Quick entry help page |
| A custom keyboard shortcut | A third choice for the quick access shortcut | Quick entry help page |
| Caps Lock | Starts and stops voice dictation in quick entry; off until you turn it on | Quick entry help page |
| Cmd+/ | Shows all shortcuts in the Code tab | Claude Code docs, Desktop |
| Cmd+N | New session in the Code tab | Claude Code docs, Desktop |
| Cmd+W | Closes the session | Claude Code docs, Desktop |
| Ctrl+Tab, Ctrl+Shift+Tab | Switch between sessions | Claude Code docs, Desktop |
| Esc | Stops Claude's response | Claude Code docs, Desktop |
| Cmd+Shift+B | Toggles the Browser pane | Claude Code docs, Desktop |
| Cmd+Shift+D | Toggles the diff pane | Claude Code docs, Desktop |
| Cmd+; | Opens a side chat | Claude Code docs, Desktop |
| Cmd+Shift+M, Cmd+Shift+I, Cmd+Shift+E | Open the permission mode, model and effort menus | Claude Code docs, Desktop |

The Code tab keys apply to the Code tab only. Anthropic's docs add that in Desktop, Shift+Tab doesn't cycle permission modes the way it does in the terminal. On Windows and Linux the Code tab keys change: Cmd becomes Ctrl, Cmd+Option becomes Alt and Cmd+Ctrl becomes Ctrl+Alt.

There's also a route that isn't a key. Anthropic's page on opening Claude Desktop with a link says `claude://claude.ai/new` opens a new chat, and that such links work from a website, a script or another app. Anything that can open a link can use it.

## Which Claude desktop shortcut on a Mac opens it from any app?

Quick entry is the global one. Anthropic's install page calls it "the global hotkey". The quick entry page lists what it needs: Claude Desktop installed and running (it can sit in the background), macOS 12 or later, and the Accessibility permission. Claude Desktop itself needs macOS 13 or later, per the install page, so in practice that's the floor.

To change it, go to Settings > Desktop app (or Settings > System, under This computer, in the older layout). Next to **Quick access shortcut**, choose Double-tap Option, Option + Space or a custom keyboard shortcut. The menu next to **Voice shortcut** offers Caps Lock, a custom shortcut, or disabling it entirely. Anthropic's page says you can turn off the quick access shortcut, the voice shortcut or both, any time, in the same place.

Quick entry is on Free, Pro, Max, Ultra, Team and Enterprise plans. Besides the text box it attaches visual context: with the double-tap, a "Drag to take a screenshot" prompt appears by your cursor and the area you drag over is attached to your message, or you click an application window to attach its contents. Screenshots and windows need the Screen recording permission, and voice needs macOS 14 or later and the Speech recognition permission. The keys for macOS's own screenshots are on the [Claude screenshot shortcut on Mac](/blog/claude-screenshot-shortcut-mac/) page.

Anthropic's page doesn't say where the new chat appears once you send, or whether you can send a follow-up from the box. Two feature requests in the anthropics/claude-code repository, one asking that quick entry not open the main Claude Desktop window and one for follow-ups in the popup, were both closed as "not planned" (GitHub, read on 3 December 2026). If you'd rather keep a whole Claude Code conversation over the app you're in, cl_quick, below, works that way.

Quick entry is a Mac feature. Anthropic's quick entry page says Windows users get Claude Desktop without it. The install page, in its notes on the Linux beta, says quick entry works on X11 and relies on the desktop's GlobalShortcuts portal on native Wayland. This page sticks to the Mac.

### Turning quick entry on

The first time you open the updated Claude Desktop, a prompt offers the quick entry shortcuts. Tick **Turn on shortcut**, click **Continue**, then double-tap Option to test it. If you closed the prompt, go to the same settings page. The voice shortcut has its own prompt with the same two steps. Anthropic's page says it's off by default because it takes over your Caps Lock key.

### If the key does nothing

Anthropic's quick entry page, as of December 2026, has no troubleshooting section. Its requirements still give you five things to check:

1. Is Claude Desktop running? It can be in the background.
2. Is the quick access shortcut on in Settings > Desktop app?
3. Has Claude Desktop got the Accessibility permission, in System Settings > Privacy & Security?
4. Is your macOS recent enough?
5. Does another app use the same key?

For a clash, Anthropic's advice is to switch to Option + Space or a custom shortcut your other apps don't use.

## Claude Code in a terminal: Space for voice

The terminal version of Claude Code has its own dictation key. Anthropic's docs say you run `/voice` to turn it on, then hold Space to record. Or run `/voice tap`, and tap Space to start and again to send. The key is bound to `voice:pushToTalk` and can be rebound in `~/.claude/keybindings.json`. It needs a claude.ai sign-in and a microphone, and macOS asks for microphone access for your terminal app.

One difference from quick entry: Caps Lock won't work here. Anthropic's docs say some keys are never delivered to terminal apps, and Caps Lock shows an error if you try to bind it. In hold mode they suggest Space or a modifier combination such as `meta+k`, which starts recording on the first keypress. {{live:/use-cases/claude-voice-input-mac/}}The page on [Claude voice input on a Mac](/use-cases/claude-voice-input-mac/) compares it with quick entry's Caps Lock and macOS Dictation.{{/live}}

## Thinking and model keys

In Claude Code in a terminal, Option+T turns extended thinking on or off for the session. Anthropic's keybindings page lists it as `chat:thinkingToggle`, and its interactive mode page says it works on macOS without setting Option as Meta. Option+P (`chat:modelPicker`) switches the model without clearing your prompt, and it does need Option set as Meta. Most Mac terminals don't send Option as a modifier by default, and the setting is usually called "Use Option as Meta Key": in Apple's Terminal it's under Settings → Profiles → Keyboard, and in iTerm2 both Option keys go to "Esc+" under Profiles → Keys → General. So if Option+T works and Option+P does nothing, the terminal is the reason, and `/model` opens the same picker.

Option+T has no effect on Opus 5.5, Sonnet 5.5, Haiku 5.5 or the Fable models, which always think; the toggle shows "Thinking can't be turned off". On those, the effort level decides how much they think: `/effort` opens a slider that the left and right arrow keys move, in Claude Code v2.1.284 or later.

In the Claude app's chat, Anthropic's help article names no thinking or model key. The model menu by the send button holds all three settings, and a change applies from Claude's next response. In the Desktop app's Code tab, Cmd+Shift+I opens the model menu and Cmd+Shift+E the effort menu, as in the table above.

cl_quick puts both steps on the keyboard. fn↑ and fn↓ step thinking, through Off and the efforts the chosen model takes, and fn→ and fn← step the model through Haiku, Sonnet, Opus and Fable. On a Mac keyboard those are Page Up, Page Down, End and Home, which do the same. A pick holds for that chat, and changing it mid-chat keeps the conversation, because the pickers change the running `claude`. With ⌘, ⌥ or ⌃ held, the fn arrows aren't cl_quick's.

## A shortcut for a chat over any app: cl_quick's ⌃⇧Space

Quick entry starts a new chat with Claude. If your questions are for Claude Code, there's another shortcut. cl_quick is a free macOS menu bar app that opens a chat bar over whatever you're in on a shortcut, ⌃⇧Space on a new install. Your own Claude Code answers, so the chats count against that account's Claude plan limits. The first message turns the bar into a chat window that floats on every Space until Esc hides it, and it never brings another app forward. The [Claude Code floating window](/use-cases/claude-code-floating-window/) page covers the chat itself.

In Settings ▸ General ▸ App, **Shortcut** is ⌃⇧Space on a new install. The other presets are ⇧⌘Space and ⌥Space; Other… takes any key with ⌘, ⌃ or ⌥, and Off turns it off. A shortcut saved by an earlier version is kept as it is.

![cl_quick Shortcut setting with ⌃⇧Space picked](/img/settings-shortcut.webp "The Shortcut row in cl_quick's Settings ▸ General ▸ App, with ⌃⇧Space picked.")

The shortcut is registered the way macOS's own app shortcuts are, so there's no Accessibility permission to give. Once the chat is open, Return sends, Shift-Return adds a line, Esc or ⌘W hides it, ⌘N starts a new chat and ⇧⌘C copies the answer in view once you've scrolled up, otherwise the latest complete answer. The chat's shortcuts work on Cyrillic layouts such as Russian and Ukrainian too.

There's a way in that needs no key at all: the macOS Services menu. Select text in any app, then right-click ▸ Services ▸ **Ask cl_quick**. The bar opens with the selection quoted in the field, ready to edit and not sent, and your question goes under it. macOS hands the selection over, so this needs no Accessibility permission either. If you want a key for it, System Settings ▸ Keyboard ▸ Keyboard Shortcuts ▸ Services is where one can be set. Other apps can open a quick chat too, with `cl-quick://chat?folder=` and the percent-encoded Claude Code folder: the bar opens on the profile that uses that folder, when no chat is under way. Another link, `cl-quick://ask?text=` with percent-encoded text, is for launchers such as Raycast: it opens the bar with the text in the field as a draft, and never sends it.

| | Claude's quick access shortcut | cl_quick's Shortcut |
|---|---|---|
| Default | Double-tap Option | ⌃⇧Space on a new install |
| Other choices | Option + Space, or a custom shortcut | ⇧⌘Space, ⌥Space, Other… (any key with ⌘, ⌃ or ⌥), or Off |
| What it opens | A text box that starts a new chat with Claude | A chat bar, then a floating chat window answered by your own Claude Code |
| Permissions | Accessibility, plus Screen recording and Speech recognition for screenshots and voice | No Accessibility permission for the shortcut |
| Needs | Claude Desktop running; macOS 12 or later for quick entry | Apple silicon, macOS 13 or later, Claude Code signed in |

## Which shortcut for which job

The right Claude desktop shortcut on a Mac depends on what you ask and where.

- To capture a screenshot or a window on the spot, or to dictate with Caps Lock, use quick entry and its double-tap of Option.
- In the Code tab of Claude Desktop, Cmd+/ and the table above speed up session handling.
- For a Claude Code question over whatever app you're in, with nothing saved on the Mac, there's cl_quick on ⌃⇧Space, or **Ask cl_quick** in the Services menu for text you've selected; its camera key attaches a screenshot of an area or a window.
- To open a new chat from a script or another tool, use the `claude://claude.ai/new` link.

Quick entry and cl_quick can run side by side. They're separate apps with separate shortcuts, so the one rule is to give them different keys. Each app's Settings shows its own.

## Avoiding clashes with macOS and other apps

macOS already uses some keys with Space. Apple's pages list these:

- Command-Space opens or closes Spotlight.
- Option-Command-Space opens a Finder window with the search field selected.
- Control-Space selects the last input source you used, and Control-Option-Space selects the next one.

cl_quick's Shortcut warns only about real clashes. One is a macOS shortcut that uses the key, as your Mac has them set. The other is a key another app holds, when macOS refuses to register it ("taken by another app"). Either way, a button picks a preset none of macOS's own shortcuts uses. Of Claude's three choices, only a custom one could land on an Apple key.

The default ⌃⇧Space doesn't clash. On macOS 27 with Siri's AI on, ⇧⌘Space may be taken by Siri, so pick ⌃⇧Space or ⌥Space there.

Between apps it's less tidy. Other apps' shortcuts can't be read, and macOS lets two apps register the same key, so cl_quick guesses at nothing else. If the key also opens something else, pick another. That includes Claude's own: Option + Space is one of quick entry's choices and also cl_quick's ⌥Space preset. If you use both on that key, change one.

Two apps can sit on one key without either warning you, so that check is yours. Apple's page on app shortcuts puts the ones macOS knows about in System Settings > Keyboard > Keyboard Shortcuts.

[The install page](/install/) has cl_quick's steps, and the [FAQ](/faq/) answers the short questions. The home page shows the [Claude quick chat](/) on one screen.
