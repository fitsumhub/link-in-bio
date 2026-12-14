import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Resources — Liinks",
  description:
    "Guides for building a better link page: themes, analytics, QR codes, custom domains and moving from another tool.",
};

const GUIDES = [
  {
    title: "Build your first page in five minutes",
    body: "Claim a handle, add a photo and four links, pick a theme, publish. The order matters more than the number of links.",
    href: "/start",
    cta: "Open the builder",
  },
  {
    title: "Pick a theme that matches your brand",
    body: "Eight themes, each with its own type and colour pairing. Start from the one closest to your logo, then adjust.",
    href: "/#themes",
    cta: "See the themes",
  },
  {
    title: "What to put on the page",
    body: "One clear primary action, then everything else. Examples from speakers, shops, studios and venues.",
    href: "/customers",
    cta: "Browse customer pages",
  },
  {
    title: "Link to a single tab",
    body: "Split long pages into tabs for shop, press and contact, then send each audience straight to theirs.",
    href: "/pricing",
    cta: "See what Pro includes",
  },
  {
    title: "Move your links from another tool",
    body: "Export a list from your old link page, paste the URLs into the builder, and keep the handle you already share.",
    href: "/contact",
    cta: "Ask for a hand",
  },
  {
    title: "Read the design notes",
    body: "The thinking behind the pastel palette, the phone wall and the block editor in this rebuild.",
    href: "/about",
    cta: "About Liinks",
  },
];

const TOOLS = [
  ["Handle checker", "See whether a liinks.co handle is free before you commit.", "/#top"],
  ["Template gallery", "Nine starting points, from Cream to Showcase.", "/#themes"],
  ["Creator gallery", "37 real page designs by category.", "/customers/creators"],
  ["Photo credits", "Where every photograph in this rebuild came from.", "/credits"],
];

export default function ResourcesPage() {
  return (
    <InfoPage
      eyebrow="Resources"
      title="Everything you need to make the page work."
      lede="Short, practical guides for the parts people ask about most: what to put on the page, which theme to pick, and how to bring your links across from somewhere else."
    >
      <section className="pg-sec" aria-labelledby="guides-title">
        <div className="container">
          <div className="pg-sec__head">
            <h2 id="guides-title">Guides</h2>
            <p>Each one takes a few minutes and ends in a change you can see.</p>
          </div>

          <div className="pg-grid">
            {GUIDES.map((guide) => (
              <article className="pg-card" key={guide.title}>
                <h3>{guide.title}</h3>
                <p>{guide.body}</p>
                <a href={guide.href}>{guide.cta}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-sec pg-sec--tight" aria-labelledby="tools-title">
        <div className="container">
          <div className="pg-sec__head">
            <h2 id="tools-title">Free tools</h2>
          </div>
          <div className="pg-grid">
            {TOOLS.map(([title, body, href]) => (
              <article className="pg-card" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
                <a href={href}>Open</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </InfoPage>
  );
}
