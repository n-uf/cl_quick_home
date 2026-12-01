// The home page's FAQ (also its FAQPage structured data): 5 questions worded the way people search, each answer 40-60
// words, the direct answer first. Facts come from cl_quick's README and CHANGELOG only, the same facts as faq.ts; the
// questions and answers here are worded differently from /faq/, so no question is marked up twice. An answer is one
// paragraph (may hold <code>).
import type { QA } from "./faq";

export const homeFaq: QA[] = [
  { q: "What is a Claude quick chat for Mac?",
    a: ["A Claude quick chat is a small chat bar you open over any app with a shortcut. cl_quick is a menu bar app for Mac that does this: press ⌃⇧Space (on a new install), type, and your own Claude Code answers. The first message turns the bar into a chat window that floats on every Space until you press Esc."] },
  { q: "Does cl_quick count against my Claude plan limits?",
    a: ["Yes. The app is free, but every chat runs on your own Claude Code sign-in, so it counts against that account's Claude plan limits. The 5-hour and weekly limits of the account in use stay in view in the chat's header and the menu bar menu, and the menu bar icon fills with the default profile's fuller limit."] },
  { q: "Are cl_quick chats incognito?",
    a: ["Yes. Quick chats are incognito: nothing is saved on this Mac. Your messages still go to Anthropic under the profile's account. It is cl_quick's own incognito, not Anthropic's: Claude Code runs with <code>--no-session-persistence</code>, so no transcript is written, and a chat ends after 15 minutes idle."] },
  { q: "Does cl_quick work on an Intel Mac?",
    a: ["No. cl_quick needs an Apple silicon Mac, so it doesn't run on an Intel Mac. It also needs macOS 13 or later and Claude Code, signed in, because your own Claude Code answers each chat, on the profile's account in use. The app is free, and the Install page has the download."] },
  { q: "How do I open Claude with a keyboard shortcut on Mac?",
    a: ["With cl_quick, press ⌃⇧Space (the shortcut of a new install) over any app and a chat bar opens, without bringing another app forward. Settings ▸ General ▸ App also offers ⇧⌘Space and ⌥Space, Other… for any key with ⌘, ⌃ or ⌥, or Off. It needs no Accessibility permission."] },
];
