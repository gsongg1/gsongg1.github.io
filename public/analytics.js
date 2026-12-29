(() => {
  const website = document.currentScript?.dataset.websiteId;
  if (!website || location.origin !== "https://georgesong.vercel.app" ||
      navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;

  // This portfolio has one page. Never send query strings, fragments,
  // referring paths or link destinations to the analytics service.
  const page = {
    website,
    hostname: location.hostname,
    url: "/",
    title: document.title,
    language: navigator.language,
    screen: `${screen.width}x${screen.height}`
  };
  if (document.referrer) {
    const source = new URL(document.referrer);
    if (["https:", "http:"].includes(source.protocol) && source.origin !== location.origin) {
      page.referrer = source.origin;
    }
  }

  // Use Umami's event endpoint directly so no external JavaScript runs here.
  // Keep the visit cache in memory only, and respect server-side opt-outs.
  let cache, disabled = false;
  async function track(name, data) {
    if (disabled) return;
    try {
      const response = await fetch("https://gateway.umami.is/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-umami-website-id": website,
          "x-umami-hostname": page.hostname,
          ...(cache && { "x-umami-cache": cache })
        },
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        keepalive: true,
        body: JSON.stringify({ type: "event", payload: { ...page, name, data } })
      });
      if (!response.ok) return;
      const result = await response.json();
      if (result.disabled) disabled = true;
      if (typeof result.cache === "string") cache = result.cache;
    } catch {
      // Analytics may be blocked. Never interrupt navigation or retry.
    }
  }

  track();
  document.querySelectorAll("footer nav a[data-umami-event]").forEach(link => {
    link.addEventListener("click", () => track(link.dataset.umamiEvent));
  });

  // Count deliberate profile selections, not transient mouse previews.
  document.querySelector(".deck")?.addEventListener("change", ({ target }) => {
    if (target.matches('input[name="profile"]')) {
      track("profile-select", { tab: target.labels[0].textContent.trim() });
    }
  });

  // Count each threshold once per page, only after the visitor scrolls.
  const milestones = [25, 50, 75, 100];
  function onScroll() {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    if (range <= 0 || window.scrollY <= 0) return;
    while (milestones.length && window.scrollY >= Math.ceil(range * milestones[0] / 100) - 1) {
      track("scroll-depth", { percent: milestones.shift() });
    }
    if (!milestones.length) window.removeEventListener("scroll", onScroll);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
})();
