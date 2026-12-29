// Static deployments keep the site's interactive scripts without React hydration.
// Development and regular Next builds keep their normal React runtime.
const { readFileSync, writeFileSync, readdirSync, existsSync } = require("node:fs");
const { createHash } = require("node:crypto");
const { join } = require("node:path");
const assert = require("node:assert/strict");
const { parse } = require("next/dist/compiled/node-html-parser");

const scripts = ["./decode.js", "./profile.js", "./daily.js", "./clock.js", "./ascii-harbour.js"];
const websiteId = process.env.VERCEL_ENV === "production" && process.env.UMAMI_WEBSITE_ID?.trim();
if (websiteId) {
  assert.match(websiteId, /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i, "Invalid Umami website ID");
}

for (const file of readdirSync("out", { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const path = join("out", file);
  const doc = parse(readFileSync(path, "utf8"));
  for (const tag of doc.querySelectorAll("script, link[as=script]")) {
    if (!scripts.includes(tag.getAttribute("src"))) tag.remove();
  }
  assert(doc.querySelector("h1"), `Missing content in ${file}`);
  if (file === "index.html") {
    assert.deepEqual(doc.querySelectorAll("script").map(tag => tag.getAttribute("src")), scripts);
    assert(doc.querySelector(".signoff #vancouver-time"));
    assert(!doc.querySelector('header a'));
    assert(!doc.querySelector('a[href="#writing"]'));
    assert.equal(doc.querySelectorAll('footer nav a').length, 3);
    assert(doc.querySelector('footer a[href="https://www.linkedin.com/in/george-s-54333461/"] svg'));
    assert.equal(doc.querySelector('#writing h2').textContent, "Writing");
    assert(doc.querySelector('nav a[href="https://github.com/gsongg1"] svg'));
    assert(doc.querySelector("header .harbour-toggle canvas"));
    assert.equal(doc.querySelectorAll("canvas").length, 1);
    assert(!doc.querySelector(".profile-card svg"));
    assert.equal(doc.querySelectorAll(".decode").length, 3);
    if (websiteId) {
      doc.querySelector("body").insertAdjacentHTML("beforeend",
        `<script defer src="./analytics.js" data-website-id="${websiteId}"></script>`);
    }
    // Every script is local, including the Umami client.
    for (const tag of doc.querySelectorAll("script")) {
      const src = tag.getAttribute("src");
      const bytes = readFileSync(join("out", src));
      const revision = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
      tag.setAttribute("src", src + "?v=" + revision);
    }
    assert(doc.querySelector("#daily button.quote-date"));
    assert(doc.querySelector("#daily figcaption .quote-author"));
    assert(!doc.querySelector("#daily details, #daily a"));
    assert.equal(doc.querySelectorAll(".ticks i").length, 92);
    const cards = doc.querySelectorAll(".profile-card");
    assert.equal(cards.length, 4);
    assert.equal(doc.querySelectorAll(".profile-card input[checked]").length, 1);
    for (const card of cards) {
      const input = card.querySelector('input[type="radio"]');
      assert.equal(card.querySelector("label").getAttribute("for"), input.id);
      assert(card.querySelector("#" + input.getAttribute("aria-describedby")));
    }
  }
  assert(!doc.querySelector("style, [style], script:not([src])"), `Inline content blocked by CSP in ${file}`);
  for (const node of doc.querySelectorAll("[href], [src]")) {
    const ref = node.getAttribute("href") || node.getAttribute("src");
    if (ref.startsWith("#")) assert(doc.querySelector(ref), `Missing ${ref}`);
    if (ref.startsWith("/")) assert(existsSync(join("out", ref.split("?")[0])), `Missing ${ref}`);
  }
  writeFileSync(path, doc.toString());
}

const home = "https://georgesong.vercel.app/";
if (process.env.GITHUB_ACTIONS === "true" &&
    process.env.GITHUB_REPOSITORY === "gsongg1/gsongg1.github.io" &&
    !process.env.VERCEL) {
  // Only replace the GitHub Pages root. Project sites like /footsteps/ stay independent.
  writeFileSync(join("out", "index.html"), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta http-equiv="refresh" content="0; url=${home}">
  <link rel="canonical" href="${home}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>George Song</title>
</head>
<body><p><a href="${home}">Continue to George Song’s website</a></p></body>
</html>
`);
}
