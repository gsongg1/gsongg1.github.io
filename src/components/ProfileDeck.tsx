import { siteContent } from "@/content/siteContent";
import "./profile-deck.css";

export function ProfileDeck() {
  return (
    <div className="deck" role="radiogroup" aria-label="Profile">
      {siteContent.profile.map(({ label, title, detail }, index) => {
        const id = `profile-${index}`;
        return (
          <div className="profile-card" key={label}>
            <input
              type="radio"
              name="profile"
              id={id}
              defaultChecked={index === 0}
              aria-describedby={`${id}-copy`}
            />
            <label htmlFor={id}>
              <span className="ticks" aria-hidden="true">
                {Array.from({ length: 23 }, (_, tick) => <i key={tick} />)}
              </span>
              {label}
            </label>
            <div className="sheet" id={`${id}-copy`}>
              <strong>{title}</strong>
              <span>{detail}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
