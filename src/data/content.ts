// Helpers for the content collections (use cases and blog). The rules are in the kit (site_kit/content/content.mjs);
// this site brings its collections, fixed pages, section texts and date format, and keeps the names its pages import.
import { getCollection, type CollectionEntry } from "astro:content";
import { byOrder, byUpdated, makeContent } from "site_kit/content/content.mjs";
import { pages } from "./pages";
import { releasedText } from "./site";

// one rule for "live" (a page is live unless its front matter says `draft: true`), and the labels of the kinds
export { isLive, kindLabel } from "site_kit/content/content.mjs";

export type Entry = CollectionEntry<"useCases"> | CollectionEntry<"blog">;
export type Section = "usecases" | "blog";

// title and description at most 60 / 120 to 155 characters (n-uf-seo); the index pages and the Related cards read them
export const sections = {
  usecases: {
    label: "Use cases", path: "/use-cases/", collection: "useCases" as const, sort: byOrder,
    title: "Claude quick chat use cases | cl_quick",
    description: "What you can do with cl_quick on a Mac: ask Claude a quick question over any app, keep chats incognito, and pick the profile and model for each one.",
  },
  blog: {
    label: "Blog", path: "/blog/", collection: "blog" as const, sort: byUpdated,
    title: "Claude quick chat blog | cl_quick",
    description: "Short guides for cl_quick, the floating Claude chat for the Mac: how it works with Claude Code, what it keeps and sends, and how accounts and limits show.",
  },
};

const content = makeContent({
  sections, pages, getCollection, formatDate: releasedText,
  dev: import.meta.env.DEV,
  // Counted with a file glob first: asking Astro for an empty collection logs a warning on every page.
  // A collection with no file has no section yet; a section with only drafts is built only in a preview.
  files: {
    usecases: Object.keys(import.meta.glob("/src/content/use-cases/*.md")),
    blog: Object.keys(import.meta.glob("/src/content/blog/*.md")),
  },
});

/** Dev and Vercel previews also show drafts (with a "Scheduled for" badge and noindex), so a try sees the whole batch.
 *  Production builds, and a plain local `astro build`, hide them. */
export const showDrafts: boolean = content.showDrafts;

export const getUseCases = (): Promise<CollectionEntry<"useCases">[]> => content.entries("usecases");
export const getPosts = (): Promise<CollectionEntry<"blog">[]> => content.entries("blog");
/** The Use cases and Blog links and pages exist only once there is a first live page (a draft doesn't count in production). */
export const hasUseCases = (): Promise<boolean> => content.has("usecases");
export const hasBlog = (): Promise<boolean> => content.has("blog");
/** Is a blog article live (published), in any build? The home page's Blog key follows this, not the preview's drafts
 *  (operator, 2026-11-11: no Blog key while there are no articles). */
export const hasLiveBlog = (): Promise<boolean> => content.hasLive("blog");

export const pathOf: (section: Section, id: string) => string = content.pathOf;
/** "2026-11-02" date -> "2 Nov 2026" */
export const dateText: (d: Date) => string = content.dateText;

/** Is a site path a page of this build? "built": a fixed page, or an entry that is live (or a draft, where drafts are
 *  shown); "unbuilt": an entry whose draft is hidden in this build; "none": no page at all. For {{live:}} blocks (live.ts). */
export const pageStatus: (path: string) => Promise<"built" | "unbuilt" | "none"> = content.pageStatus;

/** The title and description of a site path, for the Related cards. Throws on a path that doesn't exist, so a broken link fails the build. */
export const pageInfo: (path: string) => Promise<{ title: string; description: string }> = content.pageInfo;
