(() => {
  const scene = document.querySelector("#scene");
  if (!scene) return;
  const pano = scene.querySelector(".panorama");
  const paintings = pano.querySelectorAll("img");
  let photo, night;
  const canvas = pano.querySelector("canvas");
  const context = canvas.getContext("2d");
  const motion = document.querySelector("#motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const {width, height} = canvas;
  const ratio = width / 960;
  const waterline = 190;
  const waves = [];
  const read = node => ({
    node, x: +node.dataset.x, y: +node.dataset.y, size: +node.dataset.size
  });
  const seals = Array.from(pano.querySelectorAll("[data-seal]"), node => ({
    ...read(node), image: node.querySelector("image"),
    reflection: node.querySelector(".reflection"), dive: -10, drift: 0
  }));
  const birds = Array.from(pano.querySelectorAll("[data-gull]"), node => ({
    ...read(node), wings: node.querySelectorAll(".wing")
  }));
  let time = 0, last = 0, frame = 0, visible = true, paused = reduced.matches;

  // Generate one seamless field of light focused by neighbouring wave crests.
  // Each pixel stores the difference between the nearest two distances.
  function caustics() {
    const cells = new Float32Array(128);
    const light = new Float32Array(256 * 256);
    for (let i = 0; i < cells.length; i++) cells[i] = .5 + .42 * Math.sin(i * i * 7.31);
    for (let i = 0; i < light.length; i++) {
      const x = (i & 255) / 32, y = (i >> 8) / 32;
      let first = 8, second = 8;
      for (let j = Math.floor(y) - 1; j <= Math.floor(y) + 1; j++) {
        for (let k = Math.floor(x) - 1; k <= Math.floor(x) + 1; k++) {
          const n = 2 * ((j & 7) * 8 + (k & 7));
          const distance = (k + cells[n] - x) ** 2 + (j + cells[n + 1] - y) ** 2;
          if (distance < first) { second = first; first = distance; }
          else if (distance < second) second = distance;
        }
      }
      light[i] = Math.exp(-8 * (Math.sqrt(second) - Math.sqrt(first)));
    }
    return light;
  }

  let original, output, light;
  const offset = new Float32Array(width * height);
  const shine = new Float32Array(width * height);
  function prepare() {
    if (!context || !photo.naturalWidth) return;
    context.drawImage(photo, 0, waterline * 2, photo.naturalWidth, 340, 0, 0, width, height);
    original = context.getImageData(0, 0, width, height).data;
    output = context.createImageData(width, height);
    light ??= caustics();
    paintWater();
    pano.classList.add("ready");
  }

  function ripple(x, y, strength) {
    waves.push({x: x * ratio, y: (y - waterline) * ratio, start: time, strength});
    if (waves.length > 6) waves.shift();
  }

  // Apply waves in perspective to both the reflected painting and the highlights.
  function paintWater() {
    if (!original) return;
    offset.fill(0);
    shine.fill(0);
    while (waves.length && time - waves[0].start > 2.4) waves.shift();
    for (const wave of waves) {
      const age = time - wave.start;
      const radius = age * 94;
      const reach = radius + 15;
      const gain = wave.strength * (1 - age / 2.4) ** 2;
      const left = Math.max(0, Math.floor(wave.x - reach));
      const right = Math.min(width, wave.x + reach);
      for (let y = Math.max(0, Math.floor(wave.y - reach * .46)); y < Math.min(height, wave.y + reach * .46); y++) {
        const dy = (y - wave.y) / .46;
        for (let x = left; x < right; x++) {
          const d = Math.sqrt((x - wave.x) ** 2 + dy * dy);
          const delta = radius - d;
          if (delta < -15 || delta > 57) continue;
          const amp = gain * Math.exp(-Math.abs(delta) * .067);
          offset[y * width + x] += amp * Math.sin(delta * .35) * 6 * dy / (d + 1);
          shine[y * width + x] += amp * Math.cos(delta * .35) * 85;
        }
      }
    }
    const dest = output.data;
    const sin = Math.sin;
    const drift = time * 6;
    const bends = new Float32Array(width);
    for (let x = 0; x < width; x++) bends[x] = 6 * sin(x * .033 + time) + 3 * sin(x * .077 - time * .71);
    for (let y = 0; y < height; y++) {
      const depth = y / height;
      const strength = Math.min(1, y / 34);
      const swell = sin(y * .26 + time * 1.6) + sin(y * .1 - time);
      const u = 7 * sin(y * .125 + time) + drift;
      const v = 328 * Math.log(1 + depth * 3) + drift;
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        const bend = bends[x];
        const shift = offset[i];
        const a = light[((x * .47 + u + shift) & 255) + (((v + bend + shift) & 255) << 8)];
        const b = light[((x * .39 - u) & 255) + (((v * .79 - bend - drift * 2) & 255) << 8)];
        const dy = strength * (swell + .13 * bend + shift + a);
        const sample = Math.max(0, Math.min(height - 1, y + dy));
        const row = sample | 0;
        const idx = (row * width + x) * 4;
        const next = Math.min(original.length - 4, idx + width * 4);
        const mix = sample - row;
        const glow = strength * (shine[i] + (night ? .42 : 1) * depth * (a * 50 + b * 29 + a * b * 46 - 10));
        for (let c = 0; c < 3; c++) {
          dest[i * 4 + c] = original[idx + c] * (1 - mix) + original[next + c] * mix + glow;
        }
        dest[i * 4 + 3] = original[i * 4 + 3];
      }
    }
    context.putImageData(output, 0, 0);
  }

  function wildlife() {
    for (const [i, bird] of birds.entries()) {
      const x = (bird.x + 44 + time * (i < 3 ? 37 : 45)) % 1048 - 44;
      const y = bird.y + 10 * Math.sin(time * .68 + i) + 4 * Math.sin(time * 1.83 + i);
      const flap = time * (10 + i * .37) + i;
      const beat = .58 + .42 * Math.cos(time * 1.3 + i);
      const elbow = -8 + 12 * beat * Math.sin(flap);
      const tip = -5 + 20 * beat * Math.sin(flap - .72);
      bird.node.setAttribute("transform", `translate(${x} ${y}) scale(${bird.size}) rotate(${6*Math.cos(time+i)})`);
      bird.node.setAttribute("opacity", Math.max(0, Math.min(.94, (x-12)/95, (948-x)/95)));
      bird.wings[0].setAttribute("d", `M-3 0Q4 ${elbow-3} 13 ${elbow-2}Q22 ${elbow} 28 ${tip+3}Q13 ${elbow} 3 2Z`);
      bird.wings[1].setAttribute("d", `M5 0Q-5 ${elbow-3} -13 ${elbow}Q-20 ${elbow+1} -33 ${tip}Q-14 ${elbow+1} -4 2Z`);
    }
    for (const [i, seal] of seals.entries()) {
      const age = time - seal.dive;
      const sink = age < 2.1 ? Math.min(1, age * 2.6, (2.1 - age) * 1.7) : 0;
      seal.drift = Math.sin(time * .38 + i * 2) * (i ? 8 : 32);
      const bob = Math.sin(time * 2.55 + i) * 1.5;
      seal.node.setAttribute("transform", `translate(${seal.x+seal.drift} ${seal.y+bob}) scale(${seal.size})`);
      seal.image.setAttribute("transform", `translate(0 ${sink * 51 - 1}) rotate(${sink * (i ? -7 : 13)})`);
      seal.reflection.setAttribute("opacity", 1 - sink);
      if (seal.submerged && age > 1.54) {
        seal.submerged = false;
        ripple(seal.x + seal.drift, seal.y, .88);
      }
    }
  }

  function draw(now) {
    if (!last || now - last >= 1000 / 30 - 1) {
      if (last) time += Math.min(.08, (now - last) / 1000);
      last = now;
      wildlife();
      if (raining) drawRain();
      paintWater();
    }
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    document.documentElement.dataset.paused = String(paused);
    motion.hidden = false;
    motion.classList.toggle("paused", paused);
    motion.setAttribute("aria-label", paused ? "Play harbour animation" : "Pause harbour animation");
    scene.setAttribute("aria-label", paused ? "Coal Harbour, Vancouver. Show a ripple in the water." :
      "Coal Harbour, Vancouver. Tap the water for ripples or a seal to make it dive.");
    if (!paused && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  motion.addEventListener("click", () => { paused = !paused; sync(); });
  scene.addEventListener("click", event => {
    const bounds = pano.getBoundingClientRect();
    const x = event.detail ? (event.clientX - bounds.left) * 960 / bounds.width : 480;
    const y = event.detail ? (event.clientY - bounds.top) * 360 / bounds.height : 263;
    const seal = seals.find(s => Math.hypot(s.x + s.drift - x, s.y - 14 - y) < 43);
    const surfaceY = y < 205 ? 250 : Math.min(323, y);
    if (paused) {
      waves.length = 0;
      ripple(x, surfaceY, 1.2);
      waves[0].start -= .55;
      paintWater();
      return;
    }
    if (seal && time - seal.dive > 2.1) {
      seal.dive = time;
      seal.submerged = true;
      ripple(seal.x + seal.drift, seal.y, 1.4);
    } else ripple(x, surfaceY, 1.25);
  });
  let hover = -1;
  scene.addEventListener("pointermove", event => {
    if (paused || event.pointerType !== "mouse" || time - hover < .18) return;
    const bounds = pano.getBoundingClientRect();
    const y = (event.clientY - bounds.top) * 360 / bounds.height;
    if (y < 203 || y > 328) return;
    hover = time;
    ripple((event.clientX - bounds.left) * 960 / bounds.width, y, .42);
  });
  reduced.addEventListener("change", () => { paused = reduced.matches; sync(); });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(scene);
  const theme = document.querySelector("#theme");
  const root = document.documentElement;
  const rain = document.querySelector("#rain");
  const drops = rain.getContext("2d");
  const credit = document.querySelector("#weather");
  let lightScene = "day", wet = false, raining = false;

  // Each drop lands at the centre of a short-lived elliptical ring.
  function drawRain() {
    if (!drops) return;
    drops.clearRect(0, 0, 960, 360);
    drops.strokeStyle = night ? "#b9d7ff" : "#f9ffff";
    for (let i = 0; i < 95; i++) {
      const phase = (time * (.62 + i % 7 * .045) + i * .618) % 1;
      const x = 65 + i * 317 % 830, y = 201 + i * 53 % 125;
      drops.beginPath();
      if (phase < .64) {
        const h = y * (1 - phase / .64);
        drops.globalAlpha = .24;
        drops.moveTo(x + h * .16, y - h);
        drops.lineTo(x + h * .16 + 1.5, y - h - 9);
      } else {
        const age = (phase - .64) / .36;
        drops.globalAlpha = .56 * (1 - age);
        drops.ellipse(x, y, 1 + age * 12, .4 + age * 3, 0, 0, 2 * Math.PI);
      }
      drops.stroke();
    }
  }

  function applyTheme() {
    const mode = theme.value;
    const name = mode === "auto" || mode === "rain" ? lightScene : mode;
    night = name === "night";
    root.dataset.theme = name;
    raining = mode === "rain" || (mode === "auto" && wet);
    root.dataset.rain = String(raining);
    rain.hidden = !raining;
    if (raining) drawRain();
    const next = Array.from(paintings).find(img => img.getAttribute("data-scene") === name);
    if (!next || next === photo) return;
    photo = next;
    for (const img of paintings) {
      img.hidden = img !== photo;
      img.toggleAttribute("data-active", img === photo);
    }
    original = null;
    pano.classList.remove("ready");
    context?.clearRect(0, 0, width, height);
    if (photo.complete) prepare();
  }
  for (const painting of paintings) {
    painting.addEventListener("load", () => { if (photo === painting) prepare(); });
  }
  try { theme.value = localStorage.getItem("theme") || "auto"; } catch { /* Private browsing */ }
  if (!theme.value) theme.value = "auto";
  theme.addEventListener("change", () => {
    applyTheme();
    try { localStorage.setItem("theme", theme.value); } catch { /* Session only */ }
    refreshWeather();
  });
  document.addEventListener("harbour-time", event => {
    lightScene = event.detail;
    applyTheme();
  });

  // Only request Coal Harbour conditions, never the visitor's location.
  let checked = -Infinity;
  async function refreshWeather() {
    credit.hidden = theme.value !== "auto" || !wet;
    if (theme.value !== "auto" || document.hidden || performance.now() - checked < 900000) return;
    checked = performance.now();
    try {
      const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=49.29&longitude=-123.12&current=rain,showers", {
        referrerPolicy: "no-referrer", signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) throw new Error("Weather unavailable");
      const {current} = await response.json();
      wet = current.rain > 0 || current.showers > 0;
    } catch { wet = false; }
    credit.hidden = theme.value !== "auto" || !wet;
    applyTheme();
  }
  document.addEventListener("visibilitychange", refreshWeather);
  setInterval(refreshWeather, 900000);
  applyTheme();
  document.querySelector(".scenes").hidden = false;
  refreshWeather();
  sync();
})();
