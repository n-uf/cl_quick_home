---
title: "Can Claude read Word documents? Yes, as text only"
description: "Can Claude read Word documents? Yes: the Claude app takes .docx and extracts its text. What Anthropic's pages leave out, and how to ask on a Mac."
h1: "Can Claude read Word documents? What it reads, and what Anthropic doesn't say"
mainKeyword: "can claude read word documents"
kind: how-to
draft: false
published: 2026-12-03
updated: 2026-12-03
author: n-uf
takeaways:
  - "Anthropic's help page lists DOCX among the documents the Claude app accepts. From non-PDF documents Claude extracts text only, so pictures embedded in a Word file aren't read."
  - "The same page doesn't mention comments, tracked changes or formatting, so don't count on Claude seeing them."
  - "Claude Code's tools reference doesn't name .docx. Its Read tool refuses extensions it treats as binary, such as .xlsx, and the error then suggests a skill or a script that reads the format."
  - "A PDF falls under Anthropic's PDF rules: text and visuals up to 100 pages, text only from 101 to 1,000. The pages say nothing about PDFs exported from Word in particular."
  - "cl_quick, an independent Mac app, refuses Word files with \"cl_quick can't read .docx files yet.\" A PDF (up to 15 MB and 100 pages) or pasted text works instead."
faq:
  - q: "Does Claude read comments and tracked changes in a Word file?"
    a: "Anthropic's pages don't say. The help page on uploading files lists DOCX and says Claude extracts text only from non-PDF documents, but it never mentions comments, tracked changes or formatting. So don't count on Claude seeing them. If they matter, paste the comments into your message, each with the passage it belongs to."
  - q: "Can Claude read pictures inside a Word document?"
    a: "No. Anthropic's help page says that from non-PDF documents Claude extracts text only, and that if they contain embedded images, Claude won't be able to read or interpret them. A chart pasted into a Word file goes unread. Attach the chart as a separate image instead, or describe it in your message."
  - q: "Does Claude read a Word file or a PDF better?"
    a: "Anthropic's pages don't rank them. They describe different depths: from a .docx Claude takes text only, while in a PDF of 100 pages or fewer it analyzes text and visual elements such as charts. The pages say nothing about PDFs exported from Word, so open the export and check that its pictures came through."
  - q: "Can Claude Code read a .docx file?"
    a: "Claude Code's docs don't say. Its tools reference names .xlsx, .parquet, .heic and .zip as extensions the Read tool treats as binary and refuses, and doesn't mention .docx. After a refusal Claude keeps working: the error suggests a skill for that file type if one is available, or else a shell command or script."
  - q: "Why does cl_quick refuse a Word file?"
    a: "Because it reads only PDFs, text and code files, and pictures. Its README lists Word, Excel, zip and other binaries as files it can't read; a Word file gets a muted line over the field: \"cl_quick can't read .docx files yet.\" That wording isn't a promise of Word support. Save the document as PDF, or paste its text."
sources:
  - title: "Claude Help Center: Upload files to Claude"
    url: "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
    checked: 2026-11-30
    supports: "Dated July 23, 2026 (re-read 2026-11-30, unchanged). Documents Claude can work with: PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON, XLSX (XLSX needs code execution and file creation enabled); images JPEG, PNG, GIF, WebP. Upload from the + button, by drag and drop or paste. Chat uploads: 500MB per file, up to 20 files per chat, PDFs limited to 1000 pages; project files 30MB per file, text extraction only except multimodal PDFs. PDFs of 100 pages or fewer: text and visual elements; 101 to 1000 pages: text only; over 1000: \"Uploaded file is too large\". Tips: use the PDF viewer's page numbers; for non-PDF documents Claude extracts text only, and embedded images can't be read or interpreted. The page doesn't mention comments, tracked changes, tables, headers, footnotes or formatting (whole page read)."
    quote: "Claude extracts text only from these files."
  - title: "Claude Code docs: Tools reference (Read tool behavior)"
    url: "https://code.claude.com/docs/en/tools-reference"
    checked: 2026-11-30
    supports: "Read handles plain text, images (PNG, JPEG, GIF, WebP), PDFs (short ones whole; longer than 10 pages in ranges of up to 20 pages, rendered with pdftoppm) and Jupyter notebooks. It refuses a file whose extension it treats as binary, such as .xlsx, .parquet, .heic or .zip; Claude keeps working, and the error suggests a skill for that file type if one is available, or else a shell command or script that reads the format. An @-mentioned file that Read refuses gives Claude the path, not the contents. The page does not name .docx anywhere (whole page searched, 2026-11-30)."
    quote: "Read refuses a file whose extension it treats as binary"
  - title: "Microsoft Support: Save or convert to PDF on your Mac"
    url: "https://support.microsoft.com/en-us/office/save-or-convert-to-pdf-on-your-mac-aa183751-1f09-4b8b-88a4-099a0c7528da"
    checked: 2026-11-30
    supports: "Applies to Word for Microsoft 365 for Mac, Word 2024 for Mac and Word 2021 for Mac. The PDF retains your formatting. File > Save As, type a name, set File Format to PDF, select Export. Give the PDF a different name than the original document; with the same name the document is converted and can't be changed back without specialized software or a third-party add-in. Also File > Share > Send PDF. The page says nothing about comments, tracked changes or pictures in the PDF."
  - title: "Apple Support: Save a document as a PDF on Mac"
    url: "https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac"
    checked: 2026-11-30
    supports: "Open the document, choose File > Print, click the PDF button or open the PDF pop-up menu and choose Save as PDF, then enter a name and choose a location. Security Options can require passwords for opening, copying and printing."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "The chat > Files: drop files from Finder on the bar or the chat window, or copy them in Finder and press ⌘V; a PDF up to 15 MB and 100 pages, text and code files up to 400 KB in UTF-8; 5 attachments a message with pictures; a file it can't read (Word, Excel, zip, binaries, text that isn't UTF-8, a password-protected PDF) is refused with a muted line over the field (\"cl_quick can't read .docx files yet.\"); Claude gets no access to files or folders. Images: text on the clipboard always pastes as text. A chat that outgrows the model (\"Prompt is too long\") ends with a line saying so, and Retry asks again in a new one. Ask about the selected text in any app: right-click > Services > Ask cl_quick, the selection in the field as a quote, not sent; over 20,000 characters is cut, with a line saying so. What it keeps, and what it sends: attached files go to Claude Code inside the message, kept in memory only, nothing copied to a temporary file, a cache or the app's folder, under the same account. Install: Apple silicon, macOS 13 or later, Claude Code signed in."
    quote: "cl_quick can't read .docx files yet."
related:
  - /
  - /faq/
  - /install/
  - /use-cases/claude-code-floating-window/
---

Can Claude read Word documents? Yes, as text. Anthropic's help page for the Claude app lists DOCX among the document types it accepts, and says that from non-PDF files like it Claude extracts text only. Pictures inside the file aren't read. The page says nothing about comments or tracked changes, so this article doesn't claim Claude sees them. Below is what Anthropic's pages say, what they leave out, and how to ask about a Word file on a Mac, including in cl_quick, which is independent and not affiliated with Anthropic or Microsoft, and which refuses Word files itself.

## What Claude takes from a Word file

The help page is "Upload files to Claude", dated 23 July 2026 and read again for this article on 30 November 2026. Its list of documents Claude can work with: PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON and XLSX.

What it says about reading a .docx is short:

| The page says | What that means for a Word file |
|---|---|
| "Claude extracts text only from these files" (non-PDF documents) | You get the words, not the layout |
| Embedded images: Claude "won't be able to read or interpret them" | A chart or photo pasted into the document is invisible to Claude |
| Chat uploads: 500MB per file, up to 20 files per chat | The same caps as other documents |
| Project files: 30MB per file, text extraction only | Text only inside a project too |

{{live:/blog/claude-file-upload-limits/}}Every cap on that page, file type by file type, is in our piece on the [Claude file upload limit](/blog/claude-file-upload-limits/).{{/live}}

The page has nothing on tables, headers and footers, footnotes, text boxes, comments or formatting. It doesn't say they are read, and it doesn't say they aren't.

## Can Claude read Word documents with comments and tracked changes?

Anthropic doesn't say. The upload page never uses the words "comments" or "tracked changes", and neither do the other pages this article draws on. Claude may see them or may not; the documentation won't tell you which.

That matters for review work. Hand Claude a contract draft full of margin comments, ask it to sum up the feedback, and you could get a summary of the body text with the comments missing. Nothing in the reply would flag it. If the comments count, a few habits help:

- Copy the comments into your message yourself, each with the passage it's attached to.
- If you want Claude to read the clean text, accept or reject the tracked changes in Word first.
- Ask Claude to quote back a paragraph that you know has a comment, and compare.

If a comment you know is there doesn't come back, you've learned something about that file.

## Can Claude Code read a Word file?

Its docs don't say. The tools reference describes the Read tool as handling plain text, images, PDFs and Jupyter notebooks. It also refuses a file whose extension it treats as binary, with .xlsx, .parquet, .heic and .zip as the examples. .docx isn't on that list or anywhere else on the page, so the page doesn't settle whether a Word file counts.

What the docs do describe is the refusal itself. Claude keeps working: the error suggests a skill for that file type if one is available, or else a shell command or script that reads the format. And if you @-mention a file that Read refuses, Claude gets its path but not its contents.

So for a Word file, what happens next in Claude Code depends on your installed skills and on what Claude decides to run. That's a different question from whether Claude can read Word documents in the Claude app. In a terminal, a PDF or pasted text is the predictable route.

## Word file or PDF, which reads better?

Anthropic's pages don't compare them for accuracy, so there's no ranking to quote. They do describe two depths of reading.

| | Word file (.docx) | PDF |
|---|---|---|
| What Claude reads | Text only | Text and visual elements, up to 100 pages |
| From 101 to 1,000 pages | Not stated | Text only |
| Pictures and charts | Not read | Analyzed, up to 100 pages |
| Over 1,000 pages | Not stated | Refused: "Uploaded file is too large" |

For a document that's mostly prose, the PDF's extra depth buys little. For one with charts, diagrams or screenshots, a PDF is at least the format where Anthropic says visuals are analyzed. Whether the pictures from your Word file arrive that way is another matter. Microsoft's page says a PDF keeps your formatting, but neither it nor Anthropic's page says how Claude reads a PDF exported from Word. Treat it as worth a try, open the export to check the pictures are there, and ask Claude what it sees in one of them.

One tip from Anthropic's page applies to any PDF: when you point Claude at a page, use the number your PDF viewer shows, not the one printed on the page.

{{live:/use-cases/claude-summarize-pdf/}}The whole routine, from dropping a PDF in to checking the answer, is in [summarizing a PDF with Claude](/use-cases/claude-summarize-pdf/).{{/live}}

## How to ask about a Word file on a Mac

There are two ways, and both start in Word.

**Save it as PDF.** Microsoft's steps for Word on a Mac: File ▸ Save As, type a name, set File Format to PDF, then Export. Give the PDF a different name from the original. If you don't, Microsoft says your document is converted and can't be changed back without specialized software or a third-party add-in.

macOS has its own route too. Apple's page: File ▸ Print, click the PDF button or open its pop-up menu and choose Save as PDF, then enter a name and a location. Leave Security Options alone. A password-protected PDF is one of the files cl_quick refuses.

**Copy the text.** Select all in Word, copy, and paste it into your message. This is also how you get comments in front of Claude: paste them in with the passages they belong to. Text on the clipboard always pastes into cl_quick as text. A very long document can outgrow the model, though. The chat then ends with a line saying so ("Prompt is too long"), and Retry asks the question again in a new chat.

For a short letter or a page of notes, paste. For a long report, or anything with pictures and tables, export a PDF. And when you'd rather keep the file as it is, the Claude app takes the .docx directly.

{{live:/blog/can-claude-read-excel-files/}}Workbooks have their own page: [whether Claude can read Excel files](/blog/can-claude-read-excel-files/).{{/live}} {{live:/blog/can-claude-read-powerpoint/}}For slides, see [can Claude read PowerPoint](/blog/can-claude-read-powerpoint/).{{/live}}

## Why cl_quick says it can't read .docx files

cl_quick is a free macOS menu bar app. A shortcut opens a chat bar over any app, and your own Claude Code answers, so chats count against that account's Claude plan limits. You give it files by dropping them from Finder on the bar or the chat window, or by copying them in Finder and pressing ⌘V.

It reads a narrow set: a PDF up to 15 MB and 100 pages, and text or code files up to 400 KB in UTF-8, with at most 5 attachments a message, pictures included. Its README lists what it refuses: Word, Excel, zip, binaries, text that isn't UTF-8 and password-protected PDFs. Drop a .docx and a muted line appears over the field: "cl_quick can't read .docx files yet."

That wording is the app's, and it isn't a promise of Word support. To ask cl_quick about a Word file, use one of the two ways above: drop the PDF, or paste the text.

Claude Code in cl_quick has no access to your files or folders, so it sees only what you attach. Attached files go to Claude Code inside the message and are kept in memory only: nothing is copied to a temporary file, a cache or the app's folder. Like any message, they still go to Anthropic under the profile's account.

For a few paragraphs there can be a shorter way: select the text, then right-click ▸ Services ▸ **Ask cl_quick**. The bar opens with your selection in the field as a quote, not sent, and you type your question under it. A selection over 20,000 characters is cut, with a line saying so. The README says this works in any app, but whether a given app lists the item, Word included, is up to that app. If you don't see it, copy the text and paste it into the bar.

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. [The install page](/install/) has the steps, the [Claude Code floating window](/use-cases/claude-code-floating-window/) page shows the chat itself, and the [FAQ](/faq/) covers what the app keeps and sends. For a quick question about a PDF or a pasted paragraph, the [Claude quick chat](/) opens over whatever you're working in.

## What isn't known

Anthropic's pages say plainly that the Claude app accepts .docx and reads its text. They're silent on comments, tracked changes, tables and formatting, and the Claude Code docs don't name the format at all. Pages change, so check the sources before you rely on this for work that matters, and test with a copy of your file, not the original.
