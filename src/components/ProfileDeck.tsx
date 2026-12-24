import { siteContent } from "@/content/siteContent";
import "./profile-deck.css";

function Layers() {
  return [0, 1, 2, 3].map(i => (
    <g key={i} transform={`translate(0 ${13 * i})`}>
      <path d="M12 40v4l48 24 48-24v-4" fill="white" />
      <path d="M12 40 60 16l48 24-48 24Z" fill="white" />
      {i === 0 && <path d="M28 40 60 24l32 16-32 16ZM44 32l32 16M44 48l32-16" />}
    </g>
  )).reverse();
}

function Helix() {
  const strand = (y: number) => 22 * Math.sin((y - 60) * Math.PI / 36);
  return (
    <g transform="rotate(32 60 60)">
      {Array.from({ length: 25 }, (_, i) => {
        const y = 12 + i * 4;
        return <line key={y} x1={60 - strand(y)} x2={60 + strand(y)} y1={y} y2={y} />;
      })}
      {[-1, 1].map(sign => (
        <polyline key={sign} strokeWidth="2" points={Array.from({ length: 97 }, (_, i) =>
          `${(60 + sign * strand(i + 12)).toFixed(2)},${i + 12}`).join(" ")} />
      ))}
    </g>
  );
}

function Globe() {
  return (
    <g transform="rotate(22 60 60)">
      <circle cx="60" cy="60" r="44" />
      {[14, 27, 38].map(r => <ellipse key={r} cx="60" cy="60" rx={r} ry="44" />)}
      {[-36, -26, -14, 0, 14, 26, 36].map(y => {
        const x = Math.sqrt(44 ** 2 - y ** 2);
        return <path key={y} d={`M${60 - x} ${60 + y}q${x} ${x * .3} ${2 * x} 0`} />;
      })}
      <path d="M60 16v88" />
    </g>
  );
}

function Loops() {
  return Array.from({ length: 18 }, (_, i) => (
    <ellipse key={i} cx="60" cy="41" rx="20" ry="29" transform={`rotate(${i * 20} 60 60)`} />
  ));
}

const marks = { Currently: Layers, Education: Helix, Languages: Globe, Interests: Loops };

export function ProfileDeck() {
  return (
    <div className="deck" role="radiogroup" aria-label="Profile">
      {siteContent.profile.map(({label, title, detail}, index) => {
        const Mark = marks[label as keyof typeof marks];
        const id = `profile-${index}`;
        return (
          <div className="profile-card" key={label}>
            <input type="radio" name="profile" id={id} defaultChecked={index === 0}
              aria-describedby={`${id}-copy`} />
            <label htmlFor={id}>{label}</label>
            <div className="sheet">
              <div id={`${id}-copy`}>
                <h2>{title}</h2>
                <p>{detail}</p>
              </div>
              {Mark && <svg viewBox="0 0 120 120" aria-hidden="true" fill="none"
                stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round">
                <Mark />
              </svg>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
