(() => {
  // Count deliberate profile selections, not transient mouse previews.
  document.querySelector(".deck")?.addEventListener("change", ({ target }) => {
    if (target.matches('input[name="profile"]')) {
      window.umami?.track("profile-select", { tab: target.labels[0].textContent.trim() });
    }
  });

  // Count each threshold once per page, only after the visitor scrolls.
  const milestones = [25, 50, 75, 100];
  function onScroll() {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    if (range <= 0 || window.scrollY <= 0 || !window.umami) return;
    while (milestones.length && window.scrollY >= Math.ceil(range * milestones[0] / 100) - 1) {
      window.umami.track("scroll-depth", { percent: milestones.shift() });
    }
    if (!milestones.length) window.removeEventListener("scroll", onScroll);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
})();
