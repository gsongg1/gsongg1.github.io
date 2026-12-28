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
  title: personal.name,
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
        <button type="button" className="harbour-toggle" aria-label="Pause harbour animation">
          <canvas width="628" height="176" aria-hidden="true" />
        </button>
        <div className="identity">
          <h1><Decode text={personal.name} /></h1>
          <p><Decode text={personal.role} /> in <Decode text={personal.location} /></p>
        </div>
      </header>
      <main>
        <article>
          {post.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <div className="signature" aria-label="Signed George">George</div>
        </article>
        <ProfileDeck />
        <section id="writing">
          <h2 id="blogs">Writing</h2>
          <p>Coming soon</p>
        </section>
        <figure id="daily" aria-label="Daily quote" hidden>
          <button type="button" className={`quote-date ${clockFont.className}`} />
          <blockquote />
          <figcaption>
            <span className="quote-author" />
            <p className="thought" />
          </figcaption>
        </figure>
      </main>
      <footer>
        <nav aria-label="Contact">
          <a href={`mailto:${personal.email}`} aria-label="Email George Song" data-umami-event="email-click">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round">
              <rect x="2" y="4.5" width="20" height="15" rx="1.5" />
              <path d="m3 6 9 7 9-7" />
            </svg>
          </a>
          <a href={personal.github} rel="noreferrer" target="_blank" aria-label="George Song on GitHub" data-umami-event="github-click">
            <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297C5.37.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.838 1.237 1.838 1.237 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.382 1.235-3.222-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.912 1.23 3.222 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.574C20.565 22.092 24 17.592 24 12.297 24 5.67 18.627.297 12 .297Z" />
            </svg>
          </a>
          <a href={personal.linkedin} rel="noreferrer" target="_blank" aria-label="George Song on LinkedIn" data-umami-event="linkedin-click">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Z" />
              <g fill="var(--paper)">
                <circle cx="5.4" cy="5.5" r="2" />
                <path d="M3.65 9h3.5v11.4h-3.5zM9.45 9h3.4v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.23H17v-5.52c0-1.32-.03-3.02-1.84-3.02-1.84 0-2.13 1.44-2.13 2.92v5.62H9.45Z" />
              </g>
            </svg>
          </a>
        </nav>
        <div className="signoff" hidden>
          <span id="greeting" />
          <span>Vancouver</span>
          <time className={clockFont.className} id="vancouver-time" title="Vancouver time" />
        </div>
      </footer>
      <script defer src="./decode.js" />
      <script defer src="./profile.js" />
      <script defer src="./daily.js" />
      <script defer src="./clock.js" />
      <script defer src="./ascii-harbour.js" />
    </>
  );
}
