import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Credits — Liinks",
  description:
    "Photo, artwork and trademark credits for this design study rebuild of the Liinks homepage.",
};

const PHOTOS = [
  {
    file: "creator-lena.jpg",
    photo: "HPphotoretouch",
    href: "https://pixabay.com/photos/woman-fashion-dress-purple-10538161/",
    used: "Hero phone wall and feature blocks",
  },
  {
    file: "creator-theo.jpg",
    photo: "NanduVasudevan",
    href: "https://pixabay.com/photos/portrait-human-man-camera-7942151/",
    used: "Hero phone wall and link blocks",
  },
  {
    file: "creator-maya.jpg",
    photo: "zhuwei06191973",
    href: "https://pixabay.com/photos/woman-elderly-red-clothes-8364265/",
    used: "Hero phone wall",
  },
  {
    file: "shop-flowers.jpg",
    photo: "congerdesign",
    href: "https://pixabay.com/photos/bridal-bouquet-bunch-of-flowers-3323903/",
    used: "Shop blocks in the feature section",
  },
  {
    file: "shop-bakery.jpg",
    photo: "Tikovka1355",
    href: "https://pixabay.com/photos/cookies-food-snack-breakfast-baked-5711139/",
    used: "Shop blocks in the feature section",
  },
  {
    file: "music-studio.jpg",
    photo: "Vilkasss",
    href: "https://pixabay.com/photos/microphone-vintage-retro-music-10495176/",
    used: "Playlist and music blocks",
  },
  {
    file: "merch-tshirt.png",
    photo: "nattyjeff",
    href: "https://pixabay.com/photos/blank-tshirt-male-fashion-top-1886008/",
    used: "Merch block in the phone mockups",
  },
];

export default function CreditsPage() {
  return (
    <main className="credits">
      <div className="container">
        <div className="credits__bar">
          <Link href="/" className="brand" aria-label="Liinks home">
            <Image
              src="/brand/liinks-wordmark.png"
              alt="Liinks"
              width={300}
              height={84}
              className="brand__wordmark"
            />
          </Link>
          <Link href="/" className="credits__back">
            Back to the homepage
            <ArrowRight size={14} />
          </Link>
        </div>

        <header className="credits__head">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" />
            Credits
          </p>
          <h1>Where the pictures come from.</h1>
          <p className="credits__lede">
            This page is a design study rebuild of the Liinks homepage, built to
            show how the layout behaves. All photography is free to use under the
            Pixabay licence; the Liinks name, wordmark and phone artwork belong to
            Liinks.
          </p>
        </header>

        <ul className="credits__list">
          {PHOTOS.map((item) => (
            <li key={item.file} className="credits__item">
              <div className="credits__thumb">
                <Image
                  src={`/stock/${item.file}`}
                  alt={`${item.used} — a photo by ${item.photo} on Pixabay`}
                  fill
                  sizes="(max-width: 620px) 88px, 132px"
                />
              </div>
              <div className="credits__meta">
                <span className="credits__file">{item.file}</span>
                <span className="credits__used">{item.used}</span>
              </div>
              <a
                className="credits__link"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                Photo by {item.photo} on Pixabay
                <ArrowRight size={13} />
              </a>
            </li>
          ))}
        </ul>

        <footer className="credits__foot">
          <p>
            Typefaces: Bricolage Grotesque and Inter, served with Fontsource under
            the SIL Open
            Font License.
          </p>
          <p>
            The original site lives at{" "}
            <a href="https://www.liinks.co/" target="_blank" rel="noreferrer">
              liinks.co
            </a>
            . Nothing here is affiliated with or endorsed by Liinks.
          </p>
        </footer>
      </div>
    </main>
  );
}
