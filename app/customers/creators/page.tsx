import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ShowcaseGallery } from "@/components/showcase-gallery";
import { ClaimDialog } from "@/components/claim";

export const metadata: Metadata = {
  title: "Digital Creators — Liinks",
  description:
    "Browse our favourite creator pages for inspiration before you create your own.",
};

export default function CreatorsPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />

      <main id="main">
        <ShowcaseGallery />
      </main>

      <footer className="gal-foot">
        <div className="container gal-foot__inner">
          <p>© 2026 Liinks. A design study rebuild — not affiliated with Liinks.</p>
          <nav aria-label="Footer">
            <a href="/">Home</a>
            <a href="/#pricing">Pricing</a>
            <a href="/customers/creators">Creators</a>
            <a href="/credits">Photo credits</a>
          </nav>
        </div>
      </footer>

      <ClaimDialog />
    </>
  );
}
