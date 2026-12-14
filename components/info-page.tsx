import Image from "next/image";
import type { ReactNode } from "react";
import { ClaimButton, ClaimDialog } from "./claim";
import { Header } from "./header";

const COLUMNS = [
  {
    title: "Product",
    links: [
      ["Pricing", "/pricing"],
      ["Templates", "/customers/creators"],
      ["Customers", "/customers"],
      ["Reviews", "/reviews"],
      ["Build your page", "/start"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Resources", "/resources"],
      ["Contact", "/contact"],
      ["Photo credits", "/credits"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "/legal/privacy"],
      ["Terms", "/legal/terms"],
      ["Cookies", "/legal/cookies"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="pg-foot">
      <div className="container">
        <div className="pg-foot__grid">
          <div className="pg-foot__brand">
            <a href="/" aria-label="Liinks home">
              <Image
                src="/brand/liinks-wordmark.png"
                alt="Liinks"
                width={166}
                height={40}
              />
            </a>
            <p>
              One page for everything you create, sell and share. Build it in a
              minute, then put the link in your bio.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              {column.links.map(([label, href]) => (
                <a key={href + label} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <div className="pg-foot__base">
          <p>© 2026 Liinks. Design study rebuild — not affiliated with Liinks.</p>
          <a href="/customers/creators">Made by creators, for creators</a>
        </div>
      </div>
    </footer>
  );
}

export function InfoPage({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="pg">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <section className="pg-hero">
          <div className="container">
            <p className="pg-hero__eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="pg-hero__lede">{lede}</p>
            <div className="pg-actions">
              <ClaimButton className="pg-btn pg-btn--ink bld-btn--ink">
                Build my page
              </ClaimButton>
              <a className="pg-btn" href="/pricing">
                See pricing
              </a>
            </div>
          </div>
        </section>

        {children}
      </main>

      <SiteFooter />
      <ClaimDialog />
    </div>
  );
}
