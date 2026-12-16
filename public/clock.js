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

  let timer, lastMinute;
  function tick() {
    clearTimeout(timer);
    if (document.hidden) return;
    const now = new Date();
    const value = pacific.format(now);
    const hour = Number(value.slice(0, 2));
    const minute = hour * 60 + Number(value.slice(3, 5));
    if (minute !== lastMinute) {
      lastMinute = minute;
      // Approximate Vancouver's seasonal daylight length even when offline.
      const day = (now - Date.UTC(now.getUTCFullYear(), 0, 1)) / 86400000;
      const halfDay = 365 + 124 * Math.cos((day - 171) * 2 * Math.PI / 365.25);
      const noon = 792;
      const light = minute < noon - halfDay - 30 || minute >= noon + halfDay + 35
        ? "night" : minute < 660 ? "morning" : minute < noon + halfDay - 70 ? "day" : "sunset";
      document.dispatchEvent(new CustomEvent("harbour-time", { detail: light }));
    }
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
