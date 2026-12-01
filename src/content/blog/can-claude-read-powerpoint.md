---
title: "Can Claude read PowerPoint files? What works and how"
description: "Can Claude read PowerPoint files? Anthropic's upload page lists no .pptx. How to get a deck in as a PDF, where speaker notes fit, and what isn't stated."
h1: "Can Claude read PowerPoint files? What's documented, and the PDF route"
mainKeyword: "can claude read powerpoint"
kind: how-to
draft: true
published: 2027-01-11
updated: 2027-01-11
author: n-uf
takeaways:
  - "Anthropic's upload page lists PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON and XLSX. It doesn't list .pptx or mention PowerPoint, so uploading a .pptx to a chat isn't documented."
  - "Two routes are documented: a PDF of the deck, which Claude reads with its visuals up to 100 pages, and Claude for PowerPoint, an add-in for a deck open in PowerPoint on a paid plan."
  - "Whether Claude sees speaker notes or comments is not stated, on the upload page or on the add-in's page."
  - "Microsoft says PowerPoint for Mac's PDF export can't save notes. Its print page has a Notes layout that shows each slide with its speaker notes below."
  - "cl_quick, an independent Mac app, takes a PDF up to 15 MB and 100 pages, so export the deck first."
faq:
  - q: "Does Claude read the speaker notes in a PowerPoint file?"
    a: "Anthropic's pages don't say. The upload page lists no .pptx, and the page for the Claude for PowerPoint add-in doesn't mention notes. To be sure Claude sees them, copy the notes into your message, or try printing the Notes layout to a PDF and check that its first page shows a slide with its notes."
  - q: "Why is there no speaker notes option when I save a PDF in PowerPoint for Mac?"
    a: "Because PowerPoint for Mac doesn't offer one. Microsoft's page says that in PowerPoint for macOS, features such as saving notes, saving slides as handouts and including hidden slides in the PDF aren't available. Its print page offers a Notes layout instead. Whether that print saves cleanly as a PDF isn't documented, so check the result."
  - q: "Does Claude see hidden slides in a deck?"
    a: "Anthropic's pages don't mention hidden slides. In a PDF, Claude can only see what the export put in. Microsoft's page lists hidden slides among the PDF options in PowerPoint for Windows, and says including them isn't available in PowerPoint for Mac. Count the pages of your PDF against the slides you expect."
  - q: "Can Claude build or edit a PowerPoint deck?"
    a: "Yes, though that is making a file, not reading one. Anthropic's page on creating files says Claude can create .pptx presentations when code execution and file creation is on. The Claude for PowerPoint add-in, for Pro, Max, Team and Enterprise plans, builds and edits slides in a deck open in PowerPoint."
sources:
  - title: "Claude Help Center: Upload files to Claude"
    url: "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
    checked: 2026-11-30
    supports: "Dated July 23, 2026 (re-read 2026-11-30, unchanged). Documents Claude can work with: PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON, XLSX (XLSX needs code execution and file creation enabled). The page lists no .pptx and never names PowerPoint, slides or presentations (whole page searched). PDFs of 100 pages or fewer: Claude analyzes text and visual elements such as images, charts and graphics; 101 to 1000 pages: text only. Tips: for non-PDF documents Claude extracts text only and can't read embedded images; divide larger files into smaller sections. No mention of speaker notes, comments or hidden slides."
    quote: "Claude extracts text only from these files."
  - title: "Claude Help Center: Create and edit files with Claude"
    url: "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
    checked: 2026-11-30
    supports: "With code execution and file creation on, Claude can create Excel spreadsheets (.xlsx), PowerPoint presentations (.pptx), Word documents (.docx) and PDF files; example prompts include 'Convert this document into a PowerPoint presentation'. The page describes creating files and doesn't say that Claude reads an uploaded .pptx. Marked 'Updated this week' when read."
  - title: "Claude docs: Use Claude for PowerPoint"
    url: "https://claude.com/docs/office-agents/powerpoint"
    checked: 2026-11-30
    supports: "A PowerPoint add-in for Pro, Max, Team and Enterprise plans, generally available; build slides from your templates, make pinpoint edits to specific slides, generate full decks, convert bullets into diagrams and native PowerPoint charts; Claude reads the slide master, layouts, fonts and color scheme; runs on PowerPoint on the web, on Windows with a Microsoft 365 subscription (build 16.0.13127.20296 or later) and on Mac 16.46 or later; not on PowerPoint 2016 or 2019 perpetual or volume licence, iPad or Android; installed from the Claude for Microsoft 365 listing on Microsoft AppSource and signed in with a Claude account; the add-in sends your conversations to Anthropic, including the content Claude reads from your presentation and any files you attach; only use it with trusted files; use is subject to your Claude account's usage limits. The page doesn't mention speaker notes or comments (raw HTML searched: no 'notes', no 'comment')."
    quote: "Only use Claude for PowerPoint with trusted files."
  - title: "Claude docs: Claude for M365 overview"
    url: "https://claude.com/docs/office-agents/overview"
    checked: 2026-11-30
    supports: "Claude for PowerPoint is described as 'read, edit, and generate slides using your existing templates'."
    quote: "read, edit, and generate slides using your existing templates"
  - title: "Claude Docs: Files API"
    url: "https://platform.claude.com/docs/en/build-with-claude/files"
    checked: 2026-11-30
    supports: "For file types the document block doesn't support, for example .docx and .xlsx, convert the files to plain text and include the content directly in the message. The page doesn't name .pptx."
  - title: "Claude Code docs: Tools reference (Read tool behavior)"
    url: "https://code.claude.com/docs/en/tools-reference"
    checked: 2026-11-30
    supports: "Read refuses a file whose extension it treats as binary, such as .xlsx, .parquet, .heic or .zip; Claude keeps working, and the error suggests a skill for that file type if one is available, or else a shell command or script that reads the format. Short PDFs are read whole; longer than 10 pages in ranges of up to 20 pages. The page doesn't name .pptx or PowerPoint (whole page searched)."
    quote: "Read refuses a file whose extension it treats as binary"
  - title: "Microsoft Support: Save PowerPoint presentations as PDF files"
    url: "https://support.microsoft.com/en-us/powerpoint/training/save-powerpoint-presentations-as-pdf-files"
    checked: 2026-11-30
    supports: "Windows: File > Export > Create PDF/XPS Document > Create PDF/XPS; Options let you save the current slide or a range (From and To); under Publish what you can choose comments, handouts or Outline view; you can include hidden slides, comments, ink and document structure tags. macOS: File > Save As, or File > Export, with PDF in the File Format menu; 'Features such as saving notes, saving slides as handouts, including hidden slides in the PDF, or setting the PDF to a smaller file size aren't available'; PowerPoint for macOS doesn't preserve hyperlinks in PDFs. Web: download as PDF (File > Export)."
    quote: "Features such as saving notes, saving slides as handouts, including hidden slides in the PDF"
  - title: "Microsoft Support: Print your PowerPoint slides, handouts, or notes"
    url: "https://support.microsoft.com/en-us/powerpoint/training/print-your-powerpoint-slides-handouts-or-notes"
    checked: 2026-11-30
    supports: "Print Layout: just the slides, just the speaker notes, an outline, or handouts; the Outline prints only the text in the slides, without images; the Notes of a presentation show the slide and the related speaker notes below it. On macOS: File > Print, then under PowerPoint select Slides, Notes or Outline from the Layout drop-down, then Print. The page doesn't mention saving to PDF on a Mac."
    quote: "The Notes of a presentation show the slide and the related speaker notes below it."
  - title: "Microsoft Support: Manually create a table of contents in PowerPoint"
    url: "https://support.microsoft.com/en-us/powerpoint/manually-create-a-table-of-contents-in-powerpoint"
    checked: 2026-11-30
    supports: "Copy slide titles from Outline view, Windows and macOS: View tab > Outline View; right-click (Ctrl+click on a Mac) in the thumbnails pane, Collapse > Collapse All; select the titles and copy. Only titles are covered."
  - title: "Apple Support: Save a document as a PDF on Mac"
    url: "https://support.apple.com/guide/mac-help/save-a-document-as-a-pdf-on-mac-mchlp1531/mac"
    checked: 2026-11-30
    supports: "Open the document, choose File > Print, click the PDF button or open the PDF pop-up menu and choose Save as PDF. The page is general and doesn't name PowerPoint."
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Intro (your own Claude Code on the profile's account in use, counts against its limits; the exact incognito sentence); The chat > Files: drop files from Finder on the bar or the chat window, or copy them in Finder and press ⌘V; a PDF up to 15 MB and 100 pages shows as a card with the name and page count; a file over a limit says by how much (\"too long: 140 pages, up to 100\"); Claude gets no access to your files or folders; Images: text on the clipboard always pastes as text; What it keeps, and what it sends: attached files go to Claude Code inside the message, kept in memory only, under the same account; Settings > General > App > Shortcut (⌃⇧Space by default on a new install); Install (Apple silicon, macOS 13 or later, Claude Code signed in); the closing line (independent, not affiliated with, endorsed by or sponsored by Anthropic). Re-checked at the v26.11.2 tag on 2026-12-01 against sources/README-v26.11.2.md: the Files section differs from v26.11.1 only in cards replacing chips over the field."
    quote: "kept in memory only"
related:
  - /blog/can-claude-read-excel-files/
  - /blog/can-claude-read-word-documents/
  - /use-cases/claude-summarize-pdf/
  - /
---

Can Claude read PowerPoint files you upload to a chat? Anthropic's pages don't say it can. The Help Center's upload page lists PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON and XLSX, with no .pptx, and it never mentions PowerPoint. Two routes are documented instead. Save the deck as a PDF, which Claude reads with its charts and pictures up to 100 pages, or use Claude for PowerPoint, an add-in for a deck you have open. Speaker notes and comments aren't covered on either page, so this article treats them as unknown. cl_quick, which comes up near the end, is independent and not affiliated with Anthropic or Microsoft.

## What Anthropic's pages say about .pptx

All were read on 30 November 2026.

| Page | What it says |
|---|---|
| Help Center, "Upload files to Claude" (dated 23 July 2026) | No .pptx in the document list. Non-PDF documents give text only, and embedded images aren't read. A PDF of 100 pages or fewer gets text and visual elements; 101 to 1,000 pages get text only. |
| Help Center, "Create and edit files with Claude" | Claude can create .pptx files when code execution and file creation is on. That's making a deck. The page doesn't say an uploaded one is read. |
| Docs, "Use Claude for PowerPoint", and the add-ins overview | An add-in that works inside PowerPoint, for Pro, Max, Team and Enterprise plans. The overview describes it as able to "read, edit, and generate slides using your existing templates". |
| Files API docs and the Claude Code tools reference | Neither names .pptx. The API page names .docx and .xlsx as files to convert to text first, and Claude Code's Read tool refuses .xlsx. |

So the answer has two halves. Documented: a PDF of the deck, and the add-in on an open deck. Not documented: dropping a .pptx into a chat. If you try it, the pages don't tell you what comes back, so don't build a job on it. The [Claude file upload limit](/blog/claude-file-upload-limits/) article has the size caps for the PDF route.

## Can Claude read PowerPoint speaker notes and comments?

Not stated. The upload page says nothing about notes or comments, and neither does the add-in's page. Put them somewhere Claude can see them, as below, and check by asking Claude to quote back the notes of one slide.

## Export the deck to PDF

Microsoft's PDF page has three versions, and they differ.

- **PowerPoint on Windows:** File > Export > Create PDF/XPS Document, then Create PDF/XPS. Options lets you save a range of slides, and under Publish what you can choose comments, handouts or Outline view. You can also include hidden slides and comments.
- **PowerPoint on Mac:** File > Save As, or File > Export, with PDF in the File Format menu. Microsoft's page is plain about what's missing: saving notes, saving slides as handouts and including hidden slides aren't available, and hyperlinks aren't kept.
- **PowerPoint for the web:** File > Export, then Download as PDF.

For a deck of up to 100 pages, Anthropic's page says Claude analyzes text and visuals, which suits slides full of charts. A longer deck can be split with the slide range on Windows. Anthropic's own tip is to divide larger files into smaller sections.

## Speaker notes and slide titles

The Mac export leaves the notes out, so look at Print instead. Microsoft's print page for PowerPoint on Mac: File > Print, then under PowerPoint pick Notes from the Layout drop-down. A Notes page shows the slide with its speaker notes below.

Apple's page says the macOS Print dialog has a PDF button, with Save as PDF in its pop-up menu. Neither company's page puts the two steps together, so treat it as something to try. Open the first page of the PDF and check that it shows a slide and its notes. If it doesn't, copy the notes into your message instead.

The same Layout list has Outline, which prints only the text in the slides, without images. For copying, Microsoft documents one case: slide titles. In Outline view, Ctrl-click the thumbnails pane, choose Collapse > Collapse All, select the titles and copy them. Paste them into your message as text.

Comments are the gap. On Windows the PDF options include them. Microsoft's Mac instructions don't mention comments, so on a Mac, copy the ones that matter into your message by hand.

## Claude for PowerPoint, inside the deck

Anthropic's add-in page says Claude works on the deck you have open. It builds slides from your template, makes pinpoint edits to chosen slides and turns bullets into diagrams and native charts. It reads the slide master, layouts, fonts and colour scheme. The page doesn't mention notes or comments.

From that page: it's for Pro, Max, Team and Enterprise plans, installed from Microsoft AppSource and signed in with your Claude account. It runs on PowerPoint on the web, on Windows with Microsoft 365 and on PowerPoint for Mac 16.46 or later. PowerPoint 2016 and 2019 perpetual or volume licences, iPad and Android aren't supported. It sends your conversations to Anthropic, including what Claude reads from your presentation, and the page says to use it only with trusted files. Use counts against your Claude account's usage limits.

## Can Claude Code read PowerPoint?

Claude Code's tools reference doesn't name .pptx. It says Read refuses a file whose extension it treats as binary and gives .xlsx, .parquet, .heic and .zip as examples, so whether .pptx counts isn't settled there. After a refusal, Claude keeps going: the error suggests a skill for that file type, or else a shell command or script that reads the format. In a terminal the outcome depends on what you have installed. A PDF or pasted text is the predictable input.

## Ask about the PDF from a Mac in cl_quick

cl_quick is a free macOS menu bar app. A shortcut, ⌃⇧Space on a new install, opens a chat bar over any app, and your own Claude Code answers, so each chat counts against that account's Claude plan limits. Export the deck to PDF first. Then drop the PDF on the bar from Finder, or copy it in Finder and press ⌘V: a large card shows its name and page count.

A PDF can be up to 15 MB and 100 pages. A longer one is refused with a line that says by how much, such as "too long: 140 pages, up to 100". Slide titles or notes you copied paste into the field as text.

Claude Code in cl_quick gets no access to your files or folders, only what you attach. Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account. The PDF goes with your message and is kept in memory only.

## Which route for which job

So, can Claude read PowerPoint on a Mac? Through a PDF, yes. Through the add-in, on a paid plan, for a deck open in PowerPoint.

| You have | Route |
|---|---|
| A .pptx and the Claude app | Save it as PDF first; the upload page doesn't list .pptx |
| Slides with charts or pictures | A PDF, up to 100 pages for text and visuals |
| Speaker notes | Copy them into your message, or try the Notes print layout as a PDF |
| Slide titles only | Copy them from Outline view |
| A deck to build or edit | Claude for PowerPoint, on Pro, Max, Team or Enterprise |

### Which Office file are you holding?

For a Word file, see [can Claude read Word documents](/blog/can-claude-read-word-documents/). Workbooks have their own page: [can Claude read Excel files](/blog/can-claude-read-excel-files/). For the PDF step all three share, the page on [summarizing a PDF with Claude](/use-cases/claude-summarize-pdf/) has the routine.

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. [The install page](/install/) has the steps, and the [FAQ](/faq/) covers what it keeps and what it sends. For a PDF of slides and a quick question, the [Claude quick chat](/) is one shortcut away.
