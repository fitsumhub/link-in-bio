import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ShowcaseGallery } from "@/components/showcase-gallery";
import { ClaimDialog } from "@/components/claim";
import { Chevron } from "@/components/icons";

export const metadata: Metadata = {
  title: "Our Customers — Liinks",
  description:
    "Browse our favorite Liinks pages for inspiration. Filter by creators, brands, food, music and more to find what's most relevant to you.",
};

const FAQS = [
  {
    q: "What is Liinks?",
    a: "Liinks turns your link in bio into a beautiful mini website. Add links, photos, videos, forms, FAQs, testimonials, and your latest Instagram posts, organize them into tabs and folders, and share it all from one link like liinks.co/yourname, or your own domain on Pro.",
  },
  {
    q: "How long does it take to set up?",
    a: "About a minute to get started. Enter your Instagram handle and Liinks pulls in your photo, bio, and recent posts to build your first page. You can also start from your website or from scratch. Then make it yours with themes, fonts, and blocks, and go live whenever you're ready.",
  },
  {
    q: "Can I switch from Linktree?",
    a: "Yes, and you don't have to start over. Paste your Linktree URL when you sign up and Liinks brings over your links, social icons, photo, and bio. Beacons and most other link pages work too. Look it over, tweak anything you like, then swap the link in your bio when you go live.",
  },
  {
    q: "Why isn't there a free plan?",
    a: "Because you're the customer, not the product. Free tiers get paid for somehow, usually with ads, data, or constant upsells, and we'd rather keep your page clean and work for you. You can still build your entire page for free and take as long as you like. When you're ready to go live, every plan starts with a 14-day free trial.",
  },
  {
    q: "How much does Liinks cost?",
    a: "Liinks offers two plans: Starter at $5/mo with all the essentials, and Pro at $12/mo which adds custom domains and multi-profile management. Both plans include a 14-day free trial.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes! With the Pro plan, you can connect a custom domain so your page lives at your own URL instead of liinks.co.",
  },
  {
    q: "Can I manage multiple profiles?",
    a: "Yes. The Pro plan lets you manage multiple profiles from a single account, each with its own page. Perfect for agencies, teams, or anyone running more than one brand.",
  },
  {
    q: "What kind of content can I add?",
    a: "Links, images, videos, music embeds, contact forms, text blocks, folders, social icons, and more. Liinks supports a wide variety of block types so you can showcase your work however you want.",
  },
  {
    q: "Do I get analytics?",
    a: "Yes. Liinks includes built-in analytics so you can track page views, link clicks, and see where your audience is coming from.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely. There are no contracts or commitments. You can cancel your subscription at any time from your account settings.",
  },
];

export default function CustomersPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <ShowcaseGallery
          defaultCategory="all"
          heading="Our Customers"
          subtitle="Browse our favorite pages for inspiration. Filter to find what's most relevant to you."
        />

        <section className="cus-faq" aria-labelledby="cus-faq-title">
          <div className="container">
            <h2 id="cus-faq-title">Frequently asked questions</h2>
            <div className="cus-faq__list">
              {FAQS.map((faq, index) => (
                <details className="cus-faq__item" key={faq.q}>
                  <summary>
                    <span className="cus-faq__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="cus-faq__q">{faq.q}</span>
                    <Chevron size={14} className="cus-faq__chev" />
                  </summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="gal-foot">
        <div className="container gal-foot__inner">
          <p>© 2026 Liinks. A design study rebuild — not affiliated with Liinks.</p>
          <nav aria-label="Footer">
            <a href="/">Home</a>
            <a href="/#pricing">Pricing</a>
            <a href="/customers/creators">Creators</a>
            <a href="/customers/creators">Templates</a>
            <a href="/credits">Photo credits</a>
          </nav>
        </div>
      </footer>

      <ClaimDialog />
    </>
  );
}
