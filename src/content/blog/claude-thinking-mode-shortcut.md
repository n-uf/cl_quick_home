---
title: "Claude thinking mode shortcut on Mac: Option+T and the apps"
description: "The Claude thinking mode shortcut is Option+T in Claude Code on a Mac. What Anthropic documents for its apps, and cl_quick's fn arrow keys."
h1: "Claude thinking mode shortcut: Option+T and the model keys"
mainKeyword: "claude thinking mode shortcut"
kind: how-to
draft: false
published: 2026-12-03
updated: 2026-12-03
author: n-uf
takeaways:
  - "In Claude Code on a Mac, Option+T toggles extended thinking and Option+P switches the model, per Anthropic's docs. Option+T works without Option set as Meta; Option+P needs it."
  - "Claude Code's docs say Option+T has no effect on Opus 5.5, Sonnet 5.5, Haiku 5.5 or the Fable models, which always think. On them, the effort level decides how much they think."
  - "Anthropic's help article on the Claude app's model, effort and thinking settings names no keyboard shortcut. The Desktop app's Code tab has Cmd+Shift+I for the model menu and Cmd+Shift+E for the effort menu."
  - "cl_quick, an independent Mac app, steps thinking with fn↑ and fn↓ and the model with fn→ and fn←. On a Mac keyboard those are Page Up, Page Down, End and Home."
faq:
  - q: "Why does Option+T do nothing in Claude Code?"
    a: "Most likely your model always thinks. Claude Code's docs say Option+T has no effect on Opus 5.5, Sonnet 5.5, Haiku 5.5 or the Fable models, and the toggle shows \"Thinking can't be turned off\" for them. On those, the effort level decides how much they think: lower it with /effort, or switch to a model that accepts thinking off."
  - q: "Why doesn't Option+P switch models in my Mac terminal?"
    a: "Your terminal probably isn't sending Option as a modifier. Anthropic's terminal page says most Mac terminals don't by default, so Option shortcuts do nothing until you turn on \"Use Option as Meta Key\" or its equivalent. In Apple's Terminal it's under Settings, Profiles, Keyboard; in iTerm2, set both Option keys to Esc+. Meanwhile, /model opens the same picker."
  - q: "How do I change effort from the keyboard in Claude Code?"
    a: "Run /effort with no argument and move its slider with the left and right arrow keys, which need Claude Code v2.1.284 or later. Enter saves the level as your default, except max, which lasts for the session; s applies a level to this session only. The same arrows set the effort in the /model picker."
  - q: "Does the Claude Desktop Code tab have model and effort keys?"
    a: "Yes, for the menus. Anthropic's Claude Code Desktop page lists Cmd+Shift+I for the model menu and Cmd+Shift+E for the effort menu, and Cmd+/ shows every shortcut in the Code tab. Its table has no thinking key. These keys apply to the Code tab, and on Windows and Linux, Cmd becomes Ctrl."
  - q: "Does changing the model or thinking mid-chat start a new chat?"
    a: "No, not in the Claude app or in cl_quick. Anthropic's help article says you can change the model, effort or thinking at any point in a conversation, and the change applies from Claude's next response. cl_quick's pickers change the running claude, so the conversation stays, and the pick holds for that chat."
sources:
  - title: "Claude Code docs: Interactive mode"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-12-03
    supports: "Option+T (macOS) or Alt+T (Windows/Linux), Toggle extended thinking: 'Has no effect on Opus 5.5, Sonnet 5.5, Haiku 5.5, or the Fable models, which always use extended thinking. Works on macOS without configuring Option as Meta'. Option+P (macOS) or Alt+P switches models without clearing your prompt. The note for macOS users: Option/Alt key shortcuts (Alt+B, Alt+F, Alt+D, Alt+Y, Alt+P) require configuring Option as Meta in your terminal."
  - title: "Claude Code docs: Customize keyboard shortcuts"
    url: "https://code.claude.com/docs/en/keybindings"
    checked: 2026-12-03
    supports: "/keybindings creates or opens ~/.claude/keybindings.json; chat:modelPicker (Meta+P, Open model picker) and chat:thinkingToggle (Meta+T, Toggle extended thinking); meta is the Option key on macOS and the Alt key on Windows and Linux; modelPicker:decreaseEffort and increaseEffort on Left and Right in the model picker; effortSlider:decreaseEffort and increaseEffort on Left and Right in the slider /effort opens with no arguments, 'Requires v2.1.284 or later'."
  - title: "Claude Code docs: Model configuration"
    url: "https://code.claude.com/docs/en/model-config"
    checked: 2026-12-03
    supports: "/model with no argument opens the picker, /model <alias|name> switches at once; in the picker Enter switches and saves the default, s switches for this session only, typing /model <name> behaves like Enter; claude --model <alias|name> at startup; /effort with no arguments opens a slider and left/right arrow keys adjust effort in /model; Enter in the slider or picker saves low to xhigh as the default and s applies the level to this session only; max applies to the current session only unless set through CLAUDE_CODE_EFFORT_LEVEL; Option+T toggles thinking for the current session, /config toggles thinking mode and saves alwaysThinkingEnabled in ~/.claude/settings.json; Ctrl+O shows thinking as gray italic text; thinking can't be turned off on Opus 5.5, Sonnet 5.5, Haiku 5.5 or the Fable models, the session toggle and the /config row show 'Thinking can't be turned off', a saved alwaysThinkingEnabled: false or MAX_THINKING_TOKENS=0 has no effect there, the model decides per step how much to think based on the effort level, the saved setting applies again on a model that accepts it; on the Anthropic API thinking can be turned off on models such as claude-opus-5, claude-sonnet-5 and claude-haiku-4-5, aliases such as sonnet select models where it can't, so set the model by its ID; on providers such as Amazon Bedrock and Microsoft Foundry, models with adaptive reasoning may still think with thinking off, so lower the effort level."
  - title: "Claude Code docs: Terminal configuration"
    url: "https://code.claude.com/docs/en/terminal-config"
    checked: 2026-12-03
    supports: "Enable Option key shortcuts on macOS: Option+P to switch models is one of the Option shortcuts; most terminals do not send Option as a modifier by default, so they do nothing until you enable it; the setting is usually labeled 'Use Option as Meta Key'; Apple Terminal: Settings → Profiles → Keyboard; iTerm2: Settings → Profiles → Keys → General, Left and Right Option key to 'Esc+'; VS Code: terminal.integrated.macOptionIsMeta true; Ghostty, Kitty and others: an Option-as-Alt or Option-as-Meta setting in the configuration file."
  - title: "Claude Code docs: Use Claude Code Desktop"
    url: "https://code.claude.com/docs/en/desktop"
    checked: 2026-12-03
    supports: "Cmd+/ on macOS shows all shortcuts in the Code tab; the table lists Cmd Shift I (Open model menu) and Cmd Shift E (Open effort menu) and no thinking key; 'These shortcuts apply to the Code tab'; on Windows and Linux Cmd becomes Ctrl, Cmd+Option becomes Alt."
  - title: "Claude Help Center: Change the model, effort, and thinking settings"
    url: "https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings"
    checked: 2026-12-03
    supports: "The model menu next to the send button controls the model, the effort and thinking; click the model name to choose, 'More models' shows others; click 'Effort' to choose a level; for models with effort levels, mouse over 'Effort' and switch the 'Thinking' (or 'Extended') toggle, for other models switch 'Extended' in the model menu; the toggle doesn't appear for models where thinking is always on, and a lower effort level makes them think less; 'Thinking cannot be turned off in Claude when using Claude Fable 5.2, Claude Haiku 5.5, Claude Sonnet 5.5, Claude Opus 5.5, Claude Fable 5.1, or Claude Opus 5'; changes can be made at any point in a conversation and apply from Claude's next response; on iPhone, tap the model name in the message box. The page names no keyboard shortcut. 'Updated yesterday' (dateModified 2026-12-02) when read on 2026-12-03."
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-12-03
    supports: "Double-tapping Option opens a text box to type a message and start a new chat; the page names no model or thinking key. Dated November 2, 2026."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-03
    supports: "Under the field the model (Haiku by default) and thinking (off by default) sit together in one outlined group; click a bar to pick it; click the right half of a control's label for the next value up and the left half for the one before; the scroll wheel steps too, and so do fn↑ and fn↓ (thinking) and fn→ and fn← (model), wherever the keyboard is in the panel, which on a Mac keyboard are Page Up, Page Down, End and Home, and the dedicated keys do the same; with ⌘, ⌥ or ⌃ they are not cl_quick's, nor are ⇧End and ⇧Home; ⇧fn↑ and ⇧fn↓ scroll the answers; a warm tint marks Fable and thinking at Extra or Max; the model bars are the newest Haiku, Sonnet, Opus and Fable the account has, as Claude Code lists them, and a family the account lacks isn't offered; Thinking is Off or the efforts the chosen model takes (Low, Medium, High, Extra, Max) and a step it doesn't take moves to the nearest; a pick holds for that chat and a new chat goes back to the defaults; Settings ▸ General ▸ CHAT ▸ Model and Thinking set what new chats start with; the model and thinking pickers change the running claude, so a chat keeps its conversation; the keys button lists the shortcuts, these on its Model & window page; needs an Apple silicon Mac, macOS 13 or later and Claude Code. Source copy: sources/README-v26.11.2.md, identical to the README at the v26.11.2 tag."
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-03
    supports: "26.11.0, 'Model and thinking as bar controls': the ⌘ arrow keys stepped (⌘↑ ⌘↓ thinking, ⌘→ ⌘← model). 26.11.1: 'Model and thinking keys are no longer ⌘ arrows', because in a Mac text field plain ⌘ arrows are the caret's jumps to the line's and the text's start and end; 'Model and thinking keys are now the fn arrows', fn↑ fn↓ thinking and fn→ fn← model, Page Up, Page Down, End and Home on a Mac keyboard. Sections 26.11.0 to 26.11.2 only."
related:
  - /use-cases/claude-code-floating-window/
  - /blog/claude-shortcut-mac/
  - /blog/claude-quick-entry/
  - /
---

The Claude thinking mode shortcut on a Mac is Option+T in Claude Code. It turns extended thinking on or off, and Anthropic's docs, read on 3 December 2026, say it works on macOS without setting Option as Meta, the terminal setting that Option+P and other Option shortcuts need. It does nothing on models that always think. For the Claude app's chat, Anthropic's help article on these settings names no keyboard shortcut: you use the model menu by the send button. cl_quick, a Mac app, steps thinking with fn↑ and fn↓ and the model with fn→ and fn←.

Facts about Claude and Claude Code here come from Anthropic's own pages, cl_quick's from its README and CHANGELOG. cl_quick is a free app, independent of Anthropic and not affiliated with it.

## Claude thinking mode shortcut, app by app

| Where | Thinking | Model |
|---|---|---|
| Claude Code in a terminal | Option+T toggles extended thinking. `/effort`, or the arrow keys in the `/model` picker, sets the effort | Option+P switches the model. `/model` opens the same picker |
| Claude Desktop, Code tab | Cmd+Shift+E opens the effort menu. No thinking key in Anthropic's table | Cmd+Shift+I opens the model menu |
| Claude app, chat | No key in Anthropic's help article. The toggle is in the model menu by the send button | No key in the help article. Click the model name by the send button |
| cl_quick | fn↑ and fn↓ step through Off and the efforts the model takes | fn→ and fn← step through Haiku, Sonnet, Opus and Fable |

In Claude Code on Windows and Linux, Alt takes Option's place. In the Code tab, Ctrl takes Cmd's.

## Option+T in Claude Code

In an interactive Claude Code session, Option+T turns extended thinking on or off for that session. The keybindings page lists it as the action `chat:thinkingToggle`, written Meta+T, and meta is the Option key on a Mac. To put it on another key, run `/keybindings`, which creates or opens `~/.claude/keybindings.json`.

The toggle only lasts for the session. For a default, the model configuration page says to run `/config` and toggle thinking mode, which Claude Code saves as `alwaysThinkingEnabled` in `~/.claude/settings.json`. Thinking stays collapsed in the transcript. Ctrl+O shows it, in gray italic text.

### Why Option+T works when Option+P doesn't

Most Mac terminals don't send Option as a modifier by default, Anthropic's terminal page says, so Claude Code's Option shortcuts do nothing until you turn it on. The interactive mode page names the ones that need it: Alt+B, Alt+F, Alt+D, Alt+Y and Alt+P. Option+T isn't among them. Its own row on that page says it works on macOS without configuring Option as Meta.

So if Option+T toggles thinking and Option+P does nothing, the terminal is the reason. The setting is usually labelled "Use Option as Meta Key", and the terminal page says where to find it:

- In Apple's Terminal, open Settings → Profiles → Keyboard and check "Use Option as Meta Key".
- In iTerm2, open Settings → Profiles → Keys → General and set Left Option key and Right Option key to "Esc+".
- In VS Code's terminal, set `terminal.integrated.macOptionIsMeta` to `true`.
- In Ghostty, Kitty and others, look for an Option-as-Alt or Option-as-Meta setting in the configuration file.

## Models where thinking can't be turned off

If Option+T seems to do nothing, check the model first. Claude Code's interactive mode and model configuration pages, read on 3 December 2026, name the same ones: Opus 5.5, Sonnet 5.5, Haiku 5.5 and the Fable models. On those, the session toggle and the `/config` row show "Thinking can't be turned off" instead of a switch, and a saved `alwaysThinkingEnabled: false` or `MAX_THINKING_TOKENS=0` has no effect. The model decides per step how much to think, based on the effort level. Switch to a model that accepts thinking off and your saved setting applies again.

The Claude app's help article, updated on 2 December 2026, has its own list. Thinking can't be turned off there with Claude Fable 5.2, Claude Haiku 5.5, Claude Sonnet 5.5, Claude Opus 5.5, Claude Fable 5.1 or Claude Opus 5. For those the toggle doesn't appear, and a lower effort level makes Claude think less.

Two more cases, from the model configuration page. On the Anthropic API you can turn thinking off on models such as `claude-opus-5`, `claude-sonnet-5` and `claude-haiku-4-5`, but an alias like `sonnet` selects a model where you can't, so set the model by its ID. On providers such as Amazon Bedrock and Microsoft Foundry, models with adaptive reasoning may still think with thinking off; lower the effort level instead.

## Claude switch model shortcut in Claude Code

Option+P switches models without clearing your prompt, the interactive mode page says. On the keybindings page the action is `chat:modelPicker`, "Open model picker". It's one of the keys that need Option set as Meta.

With no key at all, `/model` opens the same picker, and `/model` followed by a name switches at once. In the picker, Enter switches and saves the model as your default for new sessions, while `s` switches for this session only. Typing `/model` with a name behaves like Enter, so it saves too. To run a single session on a model, start it with `claude --model` and the model's alias or name.

Effort has its own keys. In the `/model` picker, the left and right arrows move the effort slider. `/effort` with no argument opens that slider by itself, and the keybindings page says its arrow keys need Claude Code v2.1.284 or later. Enter saves the level as your default and `s` keeps it to this session. Max is the exception: Claude Code applies it to the current session only, unless you set it through the `CLAUDE_CODE_EFFORT_LEVEL` environment variable.

{{live:/blog/cheapest-claude-model/}}What each model costs, and when a small one is enough, is on the [cheapest Claude model](/blog/cheapest-claude-model/) page.{{/live}}

## Is there a Claude extended thinking shortcut in the Claude app?

Not in the pages read for this article. Anthropic's help article on the model, effort and thinking settings names no keyboard shortcut, and the quick entry page, about the text box a double-tap of Option opens, names no model or thinking key either. The help article puts all three settings in the model menu next to the send button:

- Click the model name to change the model. "More models" shows the rest.
- For a model with effort levels, click "Effort" and choose a level. To turn thinking on or off, move the pointer over "Effort" and switch the "Thinking" (or "Extended") toggle.
- For other models, the "Extended" toggle sits in the model menu itself.
- On an iPhone, tap the model name in the message box.

You can change any of these at any point in a conversation, and the change applies from Claude's next response. What quick entry does have, from screenshots to voice, is on the [Claude Quick Entry](/blog/claude-quick-entry/) page.

The Desktop app's Code tab does have keys. Anthropic's Claude Code Desktop page lists Cmd+Shift+I for the model menu and Cmd+Shift+E for the effort menu, and Cmd+/ shows the rest. There's no thinking key in its table. The other Code tab keys are in [Claude desktop shortcuts on a Mac](/blog/claude-shortcut-mac/).

## Thinking and model keys in cl_quick

cl_quick is a free macOS menu bar app: press its shortcut over any app and a chat opens, answered by your own Claude Code. The chats count against your account's Claude plan limits. It needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in.

Under the field, the model (Haiku by default) and thinking (off by default) sit together in one outlined group. Click a bar to pick it. Or step with the keys, from wherever the keyboard is in the panel: the field, an answer, a page.

| Keys | On a Mac keyboard | Steps |
|---|---|---|
| fn↑, fn↓ | Page Up, Page Down | Thinking, up and down |
| fn→, fn← | End, Home | The model, up and down |

The dedicated Page Up, Page Down, End and Home keys do the same, so on a keyboard that has them you don't need fn. Clicking the right half of a control's label gives the next value up and the left half the one before, and the scroll wheel steps too.

Thinking is Off or the efforts the chosen model takes, out of Low, Medium, High, Extra and Max, and a step the model doesn't take moves to the nearest one. The model bars are the newest Haiku, Sonnet, Opus and Fable your account has, as Claude Code lists them; a family the account lacks isn't offered. A warm tint marks the costly steps: Fable, and thinking at Extra or Max. The README doesn't say what Off does on the models Anthropic lists as always thinking.

A pick holds for that chat. A new chat goes back to the defaults, which you set under Model and Thinking in Settings ▸ General ▸ Chat. Switching either one mid-chat keeps the conversation, because the pickers change the running `claude`.

Modifiers change things. With ⌘, ⌥ or ⌃ held, the fn arrows aren't cl_quick's, and ⇧fn↑ and ⇧fn↓ scroll the answers instead. The first release stepped with the ⌘ arrows; a later one moved the keys to fn, because in a Mac text field the ⌘ arrows jump the caret to the start or end of a line or the text. The keys button lists all of this on its Model & window page, and the [Claude Code floating window](/use-cases/claude-code-floating-window/) page covers the chat window itself.

## The short version

In a terminal, the Claude thinking mode shortcut is Option+T, and it needs no Option-as-Meta setting. Option+P switches the model once Option is Meta. In the Claude app's chat there's no documented key, so use the model menu by the send button. In the Desktop app's Code tab, Cmd+Shift+I and Cmd+Shift+E open the model and effort menus. In cl_quick, the fn arrows step both.

[The install page](/install/) has cl_quick's steps, and the [FAQ](/faq/) says what it sends and what it keeps. The home page shows the [Claude quick chat](/) on one screen.
