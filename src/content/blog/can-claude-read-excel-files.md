---
title: "Can Claude read Excel files? How to get a sheet in"
description: "Can Claude read Excel files? Yes: the Claude app takes .xlsx once code execution is on. What Anthropic's pages say, and how to ask about a sheet on a Mac."
h1: "Can Claude read Excel files? What the upload page says, and a Mac route"
mainKeyword: "can claude read excel files"
kind: how-to
draft: false
published: 2026-12-14
updated: 2026-12-14
author: n-uf
takeaways:
  - "Anthropic's upload page lists XLSX among the documents the Claude app takes, with one condition: code execution and file creation must be enabled in your account."
  - "Anthropic's pages don't say whether Claude reads a cell's formula or its value from an uploaded workbook, or what happens to its other sheets. Check a few cells yourself."
  - "Claude for Excel is a separate add-in that works inside Excel, for Pro, Max, Team and Enterprise plans. Claude Code's Read tool refuses .xlsx, its docs say."
  - "Save As CSV turns one sheet into plain text that needs no setting. Microsoft's page says the CSV keeps no formulas, cell properties, graphics or other formatting."
  - "cl_quick, an independent Mac app, refuses Excel files. A CSV up to 400 KB dropped on its bar is read as text, and no code runs on it."
faq:
  - q: "Does Claude read the formulas in an Excel file, or only the values?"
    a: "Anthropic's pages don't say for an uploaded file. The upload page states only that Claude extracts text from non-PDF documents. The overview of Anthropic's Office add-ins says Claude for Excel reads and writes cells and formulas, but that is inside an open workbook. For an upload, ask Claude to quote one formula back and compare."
  - q: "Can Claude read every sheet in my Excel workbook?"
    a: "Anthropic's upload page doesn't say how sheets are handled. The Claude for Excel add-in page says it works across multi-tab workbooks. A CSV holds one sheet: Microsoft's page for Excel on Mac says that, in most cases, Excel converts only the active sheet. Save each sheet you need separately, or export the workbook to PDF."
  - q: "Can I read Excel files in Claude on the Free plan?"
    a: "Going by Anthropic's pages, yes. The upload page ties XLSX to the code execution and file creation setting, not to a plan, and the page on that setting says it is available on Free and on by default there. The Claude for Excel add-in is different: its page lists Pro, Max, Team and Enterprise plans."
  - q: "Is there a Claude add-in for Excel?"
    a: "Yes, Claude for Excel, installed from Microsoft AppSource and signed in with your Claude account. Anthropic's page lists Excel on the web, Excel on Windows with Microsoft 365 and Excel on Mac 16.46 or later, for Pro, Max, Team and Enterprise plans. Excel 2016 and 2019 perpetual or volume licences, iPad and Android aren't supported."
sources:
  - title: "Claude Help Center: Upload files to Claude"
    url: "https://support.claude.com/en/articles/8241126-upload-files-to-claude"
    checked: 2026-11-30
    supports: "Dated July 23, 2026 (re-read 2026-11-30, unchanged). Documents Claude can work with: PDF, DOCX, CSV, TXT, HTML, ODT, RTF, EPUB, JSON, XLSX; the XLSX entry carries the note 'You must enable code execution and file creation in your account to upload XLSX files.' Chat uploads 500MB per file and up to 20 files per chat; PDFs of 100 pages or fewer get text and visual elements, 101 to 1000 pages text only. Tip: for non-PDF documents Claude extracts text only and can't read embedded images. The page names no plan for XLSX and says nothing on formulas, sheets, charts or comments (whole page read)."
    quote: "You must enable code execution and file creation in your account to upload XLSX files."
  - title: "Claude Help Center: Create and edit files with Claude"
    url: "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude"
    checked: 2026-11-30
    supports: "Code execution and file creation is available to all Claude users (Free, Pro, Max, Ultra, Team and Enterprise); enabled by default for Free, Pro, Max and Ultra, for Team organizations and for new Enterprise organizations, whose owners can disable it; Free, Pro, Max and Ultra turn it on in Settings > Capabilities (called Create and edit files in the updated Settings layout). Claude can create Python scripts for data analysis; you can upload CSV, TSV and other files for data analysis and visualization; an example prompt reads 'Explain this Excel spreadsheet in a Word report with commentary.'; the maximum file size is 30MB per file for both uploads and downloads; creating files uses more of your limit than normal chats. Marked 'Updated this week' when read."
    quote: "The maximum file size is 30MB per file for both uploads and downloads."
  - title: "Claude Docs: Files API"
    url: "https://platform.claude.com/docs/en/build-with-claude/files"
    checked: 2026-11-30
    supports: "For file types the document block doesn't support, for example .docx and .xlsx, convert the files to plain text and include the content directly in the message; plain text such as .csv can be read that way; to analyze datasets instead of reading them as text, upload them for the code execution tool."
    quote: "To analyze datasets instead of reading them as text"
  - title: "Claude docs: Use Claude for Excel"
    url: "https://claude.com/docs/office-agents/excel"
    checked: 2026-11-30
    supports: "An Excel add-in for Pro, Max, Team and Enterprise plans, generally available; ask questions about your workbook with cell-level citations, adjust assumptions while keeping formula relationships intact, identify and resolve errors, work across multi-tab workbooks; runs on Excel on the web, Excel on Windows with a Microsoft 365 subscription (build 16.0.13127.20296 or later) and Excel on Mac 16.46 or later (build 21011600 or later); not on Excel 2016 or 2019 perpetual or volume licence, Excel on iPad or Excel on Android; installed from the Claude for Microsoft 365 listing on Microsoft AppSource and signed in with a Claude account; unsupported capabilities: data tables, macros and VBA operations; the add-in sends your conversations to Anthropic, including the content Claude reads from your workbook and any files you attach; only use it with trusted spreadsheets, since files from external sources can contain hidden instructions; use is associated with your existing Claude account and subject to the same usage limits."
    quote: "Only use Claude for Excel with trusted spreadsheets."
  - title: "Claude docs: Claude for M365 overview"
    url: "https://claude.com/docs/office-agents/overview"
    checked: 2026-11-30
    supports: "Claude for Excel is described as 'read and write cells, formulas, formatting, pivot tables, and charts'."
    quote: "read and write cells, formulas, formatting, pivot tables, and charts"
  - title: "Claude Code docs: Tools reference (Read tool behavior)"
    url: "https://code.claude.com/docs/en/tools-reference"
    checked: 2026-11-30
    supports: "Read refuses a file whose extension it treats as binary, such as .xlsx, .parquet, .heic or .zip. Claude keeps working after a refusal: the error suggests a skill for that file type if one is available, or else a shell command or script that reads the format. An @-mentioned file that Read refuses gives Claude its path but not its contents."
    quote: "Read refuses a file whose extension it treats as binary, such as .xlsx"
  - title: "Microsoft Support: File formats supported in Excel for Mac"
    url: "https://support.microsoft.com/en-us/excel/file-formats-supported-in-excel-for-mac"
    checked: 2026-11-30
    supports: "If you are saving your file into a different format, in most cases, Excel converts only the active sheet; to convert the other sheets, switch to each sheet and save it separately. Comma Separated Values (.csv) exports the data on the active sheet; cell properties, formulas, graphics and other formatting are not preserved. 'CSV UTF-8 (Comma delimited) (.csv)' is listed with the label 'Excel 2016 for Mac only'. PDF exports the selected cells, the active sheet or all sheets in the workbook."
    quote: "in most cases, Excel converts only the active sheet"
  - title: "cl_quick README"
    url: "https://github.com/n-uf/cl_quick/blob/v26.11.2/README.md"
    checked: 2026-12-01
    supports: "Intro (your own Claude Code on the profile's account in use, counts against its limits; the exact incognito sentence); The chat > Files: drop files from Finder on the bar or the chat window, or copy them in Finder and press ⌘V; a PDF up to 15 MB and 100 pages and any text or code file (txt, Markdown, CSV and others) up to 400 KB in UTF-8 show as cards next to the pictures with the name and the page count or size, each with a ✕ shown while the pointer is over the card; a file it can't read (Word, Excel, zip, binaries, text that isn't UTF-8, a password-protected PDF) is refused with a muted line over the field; Claude gets no access to your files or folders; What it keeps, and what it sends: attached files go to Claude Code inside the message, kept in memory only, and Claude Code has no file tools, so it sees nothing but what you attached; Settings > General > App > Shortcut (⌃⇧Space by default on a new install); Install (Apple silicon, macOS 13 or later, Claude Code signed in); the closing line (independent, not affiliated with, endorsed by or sponsored by Anthropic). Re-checked at the v26.11.2 tag on 2026-12-01 against sources/README-v26.11.2.md: the Files section differs from v26.11.1 only in cards replacing chips over the field."
    quote: "kept in memory only"
related:
  - /blog/can-claude-read-word-documents/
  - /use-cases/claude-summarize-pdf/
  - /install/
  - /
---

Can Claude read Excel files? Yes, in the Claude app, with one condition. Anthropic's upload page lists XLSX among the documents Claude works with, and adds that you must enable code execution and file creation in your account to upload one. The page doesn't say how Claude treats formulas, values or extra sheets, so this article doesn't guess. Below is what each of Anthropic's pages says, then a way to ask about a sheet on a Mac that needs no setting: save it as CSV. cl_quick, which comes up near the end, is independent and not affiliated with Anthropic or Microsoft, and it doesn't read Excel files.

## What Anthropic's pages say about .xlsx

Three pages matter. All were read on 30 November 2026.

| Page | What it says about Excel files |
|---|---|
| Help Center, "Upload files to Claude" (dated 23 July 2026) | XLSX is in the list of documents, with a note: enable code execution and file creation in your account to upload XLSX files. Chat uploads: 500 MB per file, up to 20 files per chat. From non-PDF documents Claude extracts text only and can't read embedded images. |
| Help Center, "Create and edit files with Claude" | The setting is on by default for Free, Pro, Max and Ultra, and for Team and new Enterprise organizations, whose owners can turn it off. You'll find it under Settings > Capabilities. One of the page's example prompts is "Explain this Excel spreadsheet in a Word report with commentary." Maximum file size: 30 MB per file, for uploads and downloads. |
| API docs, "Files API" | A document block doesn't take .xlsx. Convert it to plain text, or upload it for the code execution tool if the data is to be analyzed rather than read. |

Two size figures, then: 500 MB per file on the upload page, and 30 MB per file on the file creation page. {{live:/blog/claude-file-upload-limits/}}The [Claude file upload limit](/blog/claude-file-upload-limits/) article sets out every cap on those pages.{{/live}}

If an upload fails, look at Settings > Capabilities first. In the updated Settings layout, the page says, the switch is called Create and edit files.

## Can Claude read Excel files with formulas, several sheets or charts?

The upload page says Claude extracts text from non-PDF documents, and that's all. It doesn't mention formulas, hidden rows, merged cells, charts, comments or more than one sheet.

A sheet is more than its words, though. A cell can show 1,250 while it holds `=B4*C4`. If your question turns on which of the two Claude read, test it on your own file: ask Claude to quote one formula back, to name the sheets it found, and to repeat a total you already know. Do that before you trust a long answer.

The file creation page adds that Claude can write Python scripts for data analysis. It doesn't describe what happens to an uploaded workbook step by step, so don't assume more than the example prompt shows.

## Claude for Excel, inside the workbook

Anthropic documents a second route, an add-in that runs in Excel itself. Its page says you can ask about your workbook and get answers with cell-level citations, adjust assumptions while formula relationships stay intact, track down errors and work across multi-tab workbooks.

From that page:

- It's for Pro, Max, Team and Enterprise plans. You install it from Microsoft AppSource and sign in with your Claude account.
- It runs on Excel on the web, Excel on Windows with Microsoft 365, and Excel on Mac 16.46 or later. Excel 2016 and 2019 perpetual or volume licences, iPad and Android aren't supported.
- Data tables, macros and VBA aren't supported.
- It sends your conversations to Anthropic, including what Claude reads from the workbook.
- Use it only with trusted spreadsheets, the page says, because files from outside can hide instructions.

Its use counts against your Claude account's usage limits. The add-in works on an open workbook, which is a different thing from uploading a file to a chat.

## Can Claude Code read Excel files?

Not with its Read tool. Claude Code's tools reference says Read refuses a file whose extension it treats as binary, and .xlsx is the first example it gives. Claude doesn't stop there: the error suggests a skill for that file type if one is installed, or else a shell command or script that reads the format. If you @-mention the workbook, Claude gets its path but not its contents.

So in a terminal, what happens next depends on your skills and on what Claude decides to run. A CSV gives a predictable result.

## Save a sheet as CSV

A CSV is plain text, so it needs no setting. Choose File > Save As and pick a CSV format. Microsoft's page for Excel on Mac says that when you save to another format, "in most cases, Excel converts only the active sheet." So click the sheet you want before you save, and repeat for any other sheet.

That page also says what the CSV loses: cell properties, formulas, graphics and other formatting are not preserved. You get the values the sheet shows, row by row. The same page lists CSV UTF-8 (Comma delimited) with the label "Excel 2016 for Mac only", so look for it in your own Save As list. It doesn't say which encoding the plain CSV type writes.

For a sheet whose layout matters, the Mac page says the PDF format can export the selected cells, the active sheet or all sheets. Anthropic's upload page says Claude reads text and visuals in a PDF of up to 100 pages.

{{live:/use-cases/claude-read-csv/}}The page on [whether Claude can read CSV files](/use-cases/claude-read-csv/) goes through what a CSV can and can't answer.{{/live}}

## Ask about the CSV from a Mac in cl_quick

cl_quick is a free macOS menu bar app. A shortcut, ⌃⇧Space on a new install, opens a chat bar over any app, and your own Claude Code answers, so each chat counts against that account's Claude plan limits. Drop the CSV on the bar from Finder, or copy it in Finder and press ⌘V. It shows as a large card with its name and size.

![cl_quick bar with a PDF, a picture and a CSV attached](/img/qc-files-bar.webp "cl_quick's chat bar, drawn from sample data: Sample invoice 42.pdf (12 pages), a picture and sample.csv (12 B) as large cards over the question “Compare the picture with the invoice.”")

A CSV can be up to 400 KB of UTF-8 text, and Claude reads it as text: cl_quick's Claude Code has no file tools and no code runs. A sum or an average over many rows is a reading to check, not a calculation. Use the chat to find a column, an odd row or an empty cell, and do the arithmetic in the spreadsheet. A CSV that isn't UTF-8 is refused, and so is an .xlsx: the README lists Excel among the files cl_quick can't read.

Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account. The CSV goes with your message and is kept in memory only.

## Which route for which job

So, can Claude read Excel files on a Mac? It depends on what you have and what you want back.

| You want | Route |
|---|---|
| Claude to read an .xlsx in the Claude app | Upload it, with code execution and file creation on |
| Answers about formulas in an open workbook | Claude for Excel, on Pro, Max, Team or Enterprise |
| A quick look at one sheet's values | Save As CSV, then ask about the CSV |
| A sheet with its layout | Export it to PDF |
| Claude Code in a terminal | A CSV, since Read refuses .xlsx |

### Which Office file are you holding?

For a Word file, see [can Claude read Word documents](/blog/can-claude-read-word-documents/). {{live:/blog/can-claude-read-powerpoint/}}Slides have their own page: [can Claude read PowerPoint](/blog/can-claude-read-powerpoint/).{{/live}} For a PDF of any of them, the page on [summarizing a PDF with Claude](/use-cases/claude-summarize-pdf/) has the routine.

cl_quick needs an Apple silicon Mac, macOS 13 or later and Claude Code, signed in. [The install page](/install/) has the steps, and the [FAQ](/faq/) covers what it keeps and what it sends. For a sheet's worth of rows and a quick question, the [Claude quick chat](/) is one shortcut away.
