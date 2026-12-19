---
title: "Claude screenshot shortcut on Mac: capture and ask in one go"
description: "The Claude screenshot shortcut on a Mac: double-tap Option and drag in Claude Desktop, or ⌃⇧⌘4 to the clipboard and paste the picture into Claude."
h1: "The Claude screenshot shortcut on a Mac, and the macOS keys that work anywhere"
mainKeyword: "claude screenshot shortcut mac"
kind: how-to
draft: false
published: 2026-12-17
updated: 2026-12-19
author: n-uf
takeaways:
  - "In Claude Desktop, a double-tap of Option opens Quick Entry, a \"Drag to take a screenshot\" prompt appears, and the area you drag over is attached to your message. It needs the Screen recording and Accessibility permissions."
  - "macOS has its own keys: ⇧⌘4 for an area, ⇧⌘5 for the Screenshot app. Adding Control, as in ⌃⇧⌘4, copies the picture to the clipboard instead of saving a file to the desktop."
  - "Anthropic's upload page says you can copy images and paste them from your clipboard into Claude, so ⌃⇧⌘4 and then ⌘V in the chat box gets a screenshot into a Claude chat without Quick Entry."
  - "In Claude Code in a terminal an image pastes with Ctrl+V (Cmd+V in iTerm2), and an [Image #N] chip appears at the cursor."
  - "cl_quick, an independent free Mac app, attaches a screenshot on ⌘V, a drop or its camera key: up to 5 attachments per message, scaled down in memory to 1568 pixels."
faq:
  - q: "What permission does Claude need to take a screenshot on a Mac?"
    a: "Screen recording. Anthropic's Quick Entry page says it is required to capture screenshots and to share application windows, and Quick Entry itself also needs Accessibility. You review both in System Settings > Privacy & Security. The macOS keys need nothing from Claude, because you take the picture yourself and paste it."
  - q: "How do I copy a Mac screenshot instead of saving a file?"
    a: "Hold Control as well: ⌃⇧⌘4 copies an area and ⌃⇧⌘3 the whole screen, by Apple's page. If you've already taken one, Control-click the thumbnail in the corner of the screen and choose Save to Clipboard. Then press ⌘V wherever you want the picture, such as a Claude chat."
  - q: "Why doesn't Cmd+V paste a screenshot into Claude Code on a Mac?"
    a: "Because Claude Code's image paste key is Ctrl+V. Anthropic's interactive-mode page lists Ctrl+V to paste an image from the clipboard, and names Cmd+V only for iTerm2, with no other terminal. When the paste works, an [Image #1] chip appears at the cursor, so that's the sign to look for."
  - q: "Do I need Claude Desktop to send Claude a screenshot?"
    a: "No. Only Quick Entry needs Claude Desktop. Anthropic's upload page lists three ways to add an image to a chat: the + button, dragging the file into the chat window, and pasting from the clipboard. So a screenshot copied with ⌃⇧⌘4 goes in with ⌘V."
  - q: "How do I screenshot just one window on a Mac?"
    a: "Press ⇧⌘4, then Space. The pointer turns into a camera; click the window, and hold Option as you click to leave out its shadow. That's Apple's page. In Claude Desktop, double-tap Option and click the window instead, and Quick Entry attaches its contents to your message."
sources:
  - title: "Claude Help Center: Use quick entry with Claude Desktop on Mac"
    url: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac"
    checked: 2026-11-30
    supports: "Double-tap Option opens quick entry from any app; Visual context as one of three capabilities; the 'Drag to take a screenshot' prompt by the cursor, click and drag, the screenshot is attached to the message; click an application window to attach its contents; click the arrow icon or press Enter to send; Screen recording is required to capture screenshots and share application windows, Accessibility for quick entry functionality, both reviewed in System Settings > Privacy & Security; Claude Desktop installed and running, possibly in the background; macOS 12 or later; common use cases (error messages or application windows for debugging, screenshots while browsing). Re-read 2026-11-30: marked 'Updated over 4 weeks ago'; no troubleshooting section; the page does not say where a capture is kept."
    quote: "A \"Drag to take a screenshot\" prompt will appear by your cursor."
  - title: "Apple Support: Take a screenshot on Mac"
    url: "https://support.apple.com/en-us/102646"
    checked: 2026-11-30
    supports: "Shift-Command-3 whole screen; Shift-Command-4 portion (crosshair, drag, release; Esc cancels; Space while dragging moves the area); Shift-Command-4 then Space for a window or menu (camera pointer, Option-click leaves out the shadow); Shift-Command-5 opens the Screenshot app and its Options (timer, save location, floating thumbnail, pointer, capture format: SDR PNG or HDR HEIF on supported Macs with macOS Tahoe 26 or later); default save to the desktop named 'Screen Shot [date] at [time]'; Control-click the thumbnail > Save to Clipboard, or add Control to the keys (Control-Shift-Command-3); some apps, such as the Apple TV app, might not let you take screenshots of their windows. Published September 14, 2026."
    quote: "To save a screenshot to the Clipboard instead of your desktop, Control-click the screenshot thumbnail that appears in the corner of your screen, then choose Save to Clipboard from the shortcut menu that appears."
  - title: "Apple Support: Take screenshots or screen recordings on Mac"
    url: "https://support.apple.com/guide/mac-help/take-a-screenshot-mh26782/mac"
    checked: 2026-11-30
    supports: "Shift-Command-5 opens Screenshot and its tools; the tip that holding Control while pressing the other keys copies the screenshot so you can paste it somewhere, for example Control-Shift-Command-3 for the whole screen."
  - title: "Apple Support: Mac keyboard shortcuts"
    url: "https://support.apple.com/en-us/102650"
    checked: 2026-11-30
    supports: "Command-V pastes the contents of the Clipboard into the current document or app; Command-C copies the selected item to the Clipboard; Shift-Command-5 takes a screenshot or makes a screen recording."
  - title: "Claude Help Center: Upload files to Claude"
    url: "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
    checked: 2026-11-30
    supports: "Dated July 23, 2026. Image formats JPEG, PNG, GIF and WebP; add files from the + button in the lower left corner of the chat box, Add files or photos, or drag and drop into the chat window; 'You can also copy images and paste them from your clipboard into Claude'; chat uploads: images up to 8000x8000 pixels; tip: use images that are 1000x1000 pixels or larger, avoid small or low-resolution images where possible."
    quote: "You can also copy images and paste them from your clipboard into Claude."
  - title: "Claude Code docs: Interactive mode"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-11-30
    supports: "Ctrl+V or Cmd+V (iTerm2) or Alt+V (Windows and WSL) pastes an image from the clipboard and inserts an [Image #N] chip at the cursor."
    quote: "Paste image from clipboard"
  - title: "Claude Code docs: Common workflows (Work with images)"
    url: "https://code.claude.com/docs/en/common-workflows"
    checked: 2026-11-30
    supports: "Three ways to add an image: drag and drop into the Claude Code window; copy an image and paste it into the CLI with Ctrl+V (Alt+V on Windows and WSL); give an image path such as 'Analyze this image: /path/to/your/image.png'. Cmd+Click (Mac) a reference such as [Image #1] to open the image in the default viewer."
  - title: "Claude Code docs: Configure your terminal (Paste large content)"
    url: "https://code.claude.com/docs/en/terminal-config"
    checked: 2026-11-30
    supports: "Pasted text of more than 800 characters or more than three lines collapses to a placeholder such as [Pasted text #1 +120 lines], and the full content is still sent on submit."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Images: ⌘V with a screenshot or picture on the clipboard (⌃⇧⌘4 copies one) or image files copied in Finder attaches it; so does dropping image files or a picture from a page on the bar or the chat window; each shows as a large card over the field with a ✕ on its corner while the pointer is over it, Delete in an empty field removes the last one; up to 5 per message, a sixth left out with a line saying so; text on the clipboard always pastes as text; an image alone is a message; scaled down in memory to 1568 px on its long side and sent in the same connection as the text, so it stays incognito: no file is made for it, the chat shows only a thumbnail until it ends; a dropped file is read, never copied. The camera key in the bar takes a screenshot: the chat steps aside, macOS's own picker comes up (drag an area, Space for a window, Esc to cancel, which attaches nothing) and the picture attaches like a paste; the first time macOS may ask for Screen Recording (System Settings > Privacy & Security > Screen Recording), and until cl_quick has a Developer ID signature the permission may have to be granted again after an update; cl_quick never uses the clipboard: screencapture writes into a private folder of its own, the picture is read into memory and the file deleted at once; holding Control while picking sends the picture to the clipboard instead, as macOS does, and then nothing is attached. Files: PDFs and text files count toward the 5 attachments with the pictures. Intro: your own Claude Code answers on the profile's account in use, counted against that account's limits; quick chats are incognito, nothing is saved on this Mac, messages still go to Anthropic under the profile's account. Install: Apple silicon, macOS 13 or later, Claude Code signed in."
    quote: "⌘V with a screenshot or picture on the clipboard (⌃⇧⌘4 copies one)"
  - title: "cl_quick CHANGELOG"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "26.11.2: a picture's card opens big over the chat panel, fitted, with zoom 25 to 400 % and Fit (⌘0); for a picture not sent yet a pencil with pen, highlighter, box and arrow, colour and thickness, undo (⌘Z) and Clear; the marks are drawn into the picture when it closes; a sent picture is for looking only; nothing of it is written to disk."
related:
  - /blog/claude-file-upload-limits/
  - /blog/claude-shortcut-mac/
  - /use-cases/claude-code-floating-window/
  - /faq/
---

The Claude screenshot shortcut on a Mac depends on where you start. In Claude Desktop, you double-tap Option, drag over the part of the screen you want, and the picture is attached to a message. Anywhere else, you take the screenshot with macOS (⌃⇧⌘4 copies an area to the clipboard) and paste it into Claude. This page covers both, macOS's other screenshot keys, and how cl_quick, a free Mac app, takes or receives one. cl_quick is independent and not affiliated with Anthropic.

What's said here about Claude comes from Anthropic's pages, and the screenshot keys from Apple's, all read on 30 November 2026. Anthropic's help page calls the feature "quick entry" and was marked "Updated over 4 weeks ago" that day.

## Claude screenshot shortcuts on a Mac at a glance

| Route | Keys | What it needs | Where the picture goes |
|---|---|---|---|
| Quick Entry, an area | Double-tap Option, then drag | Claude Desktop running; Screen recording and Accessibility permissions | Attached to the Quick Entry message |
| Quick Entry, a window | Double-tap Option, then click the window | The same | The window's contents are attached |
| macOS, area to the clipboard | ⌃⇧⌘4, then ⌘V in the chat | Nothing from Claude | The clipboard, not the desktop |
| macOS, area to a file | ⇧⌘4 | Nothing from Claude | A file on the desktop, by default |
| macOS, the Screenshot app | ⇧⌘5 | Nothing from Claude | Where its Options say |
| cl_quick | Its camera key, ⌘V or a drop onto the bar | cl_quick, Claude Code signed in; the first capture may ask for Screen Recording | A card in the field, read into memory |

## Quick Entry: double-tap Option, then drag

Quick Entry is part of Claude Desktop, and "Visual context" is one of the three things Anthropic's page says it does. It's the Claude desktop screenshot shortcut. To capture an area:

1. Double-tap the Option key in any app. Claude Desktop has to be running, though it can sit in the background.
2. A "Drag to take a screenshot" prompt appears by your cursor.
3. Click and drag over the area you want.
4. The screenshot is attached to your message. Type your question and press Enter, or click the arrow.

For a whole window, double-tap Option and click the window instead. Its contents are attached, and you add your question. Anthropic's own examples: sending an error message or an app window when you're debugging, and capturing a page while you browse to ask about it.

Two permissions matter, both in System Settings > Privacy & Security. Anthropic's page says Screen recording is required to capture screenshots and share windows, and Accessibility is required for Quick Entry itself. The page doesn't say where a Quick Entry screenshot is kept, or in what format. That's a gap in the page, not a statement that nothing is kept.

Turning Quick Entry on, changing its shortcut and what to do when the double-tap does nothing are on the [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/) page.

## macOS's own screenshot keys

These come from Apple's page. They work in every app and need nothing from Claude.

| Keys | What they do |
|---|---|
| ⇧⌘3 | Capture the whole screen |
| ⇧⌘4 | Capture an area: a crosshair appears, you drag, and releasing the button takes it. Esc cancels; holding Space while you drag moves the area |
| ⇧⌘4, then Space | Capture a window or menu: the pointer becomes a camera, and you click the window. Hold Option as you click to leave out its shadow |
| ⇧⌘5 | Open the Screenshot app, with a timer, a save location, the floating thumbnail, the pointer and a capture format in its Options |
| Add ⌃ to the keys | Copy to the clipboard instead of saving: ⌃⇧⌘3, ⌃⇧⌘4 |

By default a capture is saved to the desktop as "Screen Shot [date] at [time]". If you've already taken one, Control-click the thumbnail in the corner of the screen and choose Save to Clipboard.

For Claude, ⌃⇧⌘4 is the one to remember. The picture goes to the clipboard, there's no file on the desktop to tidy up later, and ⌘V puts it in the chat. Apple's page also notes that some apps, such as the Apple TV app, might not let you take screenshots of their windows.

## Paste the screenshot into Claude

Anthropic's upload page lists three ways to add an image to a chat: the + button in the lower left corner of the chat box, then Add files or photos; dragging a file into the chat window; and, in the page's words, copying images and pasting them from your clipboard. Apple's list of Mac shortcuts has ⌘V paste the clipboard into the current app. So it goes: ⌃⇧⌘4, drag over the area, click in the chat box, ⌘V.

The page names four image formats (JPEG, PNG, GIF and WebP) and allows images up to 8000x8000 pixels. Its tip is to use images of 1000x1000 pixels or larger and to avoid small or low-resolution ones where possible, so a tiny crop of one button may not be the best thing to send. Counts and sizes in full are on the [Claude file upload limits](/blog/claude-file-upload-limits/) page.

A note on HDR, which no page here settles. Apple's page says that on supported Macs with macOS Tahoe 26 or later, the Screenshot app's Options can set the capture format to HDR, which uses HEIF, or SDR, which uses PNG. HEIF isn't on Anthropic's list, and its pages don't say what happens to one. If an HDR screenshot won't go in, switching the format to SDR and taking it again is worth a try.

## Pasting into Claude Code in a terminal

Claude Code uses a different key. Anthropic's interactive-mode page lists Ctrl+V, or Cmd+V in iTerm2 (Alt+V on Windows and WSL), to paste an image from the clipboard. On a Mac that means the Control key, even though Cmd+V is the usual Paste. When the paste works, Claude Code inserts an `[Image #N]` chip at the cursor, so you can point at the picture by its position:

```
What changed between [Image #1] and [Image #2]?
```

Cmd+Click a reference such as `[Image #1]` to open the picture in your default viewer. The common-workflows page lists two other ways in: drag the file into the Claude Code window, or give Claude its path, as in "Analyze this image: /path/to/your/image.png". Those are the fallbacks when a paste does nothing. Anthropic's pages have no troubleshooting section for it, but they point at four checks:

1. **The key.** Ctrl+V in a terminal, not Cmd+V, unless you're in iTerm2.
2. **Picture or text.** Claude Code folds pasted text of more than 800 characters or three lines into a placeholder such as `[Pasted text #1 +120 lines]`. If you got that, the clipboard held text: copy the picture itself, or take the screenshot again with ⌃⇧⌘4.
3. **A file, not a picture.** Apple's page says ⌘C also works on files in the Finder. Anthropic's pages don't say what Claude Code does with a file copied that way, so drag it in or give its path.
4. **The format.** JPEG, PNG, GIF or WebP; the HDR note above applies here too.

Anthropic's pages say nothing about image paste over SSH or in terminals other than iTerm2, so there's no sourced check for those.

## In cl_quick: the camera key, ⌘V or drop

cl_quick is a macOS menu bar app that opens a floating chat on a shortcut, answered by your own Claude Code. The [Claude Code floating window](/use-cases/claude-code-floating-window/) page covers the chat itself.

By its README at v26.11.2, cl_quick has a camera key in the bar. It hides the chat, and macOS's own picker takes the picture: drag an area, or press Space and click a window; Esc cancels and attaches nothing. The picture attaches like a paste. cl_quick never uses the clipboard for this: macOS writes the file into a private folder of cl_quick's own, and cl_quick reads the picture into memory and deletes the file at once. Holding ⌃ while you pick sends the picture to the clipboard instead, as macOS does, and then nothing is attached. The first time, macOS may ask for the Screen Recording permission (System Settings > Privacy & Security > Screen Recording). Until cl_quick has a Developer ID signature, you may have to grant it again after an update.

The other two ways take a picture you already have. ⌘V with a screenshot or picture on the clipboard attaches it (⌃⇧⌘4 copies one), and so does dropping image files, or a picture from a web page, on the bar or the chat window. Image files copied in Finder paste the same way. Text on the clipboard still pastes as text.

- Each picture shows as a large card over the field, with a ✕ on its corner while the pointer is over it. Delete in an empty field removes the last one.
- Click a picture's card to look at it before you send: it opens big over the chat panel, fitted, with zoom from 25 to 400 % and Fit (⌘0). A picture not sent yet also has a pencil with a pen, highlighter, box and arrow, undo (⌘Z) and Clear. The marks are drawn into the picture when it closes, and nothing is written to disk.
- A message takes up to 5 attachments, files included. A sixth is left out, with a line saying so.
- A picture alone is a message, so you can send it with no text.
- It's scaled down in memory to 1568 pixels on its long side and sent with the text. A pasted picture has no file made for it, and a file you drop is read, never copied.

Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account, and a picture goes with the message it's in. cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in.

## What to ask about a screenshot

A screenshot often says more than a description would. Questions that work with one:

- "What does this error mean, and what should I check first?" with the dialog in view.
- "Which setting on this screen turns sync off?" over a settings pane.
- "Rewrite the text in this picture in plain words."
- "Does the trend in this chart match its title?"

Watch what else is in the picture. A whole-screen capture can catch other windows, a notification or an address you didn't mean to share. An area capture, from ⇧⌘4, Quick Entry's drag or cl_quick's camera key, takes only the part you drag over.

## If the screenshot doesn't attach

Anthropic's Quick Entry page has no troubleshooting section as of 30 November 2026. Its requirements still give you a list to go through:

1. Is Claude Desktop running? It can be in the background.
2. Does it have the Screen recording permission, in System Settings > Privacy & Security?
3. Does the double-tap open Quick Entry at all? If not, see the Claude desktop shortcut on Mac page linked above.
4. Does the app you're capturing block screenshots? Apple's page says some do.
5. For a macOS capture: is the Screenshot app set to HDR? See the note above.

If Quick Entry still won't cooperate, the macOS route needs none of this: ⌃⇧⌘4, then ⌘V.

## Which route for which job

- A quick look at something on screen, in Claude Desktop: Quick Entry's double-tap and drag, once the app runs and has both permissions.
- Any other Claude chat, or a picture you want to look at before sending: ⌃⇧⌘4 and ⌘V.
- A question for your own Claude Code, over whatever app you're in: cl_quick's camera key, or a screenshot pasted into it with ⌘V.
- Claude Code in a terminal: the same clipboard, pasted with Ctrl+V (Cmd+V in iTerm2).

They can all live side by side. Quick Entry's double-tap and cl_quick's shortcut are separate keys, and the [Claude desktop shortcut on Mac](/blog/claude-shortcut-mac/) page lists the clashes to avoid.

[The install page](/install/) has cl_quick's steps, and the [FAQ](/faq/) has short answers on pictures, files and what cl_quick sends.
