// The kit's look files come first in the layout (run: npm test): src/layouts/Base.astro imports site_kit/look/tokens.css,
// then site_kit/look/parts.css, then this site's own look.css, so a site rule of the same weight in look.css overrides a kit one.
// The reader pages import the kit's reader.css and then the site's reader.css themselves (Reader.astro and the two content
// pages). Astro emits a page's own CSS imports ahead of the layout's, so in the built page both reader files come *before*
// tokens, parts and look.css in the cascade; the test only checks the order of the imports in the source.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cssImports = (file) => [...readFileSync(join(root, file), "utf8").matchAll(/^import\s+"([^"]+\.css)";/gm)].map((m) => m[1]);

test("Base.astro imports the kit's tokens and parts first, then the site's look.css", () => {
  assert.deepEqual(cssImports("src/layouts/Base.astro"), ["site_kit/look/tokens.css", "site_kit/look/parts.css", "../styles/look.css"]);
});

test("a reader page imports the kit's reader.css before the site's reader.css", () => {
  for (const file of ["src/layouts/Reader.astro", "src/pages/use-cases/[...slug].astro", "src/pages/blog/[...slug].astro"]) {
    const css = cssImports(file);
    assert.ok(css.indexOf("site_kit/look/reader.css") >= 0, `${file} must import the kit's reader.css`);
    assert.ok(css.indexOf("site_kit/look/reader.css") < css.findIndex((c) => c.endsWith("styles/reader.css")), `${file}: kit before site`);
  }
});

test("the site's look.css does not redefine a token the kit owns", () => {
  const tokens = [...readFileSync(join(root, "packages/site_kit/look/tokens.css"), "utf8").matchAll(/(?:^|[;{\s])(--[\w-]+)\s*:/g)].map((m) => m[1]);
  const look = readFileSync(join(root, "src/styles/look.css"), "utf8");
  assert.deepEqual(tokens.filter((t) => new RegExp(`(^|[;{\\s])${t}\\s*:`).test(look)), []);
});
