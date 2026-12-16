// This site needs only the harbour animation and Vancouver clock on Render.
// Development and regular Next builds keep their normal React runtime.
const { readFileSync, writeFileSync, readdirSync, existsSync } = require("node:fs");
const { join } = require("node:path");
const assert = require("node:assert/strict");
const { parse } = require("next/dist/compiled/node-html-parser");

const scripts = ["/harbour.js", "/clock.js"];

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
    assert.equal(doc.querySelectorAll("#scene [data-gull]").length, 6);
    assert.equal(doc.querySelectorAll("#scene [data-seal]").length, 2);
    assert.equal(doc.querySelectorAll("dl dt").length, 4);
  }
  for (const node of doc.querySelectorAll("[href], [src]")) {
    const ref = node.getAttribute("href") || node.getAttribute("src");
    if (ref.startsWith("#")) assert(doc.querySelector(ref), `Missing ${ref}`);
    if (ref.startsWith("/")) assert(existsSync(join("out", ref.split("?")[0])), `Missing ${ref}`);
  }
  writeFileSync(path, doc.toString());
}
