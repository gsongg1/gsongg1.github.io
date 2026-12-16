import Image from "next/image";

const gulls = [
  [198, 69, .62], [246, 50, .85], [309, 93, .49],
  [507, 79, .66], [552, 49, 1], [633, 61, .49]
];

const seals = [
  { x: 317, y: 282, size: .95, pose: "swimming" },
  { x: 633, y: 256, size: .73, pose: "surfacing" }
];

export function Harbour() {
  return (
    <div className="harbour">
      <button type="button" id="scene" aria-label="Coal Harbour, Vancouver. Tap the water for ripples or a seal to make it dive.">
        <span className="panorama">
          {["day", "night", "morning", "sunset"].map(scene => (
            <Image key={scene} data-scene={scene} alt="" src={`/harbour/${scene === "day" ? "coal" : scene}.webp`}
              width={1920} height={720} loading="eager" />
          ))}
          <canvas width="1152" height="204" aria-hidden="true" />
          <svg viewBox="0 0 960 360" width="960" height="360" fill="none" aria-hidden="true">
            <defs>
              <clipPath id="surface"><path d="M-85-64H60V0Q13-3-4 1L-85 0Z" /></clipPath>
              <linearGradient id="wake">
                <stop stopColor="#fcf6d9" stopOpacity="0" />
                <stop offset=".32" stopColor="#fcf6d9" />
                <stop offset=".75" stopColor="#fcf6d9" stopOpacity=".7" />
                <stop offset="1" stopColor="#fcf6d9" stopOpacity="0" />
              </linearGradient>
            </defs>
            {seals.map(({x,y,size,pose}) => (
              <g key={pose} data-seal={pose} data-x={x} data-y={y} data-size={size} transform={`translate(${x} ${y}) scale(${size})`}>
                <g className="reflection">
                  <ellipse rx="46" ry="6" fill="#10393b" opacity=".46" />
                  <path d="M-42 3L22 2L12 6L29 8L-2 11L15 13L-19 18L-6 13L-24 11L7 8Z" fill="#173f45" opacity=".52"/>
                </g>
                <g clipPath="url(#surface)">
                  <image href={`/harbour/${pose}.webp`} x="-80" y="-54" width="140" height="80" />
                </g>
                <g stroke="url(#wake)" strokeWidth="1.25">
                  <path d="M-96 1Q-64-2-33 1T50 0M-63 6L-20 5M-8 3L41 4M-35 12Q22 16 48 8" />
                  <path d="M-71 11C-49 22 83 19 65 3Q60-4 32-5M-97 7L-52 4" opacity=".75"/>
                </g>
              </g>
            ))}
            {gulls.map(([x,y,size],i) => (
              <g key={x} data-gull="" data-x={x} data-y={y} data-size={size} fill="#203644"
                transform={`translate(${x} ${y}) scale(${size}) rotate(${i%2 ? 6 : -6})`}>
                <path className="wing" opacity=".79" d="M-2 0Q6-13 15-14L31-12Q14-12 3 2Z" />
                <path d="M-14 3L-8 0Q2-1 6-3L10-2L14-1L9 0Q4 4-7 2Z" />
                <path className="wing" d="M4 1Q-9-11-16-10L-33-4Q-15-11-4 2Z" />
              </g>
            ))}
          </svg>
          <canvas id="rain" width="960" height="360" aria-hidden="true" hidden />
        </span>
      </button>
      <div className="scene-controls">
        <label className="scenes" hidden>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <g className="sun">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
            </g>
            <path className="moon" d="M20.6 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.6 14Z" />
          </svg>
          <select id="theme" aria-label="Harbour scene">
            <option value="auto">Auto</option>
            <option value="morning">Morning</option>
            <option value="day">Day</option>
            <option value="sunset">Sunset</option>
            <option value="night">Night</option>
            <option value="rain">Rain</option>
          </select>
        </label>
        <button type="button" id="motion" aria-label="Pause harbour animation" hidden>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path className="pause" d="M4 2h3v12H4zm5 0h3v12H9z" />
            <path className="play" d="M4 2l10 6-10 6Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
