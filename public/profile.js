(() => {
  const deck = document.querySelector(".deck");
  if (!deck) return;
  const cards = Array.from(deck.querySelectorAll(".profile-card"));
  let current = deck.querySelector("input:checked").closest(".profile-card");
  function show(card, preview) {
    const index = cards.indexOf(card);
    if (preview) {
      deck.dataset.preview = index;
      deck.style.setProperty("--preview", index);
    } else {
      delete deck.dataset.preview;
      deck.style.removeProperty("--preview");
    }
    cards.forEach(c => c.classList.toggle("preview", preview && c === card));
    if (card === current) return;
    current = card;
    window.decodeText(card.querySelector("strong"), 250);
  }
  const pin = () => show(deck.querySelector("input:checked").closest(".profile-card"), false);
  cards.forEach(card => {
    const label = card.querySelector("label");
    label.addEventListener("pointerenter", e => {
      if (e.pointerType === "mouse" && !deck.querySelector(":focus-visible")) show(card, true);
    });
    label.addEventListener("pointerleave", e => {
      if (e.pointerType === "mouse" && !e.relatedTarget?.closest?.(".deck label")) pin();
    });
  });
  deck.addEventListener("change", pin);
  deck.addEventListener("focusin", pin);
})();
