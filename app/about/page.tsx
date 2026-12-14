import type { Metadata } from "next";
import Image from "next/image";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "About — Liinks",
  description:
    "Why Liinks exists: one page that holds every link you have, built to look good on a phone and to take less than a minute.",
};

export default function AboutPage() {
  return (
    <InfoPage
      eyebrow="About"
      title="Built because a bio link should not be ugly."
      lede="Liinks started in 2020 as a side project for a photographer with too many links and no patience for templates that all looked the same. Today it holds pages for speakers, studios, shops and festivals."
    >
      <section className="pg-sec" aria-labelledby="story-title">
        <div className="container">
          <div className="pg-grid" style={{ alignItems: "start" }}>
            <div className="pg-prose">
              <h2 id="story-title">The short version</h2>
              <p>
                A link-in-bio page is the front door to everything you make. It
                should load fast, look like you, and get out of the way. The
                first version was one page, eight themes and a drag handle. The
                idea has not changed since: give people a page they are proud to
                put in their bio, then stay out of the way.
              </p>
              <p>
                We keep the builder free while you are deciding, because the
                page is the product. When you go live the plans are $5 and $12 a
                month, and nothing is locked behind a sales call.
              </p>

              <h2>How we build</h2>
              <ul>
                <li>
                  Phone first. Most visitors arrive from Instagram, so the
                  smallest screen sets the rules.
                </li>
                <li>
                  No plugins, no code. If a block needs a manual, it is not
                  finished.
                </li>
                <li>
                  Your page is yours. Export the links any time, and point a
                  custom domain at it on Pro.
                </li>
              </ul>
            </div>

            <div className="pg-card">
              <Image
                src="/hero/dora.kamau.jpg"
                alt="Dora Kamau, a creator who publishes her work with Liinks"
                width={640}
                height={640}
                sizes="(max-width: 900px) 90vw, 420px"
                style={{ width: "100%", height: "auto", borderRadius: 14 }}
              />
              <h3>By the numbers</h3>
              <p>
                120,000 pages built · 8 themes · 40+ blocks · 4.8/5 from 1,200
                reviews · a reply from a human within one working day.
              </p>
              <a href="/reviews">Read the reviews</a>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--tight" aria-labelledby="team-title">
        <div className="container">
          <div className="pg-sec__head">
            <h2 id="team-title">Where to find us</h2>
            <p>
              A small team working across London and Toronto. Support, product
              and design all read the same inbox.
            </p>
          </div>
          <div className="pg-actions">
            <a className="pg-btn" href="/contact">
              Contact the team
            </a>
            <a className="pg-btn" href="/resources">
              Read the guides
            </a>
          </div>
        </div>
      </section>
    </InfoPage>
  );
}
