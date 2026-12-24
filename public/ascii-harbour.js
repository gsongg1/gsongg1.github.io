(() => {
  const button = document.querySelector(".harbour-toggle");
  const canvas = button?.querySelector("canvas");
  const ctx = canvas?.getContext("2d");
  if (!ctx) return;
  const { sin, cos } = Math;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let running = !reduced.matches;
  let visible = false, elapsed = 0, last = 0, frame;
  let turn = 0, target = 0;

  // NOAA solar position approximation for Coal Harbour, evaluated in UTC.
  // https://gml.noaa.gov/grad/solcalc/solareqns.PDF
  function isNight(now) {
    const year = now.getUTCFullYear();
    const start = Date.UTC(year, 0, 1);
    const radians = Math.PI / 180;
    const latitude = 49.29 * radians;
    const longitude = -123.12;
    const gamma = 2 * Math.PI * (now - start - 43200000) / (Date.UTC(year + 1, 0, 1) - start);
    const correction = 229.18 * (0.000075 + 0.001868 * cos(gamma) - 0.032077 * sin(gamma)
      - 0.014615 * cos(2 * gamma) - 0.040849 * sin(2 * gamma));
    const declination = 0.006918 - 0.399912 * cos(gamma) + 0.070257 * sin(gamma)
      - 0.006758 * cos(2 * gamma) + 0.000907 * sin(2 * gamma)
      - 0.002697 * cos(3 * gamma) + 0.00148 * sin(3 * gamma);
    const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    const hourAngle = ((minutes + correction) / 4 + longitude - 180) * radians;
    const altitudeSine = sin(latitude) * sin(declination)
      + cos(latitude) * cos(declination) * cos(hourAngle);
    return altitudeSine < sin(-0.833 * radians);
  }

  let night = isNight(new Date());
  const stars = [
    [13,27,'.'], [36,48,'+'], [60,18,'*'], [94,35,'.'], [120,12,'.'],
    [178,23,'+'], [203,35,'.'], [224,11,'*'], [248,22,'.'], [281,14,'.'],
    [373,16,'.'], [405,39,'*'], [433,18,'+'], [459,30,'.'], [498,11,'.'],
    [512,34,'*'], [576,18,'.'], [598,43,'+'], [617,12,'.']
  ];
  const crescent = [
    '   .:+', '  +#:', ' +##', ' ###', ' +##:', '  ###*.', '   :####+:', '     .::'
  ];

  function nightSky(t) {
    stars.forEach(([x,y,mark], i) => {
      const brightness = .54 + .26 * sin(t * (.72 + i % 3 * .18) + i * 3.8);
      glyph(mark, x, y, brightness, mark === '.' ? 12 : 10);
    });
    crescent.forEach((line, row) => glyph(line, 532, 12 + row * 4, .91, 6));

    // Moonlight breaks into shorter marks as it recedes over the water.
    for (let i = 0; i < 8; i++) {
      const x = 547 + (3 + i) * sin(i * 7 + t * 1.2);
      const y = 96 + i * 6 + sin(t + i);
      glyph(i % 2 ? '· —' : '–', x - 6, y, .67 - i * .065, 9);
    }
  }

  function glyph(symbol,x,y,alpha,size=10) {
    ctx.font = size+'px monospace';
    ctx.fillStyle = 'rgba(20,20,20,'+alpha+')';
    ctx.fillText(symbol,x,y);
  }

  function harbour(t) {
    if (night) nightSky(t);
    // A pair of ridges above the inlet. The shoreline stays still.
    const peaks = [[0,79],[35,69],[63,74],[113,46],[136,56],[161,39],[185,57],[198,51],[232,66],[247,57],[269,47],[278,50],[303,33],[320,40],[339,24],[371,51],[407,65],[445,50],[465,54],[484,41],[519,66],[544,56],[590,74],[630,66]];
    for(let i=0; i<104; i++){
      const x=i*6+4;
      const k=peaks.findIndex(p=>p[0]>=x);
      const [a,b]=peaks[k-1], [c,d]=peaks[k];
      const h=b+(x-a)*(d-b)/(c-a)+sin(i*1.7)*1.6;
      glyph(c-a>2.4*Math.abs(d-b)?'_':b>d?'/':'\\',x,h,.7);
      for(let y=h+9; y<89; y+=8){
        if(sin(i*42.35+y*5)>.36)
          glyph((b>d)?':':'.',x,y,.22);
      }
      const shore=82+sin(x*.025)*4+cos(x*.067)*2;
      glyph('._-'.charAt(i%3),x,shore,.6);
      if(i<32||i>85) glyph(i%3?'|':'^',x,shore-4,.55,7+i%5);
      for(let j=0;j<6;j++){
        const v=sin(x*.056+j*4-t*.85)+cos(x*.16-j*2+t*.65)+sin(i*.76+j*15);
        if(v>.4) glyph(v>2?'~':v>1.3?'–':'·',x,95+j*9+sin(x*.06+t+j)*1.4,(.46-j*.052)*Math.min(1,v));
      }
    }
    // A small sailboat drifts across the middle of the water.
    const boat=358+sin(t*.12)*76+turn*25, y=115+sin(t*1.25)*1.3;
    ctx.clearRect(boat,y-28,39,33);
    ['  |\\','  | \\',' /|__\\','\\_____/' ].forEach((line,n)=>glyph(line,boat,y+n*7-20,.88,9));
  }

  function paint() {
    const scale = Math.min(window.devicePixelRatio || 1, 3);
    if (canvas.width !== Math.round(628 * scale)) {
      canvas.width = Math.round(628 * scale);
      canvas.height = Math.round(176 * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, 628, 176);
    harbour(elapsed);
  }

  function tick(now) {
    if (now - last >= 50) {
      if (last) elapsed += Math.min(.1, (now - last) / 1000);
      last = now;
      turn += (target - turn) * .12;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }

  function updateSky() {
    const next = isNight(new Date());
    if (night !== next) {
      night = next;
      paint();
    }
  }

  let skyTimer;
  function refresh() {
    clearInterval(skyTimer);
    if (!document.hidden && visible) {
      updateSky();
      skyTimer = setInterval(updateSky, 60000);
    }
    cancelAnimationFrame(frame);
    last = 0;
    const action = running ? "Pause" : "Play";
    button.setAttribute("aria-label", action + " harbour animation");
    button.title = action + " harbour animation";
    if (visible && running && !document.hidden) frame = requestAnimationFrame(tick);
  }

  button.addEventListener("click", () => { running = !running; refresh(); });
  button.addEventListener("pointermove", e => { target = 2 * e.offsetX / button.clientWidth - 1; });
  button.addEventListener("pointerleave", () => { target = 0; });
  reduced.addEventListener("change", () => { running = !reduced.matches; refresh(); });
  document.addEventListener("visibilitychange", refresh);
  paint();
  refresh();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(button);
})();
