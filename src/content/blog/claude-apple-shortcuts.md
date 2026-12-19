---
title: "Claude Apple Shortcuts: open Claude in one step on a Mac"
description: "Claude Apple Shortcuts on a Mac: an Open URLs shortcut for claude://, a keyboard trigger, and what Spotlight can and can't do with Claude."
h1: "Claude Apple Shortcuts: a shortcut that opens Claude, and what Spotlight adds"
mainKeyword: "claude apple shortcuts"
kind: how-to
draft: true
published: 2027-03-01
updated: 2027-03-01
author: n-uf
takeaways:
  - "On a Mac, a shortcut that opens Claude can be two actions: a URL action holding claude://claude.ai/new and an Open URLs action. Apple's guide says Open URLs also works with other installed apps' URL schemes."
  - "Anthropic's page says the q value in a claude:// link only prefills the prompt, so you review it and send it yourself. A folder in a Claude Code link always needs confirming."
  - "Apple's guide lists several ways to run a finished shortcut, among them a keyboard shortcut set in the Shortcuts app, Control Center in the menu bar, and the Dock."
  - "Spotlight can run a shortcut by name, and Apple's macOS 27 pages describe quick keys for actions and shortcuts. They describe no way to chat with Claude in Spotlight itself."
  - "Anthropic documents an Ask Claude action for Shortcuts in Claude for iOS. It documents none for Claude Desktop on the Mac, where the claude:// link is the route."
faq:
  - q: "Do I need Claude Desktop for a shortcut that opens Claude?"
    a: "For a claude:// link, yes. Anthropic's page says Claude Desktop is the app that handles those links, and the operating system launches it first if it isn't running. The Shortcuts app is Apple's and is already on your Mac. Nothing else is installed for the shortcut itself."
  - q: "How do I run an Apple shortcut with a keyboard shortcut?"
    a: "In the Shortcuts app, double-click the shortcut, click the settings control, click Add Keyboard Shortcut and press the keys you want. Then press them in any app. Apple's page warns that some keyboard shortcuts are reserved for system use and can't be overridden, so a key that does nothing may be one of those."
  - q: "How do I run a shortcut from Spotlight?"
    a: "Press Command-Space, or click the Spotlight icon in the menu bar, and type the shortcut's name. Apple's page says this works for the built-in shortcuts and any you've added in the Shortcuts app. Pressing Command-3 after opening Spotlight limits the results to actions, which Apple's keyboard shortcuts page also lists."
  - q: "Can Spotlight answer my questions with Claude?"
    a: "Not on a Mac, as Apple's pages describe it. Spotlight's own question features are Apple's: a Use Model action that needs Apple Intelligence, and Ask a question for Siri. Spotlight can run your shortcut, and that shortcut can open Claude Desktop with your question typed in. On an iPhone, Anthropic's page describes Ask Claude in Spotlight."
  - q: "Is there an Ask Claude action in Shortcuts on a Mac?"
    a: "Not one Anthropic documents. Its Help Center describes an Ask Claude action for Shortcuts in Claude for iOS, on iOS 18 and later, and we found no page describing one for Claude Desktop on the Mac. There, a shortcut opens Claude Desktop through a claude:// link, using the URL and Open URLs actions."
sources:
  - title: "Claude Help Center: Open Claude Desktop with a link"
    url: "https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link"
    checked: 2026-11-30
    supports: "Dated June 30, 2026. Claude Desktop (macOS, Windows, Linux) handles claude:// links much like a browser handles https://; if it isn't running the operating system launches it; claude://claude.ai/new with an optional q that prefills the prompt field so the user can review it before sending; claude://code/new with q (prompt is an alias) and folder (absolute path, only the first folder applied; any folder supplied through a link is treated as untrusted and always gets a confirmation dialog); all values must be URL-encoded; q is cut off at about 14,000 characters. The page doesn't mention Spotlight or Shortcuts."
  - title: "Claude Help Center: Use Claude app intents, shortcuts, and widgets on iOS"
    url: "https://support.claude.com/en/articles/10263469-use-claude-app-intents-shortcuts-and-widgets-on-ios"
    checked: 2026-11-30
    supports: "Dated July 9, 2026. iOS 18 and above: the Ask Claude App Intent works from Spotlight, Siri, the Share menu and the Shortcuts app; messages count toward your usage limit. The page is about iOS; a Help Center search for Shortcuts, Siri, Spotlight and intents on 2026-11-30 found no Mac equivalent."
  - title: "Apple Support: About share actions in Shortcuts on Mac"
    url: "https://support.apple.com/guide/shortcuts-mac/apdaf74d75a5/mac"
    checked: 2026-11-30
    supports: "macOS 27 version. Open URLs takes any links passed as input and opens them in Safari, and also supports URL schemes provided by other apps you've installed; search the action list with the keyword open."
  - title: "Apple Support: Use another app's URL scheme in Shortcuts on Mac"
    url: "https://support.apple.com/guide/shortcuts-mac/apd68802640c/mac"
    checked: 2026-11-30
    supports: "macOS 27 version. For an app with a URL scheme but no built-in action, build the URL with the URL action and open it with the Open URLs or Open X-Callback URL action; schemes often need text URL-encoded, which can be hard to read. The page names no action that does the encoding."
  - title: "Apple Support: Use the Ask for Input action in Shortcuts on Mac"
    url: "https://support.apple.com/guide/shortcuts-mac/use-the-ask-for-input-action-apd68b5c9161/mac"
    checked: 2026-11-30
    supports: "macOS 27 version. Ask for Input presents a dialog when the shortcut runs; it supports words, dates or numbers; after you click Done the data is passed to the next action or stored as a Magic Variable."
  - title: "Apple Support: Run a shortcut while working on your Mac"
    url: "https://support.apple.com/guide/shortcuts-mac/run-a-shortcut-from-another-app-apd163eb9f95/mac"
    checked: 2026-11-30
    supports: "macOS 27 version. Keyboard shortcut: double-click a shortcut, click the settings control, click Add Keyboard Shortcut, press a key combination; some keyboard shortcuts are reserved for system use and cannot be overridden. Control Center: open it from the menu bar, Edit Controls, Shortcuts, Run Shortcut, Add to Control Center. Dock: File > Add to Dock. From the Dock and menu bar, content in your apps isn't used as input."
  - title: "Apple Support: Run a shortcut from Spotlight"
    url: "https://support.apple.com/guide/shortcuts-mac/run-a-shortcut-from-spotlight-apd8d2af91df/mac"
    checked: 2026-11-30
    supports: "Open Spotlight with the menu bar icon or Command-Space bar and enter the shortcut's name; works for the built-in shortcuts and ones added in the Shortcuts app; Command-3 after opening Spotlight limits results to actions. The page shows no version selector."
  - title: "Apple Support: Take actions and shortcuts in Spotlight on Mac"
    url: "https://support.apple.com/guide/mac-help/take-actions-and-shortcuts-in-spotlight-mchl4953dfeb/mac"
    checked: 2026-11-30
    supports: "macOS 27 version. Spotlight runs actions from the keyboard; examples include Use Model (asks an LLM, only with Apple Intelligence) and Ask a question (asks Siri, only with Siri AI on); Command-3 narrows to actions; 'Assign quick keys for actions or shortcuts': click Add quick keys next to an action and enter the keys; the example is ft for Start FaceTime Call, with a name typed after it. Siri AI is in beta on macOS 27."
  - title: "Apple Support: Find what you need with Spotlight on Mac"
    url: "https://support.apple.com/guide/mac-help/search-with-spotlight-mchlp1008/mac"
    checked: 2026-11-30
    supports: "macOS 27 version (the guide has a version selector). Spotlight finds apps, files, emails and messages; Command-Space opens it; Return opens a result; calculations, unit conversion, word definitions, clipboard history; with Siri AI (Beta) on, Spotlight is where you start a conversation with Siri. The guide's contents list pages on Siri with ChatGPT and on turning on ChatGPT, and none on Claude."
  - title: "Apple Support: Spotlight keyboard shortcuts on Mac"
    url: "https://support.apple.com/guide/mac-help/spotlight-keyboard-shortcuts-mh26783/mac"
    checked: 2026-11-30
    supports: "macOS 27 version. Command-Space bar opens or closes Spotlight; Option-Command-Space bar opens a Finder window with the search field selected; Command-1 Applications, Command-2 Files, Command-3 Actions, Command-4 Clipboard; Return opens a result."
  - title: "Raycast Manual: Settings"
    url: "https://manual.raycast.com/settings"
    checked: 2026-11-30
    supports: "The Raycast Hotkey defaults to ⌥Space."
  - title: "Alfred Help: Your first 5 minutes with Alfred"
    url: "https://www.alfredapp.com/help/getting-started/first-5-minutes/"
    checked: 2026-11-30
    supports: "By default, Alfred's hotkey is ⌥Space (Alt + Space)."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Install: Apple silicon, macOS 13 or later, Claude Code signed in; Shortcut (⌃⇧Space by default, with ⇧⌘Space and ⌥Space); Ask about the selected text in any app (right-click ▸ Services ▸ Ask cl_quick; a key can be set in System Settings ▸ Keyboard ▸ Keyboard Shortcuts ▸ Services; the selection arrives in the field as a quote, ready to edit and not sent; over 20,000 characters is cut; no Accessibility permission); With cl_audit: cl-quick://chat?folder=<percent-encoded Claude Code folder> opens the bar on the profile that uses that folder when no chat is under way; chat only picks a profile and opens the bar, never sends a message or fills the field; matched by the path as written; spaces are %20, not +; cl-quick://ask?text=<percent-encoded text> (with &folder=… as for chat) puts the text into the field as a draft, after what is already there, up to 10,000 characters in all; it never sends, you read the draft and press Return; without text it is chat; percent-encode only: spaces in text are %20 and a + stays a plus; the incognito sentence."
    quote: "Other apps can open a quick chat with `cl-quick://chat?folder=<percent-encoded Claude Code folder>`"
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "The 26.11.2 entry 'cl-quick://ask?text=… for launchers': other apps can open the bar with their text already in the field as a draft (after what is there, up to 10 000 characters); it never sends, and folder works as in chat."
related:
  - /blog/claude-alfred-workflow/
  - /blog/raycast-claude/
  - /use-cases/claude-code-floating-window/
  - /blog/claude-shortcut-mac/
---

The simplest Claude Apple Shortcuts setup on a Mac is a shortcut with two actions: a URL action that holds `claude://claude.ai/new`, and an Open URLs action that opens it. Run it and Claude Desktop opens on a new chat. Add `?q=` and some text, and the text is already in the prompt box; you press send yourself. The Shortcuts app comes with your Mac, and you can start the shortcut from a key, the menu bar, the Dock or Spotlight. This page was written from Apple's and Anthropic's own pages, read on 30 November 2026.

## Can Apple Shortcuts start Claude?

On a Mac, yes, through a link. Anthropic's page on opening Claude Desktop with a link says Claude Desktop handles `claude://` links much like a browser handles `https://` ones, and that the operating system launches it first if it isn't running. Apple's guide covers the other half. Its page on another app's URL scheme says that when an app has a URL scheme but no built-in action, you build the URL with the URL action and open it with Open URLs. A second Apple page says Open URLs supports the URL schemes of other apps you've installed, and that searching the action list for "open" finds it.

On an iPhone, Claude Apple Shortcuts work differently. Anthropic's page on app intents says Claude for iOS, on iOS 18 and later, has an Ask Claude action you can use in the Shortcuts app, from Siri and from Spotlight, and that its messages count toward your usage limit. That page is about iOS. We found no Anthropic page that describes the same action for Claude Desktop on the Mac, so on a Mac the link is the route.

## Build a shortcut that opens Claude

1. Open the Shortcuts app and create a new shortcut.
2. Add a **URL** action. In it, enter a fixed prompt:

```
claude://claude.ai/new?q=Explain%20this%20in%20plain%20words
```

3. Add an **Open URLs** action after it. It takes the URL as its input.
4. Run the shortcut from the Shortcuts app.

The `%20` is a space. Anthropic's page says every value in a link must be URL-encoded, and Apple's page on other apps' URL schemes says the same about text, adding that encoded text is hard to read. Leave `?q=` off and you get a blank new chat. Anthropic's page also says text in `q` is cut off at about 14,000 characters.

### Ask for text first, then open the chat

You can put an **Ask for Input** action in front, so the shortcut asks what you want to say. Apple's page says it takes words, dates or numbers, and that after you click Done the answer passes to the next action or is kept as a Magic Variable. That variable can go into the URL after `?q=`.

The catch is encoding. The answer is plain text, and the link needs it encoded. None of the Apple pages read for this article names an action that encodes text for you. Try the shortcut with a question that has spaces, a question mark and an ampersand, and see whether the prompt arrives whole. If it doesn't, keep to fixed prompts, one shortcut each, or look in the Shortcuts app's action list for one that encodes text.

### Claude Code with a folder

Anthropic's page gives a link for a Claude Code session too: `claude://code/new`, with `q` for the prompt and `folder` for the working directory, as an absolute path. Only the first folder is applied. A folder that comes from a link is always treated as untrusted, so Claude Desktop shows a confirmation dialog before using it, even for a folder you've trusted before.

## Start the shortcut from a key, the menu bar or the Dock

Apple's page on running a shortcut while you work lists several routes. These three suit a shortcut that opens Claude.

- **A keyboard shortcut.** In the Shortcuts app, double-click the shortcut, click the settings control, click **Add Keyboard Shortcut** and press the keys. Then press them in any app. Apple notes that some keyboard shortcuts are reserved for system use and can't be overridden.
- **The menu bar.** Open Control Center from the menu bar and click **Edit Controls**. Click Shortcuts on the left, choose **Run Shortcut**, then **Add to Control Center**. The shortcut then runs from Control Center.
- **The Dock.** Select the shortcut in the app and choose File ▸ **Add to Dock**.

From the Dock and the menu bar, Apple's page says, content in your apps isn't used as input. For this shortcut that doesn't matter: the prompt is in the link, or Ask for Input asks for it.

## Claude from Spotlight on a Mac

Apple's Spotlight pages, as read for this article, are the macOS 27 versions, and the guide has a version selector. What follows is for macOS 27. If you're on an older macOS, switch the version on Apple's page and read what Spotlight does there.

Spotlight is Apple's search. Apple's page says it finds your apps, files, emails and messages, opens with Command-Space, and does sums, unit conversions and word definitions. Command-1 limits results to applications, Command-2 to files, Command-3 to actions and Command-4 to the clipboard.

Spotlight can do three things for Claude. It lists apps, so typing Claude's name should bring up Claude Desktop, and Return opens it. It runs shortcuts: Apple's page says to open Spotlight and enter the shortcut's name, and that this works for shortcuts you've added in the Shortcuts app. And it gives you quick keys. Apple's page on actions says they work for actions or shortcuts: click **Add quick keys** next to one and enter the letters. Its example is `ft` for starting a FaceTime call, with a name typed after it.

Chatting with Claude in Spotlight itself isn't something Apple's Mac pages describe. The question features there are Apple's: the actions page lists a Use Model action, which needs Apple Intelligence, and an Ask a question action for Siri, which needs Siri AI turned on. The Spotlight page says that with Siri AI (Beta) on, Spotlight is where you start a conversation with Siri. The guide's contents have pages on Siri with ChatGPT and none on Claude. A shortcut closes the gap: Spotlight runs it, Ask for Input collects your words, and the link opens Claude Desktop with them in the box.

## cl_quick from Shortcuts, and from Services

cl_quick is a free menu bar app that puts a small Claude chat bar over any app on your Mac, with your own Claude Code doing the answering. It runs on Apple silicon with macOS 13 or later, and needs Claude Code signed in. It's independent, with no affiliation to Anthropic or Apple.

Open URLs takes other apps' URL schemes, so the shortcut you built for Claude Desktop works for cl_quick with a different link in the URL action:

```
cl-quick://ask?text=Explain%20this%20in%20plain%20words
```

Run it and cl_quick's bar opens with that sentence in the field as a draft, after anything already there; the link never takes the field past 10,000 characters in all. cl_quick never sends it for you. Return does, once you've read it. The README asks for the text percent-encoded, spaces as `%20`, and says a `+` stays a plus. With Ask for Input in front, the answer can go after `text=` the way it goes after `q`, and the same caveat holds: try a question with spaces and an ampersand and see whether the draft arrives whole.

To land on a particular profile, add `&folder=` and the percent-encoded Claude Code folder. On its own, the folder goes in cl_quick's `chat` link, which opens the bar and nothing more:

```
cl-quick://chat?folder=%2FUsers%2Fyou%2F.claude
```

With no chat under way, the bar opens on the profile that uses that folder. `chat` never sends a message or fills the field.

The Services menu covers text you've already selected: right-click ▸ Services ▸ **Ask cl_quick**. The bar opens with your selection quoted, ready to edit and not sent, and a selection over 20,000 characters is cut. You can give it a key in System Settings ▸ Keyboard ▸ Keyboard Shortcuts ▸ Services. Chats count against the profile's Claude plan limits. [Quick chats are incognito](/use-cases/claude-code-incognito/): nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account. The [install page](/install/) has the download, the [FAQ](/faq/) has the short answers, and the [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/) page covers Anthropic's own quick entry.

## Keys that collide

Spotlight owns Command-Space, and Option-Command-Space opens a Finder window with the search field selected, per Apple's keyboard shortcuts page. A key you set in the Shortcuts app can't take one that macOS reserves, so if your combination does nothing, try another. The [Claude desktop shortcut on a Mac](/blog/claude-shortcut-mac/) page lists Anthropic's keys and how to check for a clash.

Raycast and Alfred both default to ⌥Space, per their own pages, and both can open the same links: see [Claude in Raycast](/blog/raycast-claude/) and the [Claude Alfred workflow](/blog/claude-alfred-workflow/) page. ⌥Space is also one of cl_quick's presets; its default on a new install is ⌃⇧Space. Apple's shortcuts need no extra app, and that's the reason to pick them.
