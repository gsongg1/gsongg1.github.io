(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  window.decodeText = (target, duration) => {
    const text = target.textContent;
    if (motion.matches) return;
    const chars = Array.from(text, char => {
      const node = document.createElement("span");
      node.textContent = char;
      return node;
    });
    target.replaceChildren(...chars);
    const start = performance.now();
    function update() {
      if (target.firstChild !== chars[0]) return;
      const t = (performance.now() - start) / duration;
      if (motion.matches || t >= 1) {
        target.textContent = text;
        return;
      }
      chars.forEach((node, index) => {
        if (node.textContent.trim() && t < .15 + .85 * index / chars.length) {
          node.dataset.glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
        } else node.removeAttribute("data-glyph");
      });
      setTimeout(update, 35);
    }
    update();
  };

  const glyphs = "01/+=*?#%<>_";
  if (motion.matches) return;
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
