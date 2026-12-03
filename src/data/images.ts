// Images in use-case pages and articles, each turned into a sized figure at build time. Two kinds:
//  - captures of the site's own demo (sample data only), in public/img/guides, made with
//    /opt/projects/claude/seo/scripts/capture-guide-images.js and saved as WebP under 100 KB with no metadata;
//    sizes in guide-images.json, keyed by the name under guides/ (the CSS size of the 2× capture);
//  - the app renders of the home page, public/img/qc-*.webp (scripts/render-app-images.sh), which a page may also
//    show; sizes in content-images.json, keyed by the file name (their pixel size, already as shown in the column).
// In markdown: ![alt text under 60 characters](/img/guides/<name>.webp "the caption") or (/img/qc-<name>.webp "...").
// Each becomes a <figure> with its width and height, so nothing moves when it loads, lazy loading, and the caption
// under it. A missing size or an alt over 60 characters fails the build. The rules are in the kit
// (site_kit/content/images.mjs); this site brings its two kinds and their sidecar JSON, which stays here.
import { makeImages } from "site_kit/content/images.mjs";
import guideSizes from "./guide-images.json" with { type: "json" };   // the attribute lets node --test load this file too
import contentSizes from "./content-images.json" with { type: "json" };

/** The rendered HTML with each guide or app image as a sized, lazy figure with its caption. */
export const withImages: (html: string) => string = makeImages({
  kinds: [
    { prefix: "guides/", sizes: guideSizes, file: "guide-images.json" },
    { prefix: "qc-", sizes: contentSizes, file: "content-images.json" },
  ],
});
