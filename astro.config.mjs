// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { updated } from "./src/data/dates.mjs";
import { unified } from "@astrojs/markdown-remark";
import rehypeExternalLinks from "site_kit/content/rehype-external-links.mjs";
import { externalCheck, newTabNote } from "site_kit/content/links.mjs";
import { buildLastmod, lastmodSerialize } from "site_kit/content/lastmod.mjs";

const site = "https://cl-quick.n-uf.com";

// lastmod is a real change date: the fixed pages' own dates (src/data/dates.mjs), and for the use-case pages and the
// blog the `updated` date in their front matter. A build time isn't a change date.
const lastmod = buildLastmod({ site, fixed: updated });

export default defineConfig({
  site,
  // a link to another host in a use case or an article opens in a new tab (links.mjs)
  markdown: { processor: unified({ rehypePlugins: [rehypeExternalLinks({ isExternal: externalCheck(site), note: newTabNote })] }) },
  integrations: [sitemap({ serialize: lastmodSerialize(lastmod) })],
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false },
});
