import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InfoPage } from "@/components/info-page";

type Doc = {
  title: string;
  lede: string;
  updated: string;
  sections: Array<{ heading: string; body: string[]; list?: string[] }>;
};

const DOCS: Record<string, Doc> = {
  privacy: {
    title: "Privacy",
    lede: "What this design study stores, where it is stored, and what never leaves your browser.",
    updated: "11 December 2026",
    sections: [
      {
        heading: "What we store",
        body: [
          "This rebuild has no account server and no analytics service. The page you build, the handle you claim and the theme you choose are saved in your own browser under the key liinks.pages.v1. A draft you are still editing sits under liinks.draft.v1.",
          "If you sign in, submit the contact form or join the newsletter, the details you type are also kept only in this browser. Nothing is transmitted anywhere.",
        ],
      },
      {
        heading: "Cookies",
        body: [
          "The site sets no marketing or analytics cookies. Browser storage is used only for the page builder, so clearing site data deletes the pages you built.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You can delete everything this site stored at any time by clearing site data for this domain in your browser settings. Because nothing is sent to a server, there is no copy to request or erase elsewhere.",
        ],
      },
      {
        heading: "Contact",
        body: [
          "Questions about this page can go through the contact form. It saves your message locally and shows you what a real support reply would look like.",
        ],
        list: [
          "No data is sold or shared, because no data leaves the device.",
          "No third-party trackers, pixels or advertising scripts are loaded.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms",
    lede: "The short agreement for using this page builder, written so it can be read once.",
    updated: "11 December 2026",
    sections: [
      {
        heading: "What this site is",
        body: [
          "This is a design rebuild of the Liinks link-in-bio product, made as a study. It is not operated by Liinks and has no billing, no account server and no published pages outside your own browser.",
          "The builder, the templates and the example pages are here so the product can be used end to end: claim a handle, style a page, add links and open the result at /p/your-handle.",
        ],
      },
      {
        heading: "Your page",
        body: [
          "Anything you add is yours. You are responsible for the links you include and for having the right to the images and text you use.",
        ],
        list: [
          "Do not use a handle that belongs to someone else.",
          "Do not publish content that is illegal, hateful or designed to deceive.",
          "Handles listed as reserved (liinks, admin, support, help, login, api and similar) stay reserved.",
        ],
      },
      {
        heading: "Plans and payment",
        body: [
          "Prices shown on the pricing page ($5 Starter, $12 Pro, with annual discounts) describe the real product. No payment is taken here and no trial starts.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "The page can change while the study continues. Any breaking change to stored pages will be handled by reading older drafts safely or asking you to start again.",
        ],
      },
    ],
  },
  cookies: {
    title: "Cookies",
    lede: "There are none to accept. Here is exactly what the site keeps in your browser instead.",
    updated: "11 December 2026",
    sections: [
      {
        heading: "No cookie banner, because no cookies",
        body: [
          "This site does not set cookies for advertising, analytics or cross-site tracking, so there is nothing to consent to.",
        ],
      },
      {
        heading: "Local storage keys",
        body: [
          "Three keys are used, all on this device and all readable only by this site:",
        ],
        list: [
          "liinks.pages.v1 — the pages you built and published, by handle.",
          "liinks.draft.v1 — the page you are still editing in the builder.",
          "liinks.newsletter.v1 and liinks.message.v1 — the email you subscribed with and the last message you sent.",
        ],
      },
      {
        heading: "Removing them",
        body: [
          "Clearing site data for this domain removes all of the above. Your pages will be gone from this browser, so copy anything you want to keep first.",
        ],
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(DOCS).map((doc) => ({ doc }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ doc: string }>;
}): Promise<Metadata> {
  const { doc } = await params;
  const entry = DOCS[doc];
  if (!entry) return { title: "Not found — Liinks" };
  return {
    title: `${entry.title} — Liinks`,
    description: entry.lede,
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ doc: string }>;
}) {
  const { doc } = await params;
  const entry = DOCS[doc];
  if (!entry) notFound();

  return (
    <InfoPage eyebrow="Legal" title={entry.title} lede={entry.lede}>
      <section className="pg-sec">
        <div className="container">
          <div className="pg-prose">
            <p className="pg-hint">Last updated {entry.updated}</p>
            {entry.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div className="pg-actions">
            <a className="pg-btn" href="/legal/privacy">
              Privacy
            </a>
            <a className="pg-btn" href="/legal/terms">
              Terms
            </a>
            <a className="pg-btn" href="/legal/cookies">
              Cookies
            </a>
          </div>
        </div>
      </section>
    </InfoPage>
  );
}
