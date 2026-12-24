(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return;

  const glyphs = "01/+=*?#%<>_";
  const letters = [];
  document.querySelectorAll(".decode").forEach((word, row) => {
    Array.from(word.children).forEach((node, index) => {
      if (node.textContent.trim()) {
        letters.push({ node, end: 90 + row * 100 + 610 * index / word.children.length });
      }
    });
  });

  const start = performance.now();
  function frame() {
    const elapsed = performance.now() - start;
    let pending = false;
    for (const { node, end } of letters) {
      if (motion.matches || elapsed >= end) {
        node.removeAttribute("data-glyph");
      } else {
        node.dataset.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
        pending = true;
      }
    }
    if (pending) setTimeout(frame, 50);
  }
  frame();
})();
