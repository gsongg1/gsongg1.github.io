import type { Metadata } from "next";
import localFont from "next/font/local";
import { ProfileDeck } from "@/components/ProfileDeck";
import { siteContent } from "@/content/siteContent";

const clockFont = localFont({
  src: "../fonts/geist-mono-latin.woff2",
  weight: "100 900",
  display: "swap",
  preload: false
});

const { personal, post } = siteContent;

export const metadata: Metadata = {
  title: `${personal.name} — ${personal.role} in Vancouver`,
  description: post[3]
};

function Decode({ text }: { text: string }) {
  return (
    <span className="decode">
      {Array.from(text, (char, index) => (
        <span key={index}>{char}</span>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <header>
        <div className="identity">
          <h1><Decode text={personal.name} /></h1>
          <p><Decode text={personal.role} /> in <Decode text={personal.location} /></p>
        </div>
        <nav aria-label="Links">
          <a href="#blogs">Blogs</a>
          <a href={`mailto:${personal.email}`} aria-label="Email George Song">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round">
              <rect x="2" y="4.5" width="20" height="15" rx="1.5" />
              <path d="m3 6 9 7 9-7" />
            </svg>
          </a>
          <a href={personal.linkedin} rel="noreferrer" target="_blank" aria-label="George Song on LinkedIn">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Z" />
              <g fill="var(--paper)">
                <circle cx="5.4" cy="5.5" r="2" />
                <path d="M3.65 9h3.5v11.4h-3.5zM9.45 9h3.4v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.23H17v-5.52c0-1.32-.03-3.02-1.84-3.02-1.84 0-2.13 1.44-2.13 2.92v5.62H9.45Z" />
              </g>
            </svg>
          </a>
        </nav>
      </header>
      <main>
        <article>
          {post.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <div className="signature" aria-label="Signed George">George</div>
        </article>
        <ProfileDeck />
        <section id="blogs" tabIndex={-1}>
          <h2>Blogs</h2>
          <p>Coming soon</p>
        </section>
      </main>
      <footer>
        <button type="button" className="harbour-toggle" hidden aria-label="Pause harbour animation">
          <canvas width="628" height="176" aria-hidden="true" />
        </button>
        <div className="signoff" hidden>
          <span id="greeting" />
          <span>Vancouver</span>
          <time className={clockFont.className} id="vancouver-time" title="Vancouver time" />
        </div>
      </footer>
      <script defer src="./decode.js" />
      <script defer src="./clock.js" />
      <script defer src="./ascii-harbour.js" />
    </>
  );
}
