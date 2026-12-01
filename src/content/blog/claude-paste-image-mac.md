---
title: "Claude paste image on Mac: Cmd+V, Ctrl+V and fixes"
description: "Claude paste image on a Mac: Cmd+V in the app, Ctrl+V in Claude Code, the [Image #1] chip, Anthropic's image limits, and what to check when nothing pastes."
h1: "Claude paste image on a Mac: which key to press, and what to check when it fails"
mainKeyword: "claude paste image mac"
kind: how-to
draft: true
published: 2026-12-21
updated: 2026-12-21
author: n-uf
takeaways:
  - "To paste an image into Claude on a Mac, copy it and paste it into the chat box. Anthropic's upload page says you can copy images and paste them from your clipboard into Claude, and the Mac's Paste shortcut is Command-V."
  - "In Claude Code in a terminal the key is Ctrl+V, or Cmd+V in iTerm2. Claude Code inserts an [Image #N] chip at the cursor so you can refer to the picture in your prompt."
  - "Anthropic's pages list JPEG, PNG, GIF and WebP, up to 8000x8000 pixels, and give 20 images per message and 10 MB per image on claude.ai. Claude Code's common-workflows page gives no image count."
  - "If a paste does nothing, check the key, whether the clipboard holds a picture or text, the format and the limits, then drag the file in or give Claude Code its path."
  - "cl_quick, an independent free Mac app, takes a picture on ⌘V or a drop: up to 5 attachments per message, scaled down in memory to 1568 pixels, with no file made."
faq:
  - q: "Why doesn't Cmd+V paste a screenshot into Claude Code on a Mac?"
    a: "Because Claude Code's image paste key is Ctrl+V. Anthropic's interactive-mode page lists Ctrl+V to paste an image from the clipboard, and names Cmd+V only for iTerm2, with no other terminal. When the paste works, an [Image #1] chip appears at the cursor, so that's the sign to look for."
  - q: "What is the [Image #1] chip in Claude Code?"
    a: "It's the placeholder Claude Code puts at the cursor when you paste an image. Anthropic's page says it lets you refer to the picture by its position in your prompt, so you can write about [Image #1] and [Image #2]. When Claude mentions one, Cmd+Click on a Mac opens it in your default viewer."
  - q: "Which image formats can I paste into Claude?"
    a: "JPEG, PNG, GIF and WebP, by both Anthropic's Help Center upload page and its Vision docs. The Vision docs add that animations aren't supported and only the first frame of an animated image is used. Neither page lists HEIC or HEIF, so converting such a picture first is the safer route."
  - q: "Can I give Claude Code an image without pasting it?"
    a: "Yes. Anthropic's Claude Code docs list three ways to add an image: drag and drop it into the Claude Code window, paste it from the clipboard, or give Claude its path, for example \"Analyze this image: /path/to/your/image.png\". The path and the drag are the fallbacks when a paste does nothing."
  - q: "Why did my paste show up as [Pasted text #1] in Claude Code?"
    a: "Because the clipboard held text, not a picture. Anthropic's terminal page says Claude Code folds pasted text of more than 800 characters or three lines into a placeholder such as [Pasted text #1 +120 lines], and still sends all of it. Copy the picture itself, or take the screenshot again with ⌃⇧⌘4."
sources:
  - title: "Claude Help Center: Upload files to Claude"
    url: "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
    checked: 2026-11-30
    supports: "Dated July 23, 2026. Image formats JPEG, PNG, GIF and WebP; the + button in the lower left corner of the chat box, Add files or photos, and drag and drop into the chat window; 'You can also copy images and paste them from your clipboard into Claude'; chat uploads: 500MB per file, up to 20 files per chat, images up to 8000x8000 pixels; tip: use images that are 1000x1000 pixels or larger and avoid small or low-resolution ones where possible. The page names no key for paste."
    quote: "You can also copy images and paste them from your clipboard into Claude."
  - title: "Claude Docs: Images and vision"
    url: "https://platform.claude.com/docs/en/build-with-claude/vision"
    checked: 2026-11-30
    supports: "On claude.ai, upload an image like a file or drag and drop it into the chat window; maximum 20 images per message on claude.ai (100 or 600 per API request); maximum dimensions 8000x8000 px per image; maximum size per image 10 MB on claude.ai (10 MB base64-encoded on the Claude API, 5 MB on Amazon Bedrock); supported formats JPEG, PNG, GIF and WebP; animations are unsupported and only the first frame is used."
    quote: "20 for each message on claude.ai"
  - title: "Claude Code docs: Interactive mode"
    url: "https://code.claude.com/docs/en/interactive-mode"
    checked: 2026-11-30
    supports: "Ctrl+V or Cmd+V (iTerm2) or Alt+V (Windows and WSL) pastes an image from the clipboard and inserts an [Image #N] chip at the cursor so you can reference it positionally in your prompt; on WSL both Ctrl+V and Alt+V are bound. No other terminal is named for image paste."
    quote: "Inserts an [Image #N] chip at the cursor so you can reference it positionally in your prompt."
  - title: "Claude Code docs: Common workflows (Work with images)"
    url: "https://code.claude.com/docs/en/common-workflows"
    checked: 2026-11-30
    supports: "Three ways to add an image: drag and drop into the Claude Code window; copy an image and paste it into the CLI with Ctrl+V (Alt+V on Windows and WSL); give an image path such as 'Analyze this image: /path/to/your/image.png'. You can work with multiple images in a conversation; no number is given. Cmd+Click (Mac) or Ctrl+Click (Windows/Linux) a reference such as [Image #1] to open the image in the default viewer."
    quote: "Copy an image and paste it into the CLI with Ctrl+V, or with Alt+V on Windows and WSL"
  - title: "Claude Code docs: Configure your terminal (Paste large content)"
    url: "https://code.claude.com/docs/en/terminal-config"
    checked: 2026-11-30
    supports: "Pasted text of more than 800 characters or more than three lines collapses to a placeholder such as [Pasted text #1 +120 lines], and the full content is still sent on submit."
    quote: "Claude Code collapses the input to a placeholder such as [Pasted text #1 +120 lines]"
  - title: "Apple Support: Mac keyboard shortcuts"
    url: "https://support.apple.com/en-us/102650"
    checked: 2026-11-30
    supports: "Command-C copies the selected item to the Clipboard (also for files in the Finder); Command-V pastes the contents of the Clipboard into the current document or app (also for files in the Finder)."
    quote: "Paste the contents of the Clipboard into the current document or app."
  - title: "Apple Support: Take a screenshot on Mac"
    url: "https://support.apple.com/en-us/102646"
    checked: 2026-11-30
    supports: "Adding Control to the screenshot keys saves the screenshot to the Clipboard instead of the desktop (the page's example: Control-Shift-Command-3); on supported Macs with macOS Tahoe 26 or later the Screenshot app's Options set the capture format: HDR, which uses HEIF, or SDR, which uses PNG. Published September 14, 2026."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Images: ⌘V with a screenshot or picture on the clipboard (⌃⇧⌘4 copies one) or image files copied in Finder attaches it; so does dropping image files or a picture from a page on the bar or the chat window; each shows as a large card over the field with a ✕ on its corner while the pointer is over it, Delete in an empty field removes the last one; up to 5 per message and a sixth is left out with a line saying so; text on the clipboard always pastes as text; an image alone is a message; scaled down in memory to 1568 px on its long side, sent in the same connection as the text so it stays incognito: no file is made, the chat shows only a thumbnail until it ends; a dropped file is read, never copied; a picture file over 256 MB is refused unread. Files: PDFs and text files show as cards next to the pictures, each with the same ✕ on hover, and count toward the 5 attachments. Intro and privacy: your own Claude Code on the profile's account in use, counted against its limits; quick chats incognito, nothing saved on this Mac, messages still go to Anthropic under the profile's account. Install: Apple silicon, macOS 13 or later, Claude Code signed in."
    quote: "⌘V with a screenshot or picture on the clipboard (⌃⇧⌘4 copies one)"
  - title: "cl_quick changelog"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/CHANGELOG.md"
    checked: 2026-12-01
    supports: "26.11.2: attachments over the field are large 112 pt cards with a round ✕ on the corner that shows while the pointer is over the card, and a sent message's attachments stay small; clicking a picture, over the field or above a sent message, opens it big over the chat panel, fitted; zoom 25 to 400 % (also ⌘− ⌘+, a pinch; a zoomed picture pans by dragging or scrolling) and Fit (⌘0); for a picture not sent yet a pencil with pen, highlighter, box and arrow, colour and thickness, undo (⌘Z) and Clear; the marks are drawn into the picture when it closes and it takes its place among the attachments; a sent picture is for looking only; nothing of it is written to disk."
related:
  - /blog/claude-screenshot-shortcut-mac/
  - /blog/claude-file-upload-limits/
  - /use-cases/claude-summarize-pdf/
  - /faq/
---

To paste an image into Claude on a Mac, copy the picture, click in the chat box and paste. In the Claude app that's Cmd+V, the Mac's own Paste. In Claude Code in a terminal it's Ctrl+V instead, or Cmd+V in iTerm2, and Claude Code shows an `[Image #1]` chip where the picture went. Below are the keys, the numbers Anthropic gives for image sizes and counts, what to check when a paste does nothing, and what cl_quick, a free Mac app, does with one. cl_quick is independent and not affiliated with Anthropic.

Everything said here about Claude comes from Anthropic's own pages, and the Mac keys from Apple's, all read on 30 November 2026.

## How do I paste an image into Claude on a Mac?

| Where you are | Paste | Other ways in |
|---|---|---|
| The Claude app or claude.ai | Cmd+V in the chat box, after copying the image | The + button, then Add files or photos; drag it into the chat window |
| Claude Code in a terminal | Ctrl+V (Cmd+V in iTerm2) | Drag it into the window; give Claude its path |
| cl_quick | ⌘V with a picture on the clipboard | Drop an image file on the bar or the chat window; copy image files in Finder and press ⌘V |

Anthropic's upload page says: "You can also copy images and paste them from your clipboard into Claude." It names no key. Apple's list of Mac shortcuts says Command-V pastes the contents of the clipboard into the current app, and that's the key.

## In the Claude app: copy, click, Cmd+V

1. Copy the picture: select it and press Cmd+C. For a screenshot, ⌃⇧⌘4 lets you drag out an area and copies it, by Apple's page. The keys are all on the [Claude screenshot shortcut on a Mac](/blog/claude-screenshot-shortcut-mac/) page.
2. Click in the chat box.
3. Press Cmd+V.

The upload page has two other ways in: the + button in the lower left corner of the chat box, then Add files or photos, or dragging files into the chat window. Anthropic's Vision docs say the same for claude.ai: upload an image like a file, or drag and drop it into the chat window.

One tip from the upload page: use images of 1000x1000 pixels or larger, and avoid small or low-resolution ones where you can.

## In Claude Code: Ctrl+V, and the [Image #N] chip

Anthropic's interactive-mode page lists "Ctrl+V or Cmd+V (iTerm2) or Alt+V (Windows and WSL)" for "Paste image from clipboard". On a Mac that means Ctrl+V, with the Control key, even though Cmd+V is the Mac's usual Paste. Cmd+V is named only for iTerm2, and the page names no other terminal for it. Alt+V is for Windows and WSL.

When the paste works, Claude Code inserts an `[Image #N]` chip at the cursor, so you can point at the picture by its position in your prompt. Paste two, and you can ask:

```
What changed between [Image #1] and [Image #2]?
```

When Claude refers to an image later, Anthropic's common-workflows page says to Cmd+Click the reference, such as `[Image #1]`, to open the picture in your default viewer.

The same page lists two other ways to add an image: drag and drop it into the Claude Code window, or give Claude its path, as in "Analyze this image: /path/to/your/image.png". Those are your fallbacks when a paste fails.

## Image sizes and counts, from Anthropic's pages

These are Anthropic's numbers, each with the page it comes from. They aren't cl_quick's.

| | Help Center, "Upload files to Claude" (23 July 2026) | Vision docs (claude.ai rows) |
|---|---|---|
| Formats | JPEG, PNG, GIF, WebP | JPEG, PNG, GIF, WebP; an animation uses only its first frame |
| Dimensions | Up to 8000x8000 pixels | Up to 8000x8000 pixels |
| Size | 500 MB per file in a chat | 10 MB per image on claude.ai |
| Count | Up to 20 files per chat | 20 images per message on claude.ai |

The two pages give different size figures for a picture, and neither mentions the other's. The full comparison, PDFs and projects included, is on the [Claude file upload limits](/blog/claude-file-upload-limits/) page.

For Claude Code, the common-workflows page says you can work with multiple images in a conversation, and gives no number.

## Claude paste image not working? Six checks

The Anthropic pages cited here have no troubleshooting section for a paste that does nothing, as of 30 November 2026. What they do say adds up to six checks, roughly in the order worth trying.

1. **Is it the right key for where you are?** In a terminal, Claude Code wants Ctrl+V. If Cmd+V pasted nothing, try Control.
2. **Is a picture on the clipboard, or text?** Claude Code folds pasted text of more than 800 characters or three lines into a placeholder such as `[Pasted text #1 +120 lines]`. If that's what you got, the clipboard held text. Copy the picture itself, or take the screenshot again with ⌃⇧⌘4.
3. **Did you copy a file rather than the picture?** Apple's page says Command-C also works on files in the Finder. Anthropic's pages don't say what Claude or Claude Code does with a file copied that way, so for a file, drag it into the window or give Claude Code its path.
4. **Is the format on the list?** JPEG, PNG, GIF or WebP. Apple's page says that on supported Macs with macOS Tahoe 26 or later the Screenshot app can capture in HDR, which uses HEIF, and HEIF isn't on Anthropic's list. Anthropic's pages don't say what happens to one; setting the capture format to SDR (PNG) and taking the screenshot again is worth a try.
5. **Is it within the limits?** Up to 8000x8000 pixels, and on claude.ai 10 MB per image and 20 per message, by the Vision docs.
6. **Does the clipboard work at all?** Paste into another app that takes pictures. If it pastes there, the clipboard is fine, and the problem is the key or the app.

If none of that helps, drag the file into the window, use the + button in the Claude app, or give Claude Code the path. Anthropic's pages don't say how image paste behaves over SSH or in terminals other than iTerm2, so there's no sourced check here for those.

## In cl_quick: ⌘V or drop

cl_quick opens a floating chat over any Mac app on a shortcut, and your own Claude Code answers on the profile's account in use. Every chat counts against that account's Claude plan limits. The [Claude Code floating window](/use-cases/claude-code-floating-window/) page covers the chat itself. By its README at v26.11.2, pictures work like this:

- ⌘V with a screenshot or a picture on the clipboard attaches it (⌃⇧⌘4 copies one). Image files copied in Finder attach the same way, and text on the clipboard still pastes as text.
- Dropping image files, or a picture from a web page, on the bar or the chat window attaches them too.
- Each picture is a large card over the field, with a ✕ on its corner while the pointer is over it. Delete in an empty field removes the last one.
- A message takes up to 5 attachments, and a sixth is left out with a line saying so. PDFs and text files count toward the same 5.
- A picture alone is a message, so you can send it with no text.

![cl_quick chat bar with a picture between two file cards](/img/qc-files-bar.webp "cl_quick's chat bar, drawn from sample data: a picture card between Sample invoice 42.pdf (12 pages) and sample.csv (12 B), and the question \"Compare the picture with the invoice.\"")

A picture is scaled down in memory to 1568 pixels on its long side and sent with the text. No file is made for it, and a file you drop is read, never copied. A picture file over 256 MB is refused unread.

The changelog for 26.11.2 adds a way to check a picture before you send it: click its card. It opens big over the chat panel, fitted, with zoom from 25 to 400 % and a Fit button. A picture not sent yet also has a pencil, with a pen, a highlighter, a box, an arrow, undo and Clear. When the picture closes, the marks are drawn into it, and it goes back among the attachments. Nothing of the picture or its marks is written to disk. Once a message is sent, its pictures show as small thumbnails, and a click opens one for looking only.

Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account, pictures included, as with any Claude Code use. For a PDF rather than a picture, the [Claude summarize PDF](/use-cases/claude-summarize-pdf/) page has the steps. cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in.

## The paste key, app by app

- The Claude app or claude.ai: Cmd+V in the chat box.
- Claude Code in a terminal: Ctrl+V, or Cmd+V in iTerm2, then look for the `[Image #1]` chip.
- Claude Code, when the paste fails: drag the file in, or type its path.
- cl_quick: ⌘V, or drop the file on the bar.

[The install page](/install/) has cl_quick's steps, and the [FAQ](/faq/) has short answers on pictures, files and what cl_quick sends.
