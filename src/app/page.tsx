import type { Metadata } from "next";
import localFont from "next/font/local";
import { Harbour } from "@/components/Harbour";
import { siteContent } from "@/content/siteContent";

const clockFont = localFont({
  src: "../fonts/geist-mono-latin.woff2",
  weight: "100 900",
  display: "swap",
  preload: false
});

const { personal, profile, post } = siteContent;

export const metadata: Metadata = {
  title: `${personal.name} — ${personal.role} in Vancouver`,
  description: "George Song, an AI Product Manager in Vancouver, on keeping up with AI and deciding which ideas are worth revisiting as models improve."
};

export default function Home() {
  return (
    <>
      <main>
        <Harbour />
        <div className="intro">
          <article>
            <header>
              <div className="title-row">
                <h1>{personal.name}</h1>
                <label className="scenes" hidden>
                  <select id="theme" aria-label="Harbour scene">
                    <option value="auto">Auto</option>
                    <option value="morning">Morning</option>
                    <option value="day">Day</option>
                    <option value="sunset">Sunset</option>
                    <option value="night">Night</option>
                    <option value="rain">Rain</option>
                  </select>
                </label>
              </div>
              <p>{personal.role} in {personal.location}</p>
            </header>
            {post.map(paragraph => (
              <p key={paragraph}>
                {paragraph.split(/(my heart’s in product|what’s worth building)/).map((part, i) =>
                  i % 2 ? <span className="brush" key={i}>{part}</span> : part
                )}
              </p>
            ))}
            <div className="signature" aria-label="Signed George">George</div>
          </article>
          <dl aria-label="Profile">
            {profile.map(({label, title, detail}) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{title}</dd>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <section className="blogs">
            <h2>Blogs</h2>
            <p>Coming soon</p>
          </section>
        </div>
      </main>
      <footer>
        <div className="contact">
          <a href={`mailto:${personal.email}`}>Email me</a>
          <a href={personal.linkedin} rel="noreferrer" target="_blank">LinkedIn</a>
        </div>
        <div className="signoff" hidden>
          <span id="greeting" />
          <span className="local-time">
            <svg className="skiff" width="30" height="26" viewBox="0 0 36 30" aria-hidden="true" fill="currentColor">
              <path d="M17 2Q12 14 5 20L17 19Z" opacity=".72" />
              <path d="M19 6Q27 13 29 20L19 19Z" opacity=".45" />
              <path d="M2 22Q17 23 34 21L28 26H8Z" />
              <path d="M18 1V23M2 28Q10 26 18 28T34 28" fill="none" stroke="currentColor" />
            </svg>
            <time className={clockFont.className} id="vancouver-time" title="Vancouver time" />
          </span>
        </div>
        <small id="weather" hidden>Vancouver weather via <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></small>
      </footer>
      <script defer src="/harbour.js" />
      <script defer src="/clock.js" />
    </>
  );
}
