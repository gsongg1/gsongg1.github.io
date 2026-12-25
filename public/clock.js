(() => {
  const footer = document.querySelector(".signoff");
  const greeting = document.querySelector("#greeting");
  const clock = document.querySelector("#vancouver-time");
  if (!footer || !greeting || !clock) return;

  const format = timeZone => new Intl.DateTimeFormat("en-GB", {
    timeZone, hourCycle: "h23", hour: "2-digit", minute: "2-digit", second: "2-digit"
  });

  // Older time-zone databases still roll Vancouver back to UTC-8 in winter 2026.
  const local = format("America/Vancouver");
  const updated = local.format(new Date("2026-12-01T12:00:00Z")) === "05:00:00";
  const pacific = updated ? local : format("Etc/GMT+7");

  const calendar = new Intl.DateTimeFormat("en-US", {
    timeZone: pacific.resolvedOptions().timeZone, year: "numeric", month: "numeric", day: "numeric"
  });
  let previousDate;
  let timer;
  function tick() {
    clearTimeout(timer);
    if (document.hidden) return;
    const now = new Date();
    const today = calendar.format(now);
    if (today !== previousDate) {
      previousDate = today;
      const [month, day, year] = today.split("/").map(Number);
      const detail = Date.UTC(year, month - 1, day) / 86400000;
      document.dispatchEvent(new CustomEvent("vancouver-day", { detail }));
    }
    const value = pacific.format(now);
    const hour = Number(value.slice(0, 2));
    const message = hour < 5 || hour >= 18 ? "good night" :
      hour < 12 ? "good morning" : "good afternoon";
    if (greeting.textContent !== message) greeting.textContent = message;
    clock.textContent = value;
    clock.dateTime = now.toISOString();
    clock.setAttribute("aria-label", `Vancouver time, ${value}`);
    footer.hidden = false;
    timer = setTimeout(tick, 1000 - now.getMilliseconds());
  }
  document.addEventListener("visibilitychange", tick);
  tick();
})();
