// /llms.txt: a plain-text summary of the site for AI tools, and every page with its address and a line about it.
import type { APIRoute } from "astro";
import { llmsTxt } from "site_kit/content/llms.mjs";
import { pages } from "../data/pages";
import { getUseCases, getPosts, pathOf } from "../data/content";
import { site, requires, release } from "../data/site";

export const GET: APIRoute = async () => {
  const useCases = await getUseCases();
  const posts = await getPosts();

  const summary =
    `cl_quick is a free menu bar app for Mac with no Dock icon (${requires}). Press ⌃⇧Space (the shortcut of a new install; ⇧⌘Space and ⌥Space are the other presets) over any app and a floating chat bar opens; the first message turns it into a chat window that floats on every Space and never brings another app forward. Your own Claude Code sign-in answers, on the profile's account in use, and the chats count against that account's limits. The chat window's header shows the 5-hour and weekly usage meters, and the menu bar menu has a 5-hour and a Week bar for each profile's account in use (numbers over 5 minutes old stay grey as "Last known 3 h ago"; the menu bar icon fills with the fuller limit of the default profile's account in use, and from 95% of the week, where that profile's Claude Code offers resets, a "Use a week reset…" item opens Claude Code's own /limit-reset weekly in Terminal). It has profiles with several accounts each, model and thinking pickers, a mic button (macOS Dictation, ⌘D; Return while dictating shows the text first, and a setting makes it send at once), ⇧⌘C to copy the answer in view once you have scrolled up (else the latest complete answer), fn arrows to step thinking and model, ⇧fn arrows to scroll the answers, ⌘J to jump to the latest answer, ⌘F to find text in the chat, Explain, Shorter and Ask about this on text selected in an answer, a speaker button that reads an answer aloud in the Mac's voice, ⌥⇧⌘C to copy the whole chat as Markdown, ⌘1 to ⌘5 and ⌃1 to ⌃6 to size and place the window, account addresses hidden under a blur outside Settings' account rows (a fixed stand-in is drawn, never the real text; a setting turns the blur off), chat shortcuts and paste that also work on Cyrillic layouts such as Russian and Ukrainian, images, PDFs and text files pasted or dropped into the chat as large cards (kept in memory only), a camera key in the bar that takes a screenshot with macOS's own picker (Screen Recording may be asked for the first time), a picture viewer with zoom and, for a picture not sent yet, pen, highlighter, box and arrow marks, a send queue (Return does not wait for the answer; a message sent meanwhile shows as "Queued"), the cl-quick://ask?text=… link that puts text into the field as a draft for Raycast and other launchers and never sends, Links and search (on by default: Claude Code gets its two web tools, WebFetch and WebSearch, and nothing else), custom instructions of your own (up to 1,000 characters, added after the built-in ones, for new chats), an html block in an answer shown as its page in place (isolated: nothing loads from outside, no scripts, links, forms and downloads do nothing), with a Code | Page switch and a ⤢ button that opens the page in its own window, an "Ask cl_quick" entry in the macOS Services menu for selected text, and incognito chats: nothing is saved on the Mac, but the messages, with their attachments and any page text Claude Code fetched, still go to Anthropic under the account. Apart from the messages, the one thing it sends is an update check: about once a day, an anonymous request to GitHub Releases for the latest release, which Settings ▸ General ▸ App ▸ Updates turns off. With Links and search on, Claude Code may fetch pages or search the web for an answer, and pages count toward usage. It is the successor of cl_audit's quick chat. It is made by n-uf (https://n-uf.com) under the PolyForm Perimeter 1.0.1 licence, and it is not affiliated with Anthropic. To install it, download cl_quick.dmg from the latest GitHub release (${release.downloadUrl}), open the disk image and drag cl_quick to Applications (cl_quick.zip is the same app); the first time, macOS says it can't verify the app, because cl_quick isn't signed with an Apple Developer ID yet: open System Settings ▸ Privacy & Security and click Open Anyway, once. The source is at ${release.repoUrl}.`;

  // a section with no live page is left out (the default), so a site with no article yet has no Blog heading
  const text = llmsTxt({
    site, name: "cl_quick", summary, pages,
    sections: [
      {
        heading: "Use cases",
        index: { path: "/use-cases/", title: "All use cases", description: "What cl_quick is good for, one job at a time." },
        pages: useCases.map((e) => ({ path: pathOf("usecases", e.id), title: e.data.h1, description: e.data.description })),
      },
      {
        heading: "Blog",
        index: { path: "/blog/", title: "All articles", description: "Short guides on using cl_quick with Claude Code." },
        pages: posts.map((e) => ({ path: pathOf("blog", e.id), title: e.data.h1, description: e.data.description })),
      },
    ],
  });
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
