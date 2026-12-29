const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { test } = require("node:test");
const vm = require("node:vm");
const script = readFileSync(require.resolve("../public/analytics.js"), "utf8");

function visit({ origin = "https://georgesong.vercel.app", privacy = {}, disabled = false } = {}) {
  const requests = [];
  const handlers = {};
  const listen = (name, fn) => { handlers[name] = fn; };
  const window = {
    innerHeight: 600, scrollY: 500, addEventListener: listen,
    removeEventListener: name => { delete handlers[name]; }
  };
  const document = {
    title: "George Song",
    currentScript: { dataset: { websiteId: "test-id" } },
    documentElement: { scrollHeight: 1600 },
    referrer: "https://example.org/private?secret=value",
    querySelector: () => ({ addEventListener: listen }),
    querySelectorAll: () => [{ dataset: { umamiEvent: "email-click" }, addEventListener: listen }]
  };
  vm.runInNewContext(script, {
    document, window, URL, location: new URL(origin + "/?secret=value#fragment"),
    navigator: { language: "en", ...privacy }, screen: { width: 800, height: 600 },
    fetch: async (url, options) => {
      requests.push({ url, options, payload: JSON.parse(options.body).payload });
      return { ok: true, json: async () => ({ disabled, cache: "test-cache" }) };
    }
  });
  return { requests, handlers, window };
}

test("sends only page and interaction data to the configured API without credentials", () => {
  const { requests, handlers, window } = visit();
  handlers.click();
  handlers.change({ target: { matches: () => true, labels: [{ textContent: "Education" }] } });
  handlers.scroll();
  handlers.scroll();
  window.scrollY = 1000;
  handlers.scroll();
  assert.equal(handlers.scroll, undefined);
  assert.deepEqual(requests.slice(0, 3).map(r => r.payload.name), [undefined, "email-click", "profile-select"]);
  assert.equal(requests[2].payload.data.tab, "Education");
  assert.deepEqual(requests.slice(3).map(r => r.payload.data.percent), [25, 50, 75, 100]);
  for (const { url, options, payload } of requests) {
    assert.equal(url, "https://gateway.umami.is/api/send");
    assert.equal(options.credentials, "omit");
    assert.equal(options.redirect, "error");
    assert.equal(options.referrerPolicy, "no-referrer");
    assert.equal(payload.url, "/");
    assert.equal(payload.referrer, "https://example.org");
    assert.doesNotMatch(options.body, /secret|fragment|private/);
  }
});

test("respects visitor preferences and the production origin", () => {
  for (const privacy of [{ doNotTrack: "1" }, { globalPrivacyControl: true }]) {
    assert.equal(visit({ privacy }).requests.length, 0);
  }
  assert.equal(visit({ origin: "https://preview.vercel.app" }).requests.length, 0);
});

test("respects a disabled response from Umami", async () => {
  const { requests, handlers } = visit({ disabled: true });
  await new Promise(resolve => setImmediate(resolve));
  handlers.click();
  assert.equal(requests.length, 1);
});
