import Image from "next/image";
import { HomeHeader } from "@/components/home-header";
import { HomeHandleForm } from "@/components/home-form";
import { HomeEditor } from "@/components/home-editor";
import { HomeSubscribe } from "@/components/home-subscribe";
import { ClaimButton, ClaimDialog } from "@/components/claim";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Chevron,
  FormIcon,
  Globe,
  Instagram,
  LinkChain,
  Monitor,
  Sparkle,
  Spotify,
  Star,
  TikTok,
  XMark,
  YouTube,
} from "@/components/icons";

const WALL = [
  [
    { src: "/hero/goodeeworld.jpg", name: "Goodee World" },
    { src: "/hero/youngfrikanna.jpg", name: "Youngfrikanna" },
    { src: "/hero/masonwattss.jpg", name: "Mason Watts" },
  ],
  [
    { src: "/hero/joythebaker.jpg", name: "Joy the Baker" },
    { src: "/hero/athleticbrewing.jpg", name: "Athletic Brewing" },
    { src: "/hero/her.rosesflorist.jpg", name: "Her Roses Florist" },
  ],
  [
    { src: "/hero/fakear.jpg", name: "Fakear" },
    { src: "/hero/hilarygrant.png", name: "Hilary Grant" },
    { src: "/hero/leahundivided.jpg", name: "Leah Undivided" },
  ],
  [
    { src: "/hero/prixdelausanne.png", name: "Prix de Lausanne" },
    { src: "/hero/lashxarchitect.jpg", name: "Lash x Architect" },
    { src: "/hero/dora.kamau.jpg", name: "Dora Kamau" },
  ],
];

const REVIEWS = [
  {
    quote:
      "We're absolutely thrilled with the product: visual clarity, ease of use, and ability to sort complex information.",
    name: "@outintech",
    role: "VP of Impact @ Out in Tech",
    avatar: "/avatars/outintech.jpg",
  },
  {
    quote:
      "As a keynote speaker, Liinks has simplified connecting with my audience. I've recommended this product to so many of my peers.",
    name: "Katie Ortman Doble",
    role: "Speaker & Author",
    avatar: "/avatars/katiedoble.jpeg",
  },
  {
    quote:
      "A great tool for Instagram's link in bio. I've had this in our company Instagram for years!",
    name: "Travel Pioneers",
    role: "Travel Blog",
    avatar: "/avatars/travelpioneers.jpeg",
  },
  {
    quote:
      "I love Liinks, it only took me a few minutes to build my profile and the UI is amazing.",
    name: "Urban Farmer TV",
    role: "Urban Farmer",
    avatar: "/avatars/urbanfarmertv.png",
  },
  {
    quote:
      "Liinks has been a game-changer for us! It's helped us present our portfolio in a clever, concise, and visually appealing way.",
    name: "Brikk Animation",
    role: "CEO at Brikk Animation",
    avatar: "/avatars/brikk.png",
  },
  {
    quote:
      "I am absolutely loving how easy it is to create what I need for my business.",
    name: "Donika Parker, REALTOR®",
    role: "Real Estate Agent",
    avatar: "/avatars/donika.parker.png",
  },
];

const MADE_WITH = [
  { src: "/hero/goodeeworld.jpg", name: "Goodee World" },
  { src: "/hero/youngfrikanna.jpg", name: "Youngfrikanna" },
  { src: "/hero/joythebaker.jpg", name: "Joy the Baker" },
  { src: "/hero/prixdelausanne.png", name: "Prix de Lausanne" },
  { src: "/hero/hilarygrant.png", name: "Hilary Grant" },
];

const FEATURES = [
  {
    title: "Make it yours",
    body: "Switch themes, layouts, fonts, and blocks until your page looks unmistakably you, no two pages alike.",
  },
  {
    title: "Auto-publish from Instagram",
    body: "New post? Your page updates itself. Your followers always see your latest work, with zero copy-pasting.",
  },
  {
    title: "Group links into folders",
    body: "Tuck related links into tidy, tappable folders so your page stays clean and easy to scan.",
  },
  {
    title: "Grow into a whole site",
    body: "Add tabs and navigation to organize your page into a mini yet mighty website.",
  },
];

const COMPARE_ROWS = [
  ["Folder organization", true, false, ""],
  ["Multi-tab navigation", true, false, ""],
  ["Form blocks", true, false, ""],
  ["Sync posts from Instagram", true, false, ""],
  ["Section spacing control", true, false, ""],
  ["Custom domain", true, false, ""],
  ["Manage multiple profiles", true, true, "Enterprise"],
  ["Custom fonts", true, true, ""],
  ["Background gradients", true, true, ""],
] as const;

const STARTER = [
  "Unlimited blocks and socials",
  "Custom liinks.co URL",
  "Advanced styling & themes",
  "Analytics & integrations",
  "Multi-tab navigation",
  "QR codes",
];

const PRO = [
  "Everything in Starter",
  "Manage multiple profiles",
  "Custom domains",
  "Link directly to tabs",
  "Custom social share previews",
  "Beta features, like AI Chat",
];

const FAQS = [
  {
    q: "What is Liinks?",
    a: "Liinks turns your link in bio into a beautiful mini website. Add links, photos, videos, forms, FAQs, testimonials and your latest Instagram posts, organize them into tabs and folders, and share it all from one link like liinks.co/yourname — or your own domain on Pro.",
  },
  {
    q: "How long does it take to set up?",
    a: "About a minute. Enter your Instagram handle and Liinks pulls in your photo, bio and recent posts to build your first page. You can also start from your website or from scratch, then make it yours with themes, fonts and blocks.",
  },
  {
    q: "Can I switch from Linktree?",
    a: "Yes, and you don't have to start over. Paste your Linktree URL when you sign up and Liinks brings over your links, social icons, photo and bio. Beacons and most other link pages work too.",
  },
  {
    q: "Why isn't there a free plan?",
    a: "Because you're the customer, not the product. You can still build your entire page for free and take as long as you like. When you're ready to go live, every plan starts with a 14-day free trial.",
  },
  {
    q: "How much does Liinks cost?",
    a: "Two plans: Starter at $5/month with all the essentials, and Pro at $12/month, which adds custom domains and multi-profile management. Both include a 14-day free trial.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes. On Pro you can connect a custom domain so your page lives at your own URL instead of liinks.co.",
  },
  {
    q: "Can I manage multiple profiles?",
    a: "Yes. Pro lets you manage multiple profiles from one account, each with its own page. Perfect for agencies, teams, or anyone running more than one brand.",
  },
  {
    q: "What kind of content can I add?",
    a: "Links, images, videos, music embeds, contact forms, text blocks, folders, social icons and more, so you can show your work however you want.",
  },
  {
    q: "Do I get analytics?",
    a: "Yes. Built-in analytics track page views and link clicks, and show you where your audience is coming from.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Absolutely. No contracts, no commitments. Cancel from your account settings whenever you like.",
  },
];

const FOOTER = [
  {
    title: "Product",
    links: [
      ["Editor", "/#features"],
      ["Compare", "/#compare"],
      ["Templates", "/customers/creators"],
      ["FAQ", "/#faq"],
      ["Pricing", "/pricing"],
      ["Reviews", "/reviews"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Resources", "/resources"],
      ["Contact Us", "/contact"],
      ["Free Tools", "/resources"],
      ["Photo credits", "/credits"],
      ["Log In", "/login"],
    ],
  },
  {
    title: "Customers",
    links: [
      ["All customers", "/customers"],
      ["Digital Creators", "/customers/creators"],
      ["Video & Photography", "/customers/creators"],
      ["Apps & Services", "/customers/creators"],
      ["Art & Design", "/customers/creators"],
      ["Music & Performance", "/customers/creators"],
      ["Brands & Commerce", "/customers/creators"],
      ["Fitness & Coaching", "/customers/creators"],
      ["Travel & Real Estate", "/customers/creators"],
      ["Legal", "/legal/privacy"],
    ],
  },
];

function Stars() {
  return (
    <span className="hp-stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((index) => (
        <Star key={index} size={13} />
      ))}
    </span>
  );
}

function PhoneStack() {
  return (
    <div className="hp-wall" aria-hidden="true">
      <span className="hp-wall__glow" />
      <div className="hp-wall__tilt">
        {WALL.map((column, columnIndex) => (
          <div className={`hp-wall__col hp-wall__col--${columnIndex + 1}`} key={columnIndex}>
            {column.map((phone, index) => (
              <figure className="hp-mini" key={phone.src}>
                <Image
                  src={phone.src}
                  alt=""
                  width={520}
                  height={1120}
                  sizes="(max-width: 760px) 40vw, 210px"
                  priority={columnIndex === 0 && index < 2}
                />
                <figcaption>{phone.name}</figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Sphere({ tone = "violet" }: { tone?: "violet" | "aqua" | "rose" }) {
  return <span className={`hp-sphere hp-sphere--${tone}`} aria-hidden="true" />;
}

export default function Home() {
  return (
    <div className="hp">
      <div className="hp-progress" aria-hidden="true" />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <HomeHeader />

      <main id="main">
        <section className="hp-hero" aria-labelledby="hero-title">
          <div className="hp-wrap hp-hero__grid">
            <div className="hp-hero__copy">
              <p className="hp-eyebrow">
                <Sparkle size={13} aria-hidden="true" />
                Made for people with too many links
              </p>

              <h1 id="hero-title" className="hp-h1">
                Everything you drop,
                <br />
                in one <span className="hp-h1__mark">loud</span> link.
              </h1>

              <p className="hp-hero__lede">
                One link for everything you create, sell and share. Photos,
                playlists, new releases and shop links stacked into a page you
                can restyle in seconds. No code, no plugins.
              </p>

              <div className="hp-hero__form">
                <HomeHandleForm inputId="hero-handle" ctaLabel="Build my page" />
              </div>

              <ul className="hp-hero__chips">
                <li>
                  <FormIcon size={13} className="hp-chipicon hp-chipicon--rose" />
                  Drag-and-drop link blocks
                </li>
                <li>
                  <LinkChain size={13} className="hp-chipicon hp-chipicon--amber" />
                  Sell drops, downloads and merch
                </li>
                <li>
                  <Globe size={13} className="hp-chipicon hp-chipicon--sky" />
                  Free plan that stays free
                </li>
              </ul>

              <p className="hp-rating">
                <span className="hp-rating__faces">
                  <Image src="/avatars/katiedoble.jpeg" alt="" width={48} height={48} />
                  <Image src="/avatars/urbanfarmertv.png" alt="" width={48} height={48} />
                  <Image src="/avatars/donika.parker.png" alt="" width={48} height={48} />
                  <Image src="/avatars/travelpioneers.jpeg" alt="" width={48} height={48} />
                  <Image src="/avatars/outintech.jpg" alt="" width={48} height={48} />
                </span>
                <Stars />
                <span>
                  <strong>10,000+</strong> creators &amp; businesses
                </span>
              </p>
            </div>

            <PhoneStack />
          </div>
        </section>

        <section className="hp-sec hp-reviews" id="reviews" aria-labelledby="reviews-title">
          <Sphere tone="violet" />
          <div className="hp-wrap">
            <h2 id="reviews-title" className="hp-h2">
              Built in minutes, loved for years
            </h2>
            <p className="hp-sub">
              Real people, real pages. Tap any review to see their live Liinks page.
            </p>

            <ul className="hp-reviews__grid">
              {REVIEWS.map((review) => (
                <li className="hp-review" key={review.name}>
                  <Stars />
                  <p className="hp-review__quote">{review.quote}</p>
                  <div className="hp-review__who">
                    <Image
                      src={review.avatar}
                      alt=""
                      width={64}
                      height={64}
                      className="hp-review__avatar"
                    />
                    <div>
                      <p className="hp-review__name">{review.name}</p>
                      <p className="hp-review__role">{review.role}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="hp-center">
              <a className="hp-underline" href="/reviews">
                View all reviews
              </a>
            </p>
          </div>
        </section>

        <section className="hp-sec hp-sec--tight" id="customers">
          <div className="hp-wrap">
            <div className="hp-panel hp-panel--sky">
              <h2 className="hp-h2">Made with Liinks</h2>
              <p className="hp-sub">Real pages from real Liinks customers. Tap any to see it live.</p>

              <div className="hp-made__row" role="list">
                {MADE_WITH.map((page) => (
                  <figure className="hp-made" role="listitem" key={page.name}>
                    <a
                      className="hp-made__link"
                      href="/customers/creators"
                      aria-label={`View the ${page.name} page, built with Liinks`}
                    >
                      <Image
                        src={page.src}
                        alt={`${page.name} page built with Liinks`}
                        width={420}
                        height={900}
                        sizes="(max-width: 760px) 62vw, 210px"
                      />
                      <span className="hp-made__veil" aria-hidden="true" />
                    </a>
                    <figcaption className="hp-made__meta">
                      <span>{page.name} on Liinks</span>
                      <a
                        className="hp-made__view"
                        href="/customers/creators"
                        aria-label={`View ${page.name}`}
                      >
                        View
                      </a>
                    </figcaption>
                  </figure>
                ))}
              </div>

              <p className="hp-center">
                <a className="hp-underline" href="/customers/creators">
                  View all customers
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="hp-sec hp-builder" id="features" aria-labelledby="builder-title">
          <div className="hp-wrap hp-builder__grid">
            <div className="hp-builder__lead">
              <a className="hp-builder__eyebrow" href="/start">
                Start building
                <ArrowUpRight size={12} />
              </a>
              <h2 id="builder-title" className="hp-h2 hp-h2--left">
                Edit it live, see it instantly
              </h2>
              <p className="hp-body">
                Design a layout, change a theme, reorder the whole page. Every
                edit shows up the moment you make it, on your laptop or your
                phone. No refresh.
              </p>
              <p className="hp-builder__pills">
                <span className="hp-chip">Live demo</span>
                <span className="hp-chip hp-chip--quiet">
                  <Monitor size={13} /> Try it below
                </span>
              </p>
            </div>
            <div className="hp-builder__art">
              <HomeEditor />
            </div>
          </div>
        </section>

        <section className="hp-sec hp-more">
          <div className="hp-wrap">
            <h2 className="hp-h2">More than a link in bio</h2>
            <p className="hp-sub">
              Customize it, automate it, organize it, and grow it, all from one page.
            </p>

            <div className="hp-more__grid">
              <div className="hp-more__art">
                <span className="hp-more__sphere" aria-hidden="true" />
                <Image
                  src="/art/feature-phone.png"
                  alt="A Liinks page with folders and social icons"
                  width={740}
                  height={850}
                  className="hp-more__phone"
                />
              </div>

              <ul className="hp-more__list">
                {FEATURES.map((feature) => (
                  <li key={feature.title}>
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="hp-sec hp-compare" id="compare">
          <div className="hp-wrap">
            <h2 className="hp-h2">How Liinks compares</h2>
            <p className="hp-sub">
              Liinks comes with block types and customization you won&apos;t find on
              Linktree and other alternatives.
            </p>

            <div className="hp-compare__grid">
              <div className="hp-compare__art">
                <figure>
                  <Image src="/art/stack-liinks.png" alt="" width={265} height={445} />
                  <figcaption>
                    <strong>Liinks</strong>
                    <span>
                      <b>9</b> of 9
                    </span>
                  </figcaption>
                </figure>
                <figure>
                  <Image src="/art/stack-chrome.png" alt="" width={265} height={445} />
                  <figcaption>
                    <strong>Linktree</strong>
                    <span>
                      <b>2</b> of 9
                      <em>+ 1 limited</em>
                    </span>
                  </figcaption>
                </figure>
              </div>

              <div className="hp-compare__table">
                <div className="hp-compare__head" aria-hidden="true">
                  <span />
                  <span>Liinks</span>
                  <span>Linktree</span>
                </div>
                <ul>
                  {COMPARE_ROWS.map(([label, liinks, linktree, note]) => (
                    <li key={label}>
                      <span className="hp-compare__label">{label}</span>
                      <span className="hp-compare__cell">
                        {liinks ? <em className="hp-tick" role="img" aria-label="Included" /> : <em className="hp-tick hp-tick--empty" />}
                      </span>
                      <span className="hp-compare__cell">
                        {note ? (
                          <em className="hp-compare__note">{note}</em>
                        ) : linktree ? (
                          <em className="hp-tick" role="img" aria-label="Included" />
                        ) : (
                          <em className="hp-tick hp-tick--empty" role="img" aria-label="Not included" />
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="hp-compare__actions">
              <ClaimButton className="hp-pill hp-pill--ink">Compare all plans</ClaimButton>
              <a className="hp-underline" href="/pricing">
                See what every plan includes
              </a>
            </div>
          </div>
        </section>

        <section className="hp-sec hp-sec--tight" id="pricing">
          <div className="hp-wrap">
            <div className="hp-panel hp-panel--pink hp-plans">
              <input type="radio" name="billing" id="billing-monthly" className="hp-radio" defaultChecked />
              <input type="radio" name="billing" id="billing-annual" className="hp-radio" />

              <h2 className="hp-h2">Simple, affordable pricing</h2>
              <p className="hp-sub">Build for free. Start a 14-day free trial when you go live.</p>

              <div className="hp-switch hp-switch--billing">
                <label htmlFor="billing-monthly">Monthly</label>
                <label htmlFor="billing-annual">
                  Annual <span>2 months free</span>
                </label>
              </div>

              <div className="hp-plans__grid">
                <article className="hp-plan">
                  <p className="hp-plan__name">Starter</p>
                  <p className="hp-plan__price">
                    <span className="hp-price--monthly">$5</span>
                    <span className="hp-price--annual">$4</span>
                    <small>/month</small>
                  </p>
                  <p className="hp-plan__meta">Includes 1 profile</p>
                  <p className="hp-plan__save">
                    <b>Save $12/year</b> with annual billing
                  </p>
                  <p className="hp-plan__desc">
                    Everything you need to build a beautiful, powerful page.
                  </p>
                  <ul className="hp-plan__list">
                    {STARTER.map((item) => (
                      <li key={item}>
                        <Check size={11} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ClaimButton
                    className="hp-pill hp-pill--ink hp-plan__cta"
                    detail={{ plan: "starter" }}
                  >
                    Try Free For 14 Days
                  </ClaimButton>
                </article>

                <article className="hp-plan">
                  <p className="hp-plan__name">Pro</p>
                  <p className="hp-plan__price">
                    <span className="hp-price--monthly">$12</span>
                    <span className="hp-price--annual">$10</span>
                    <small>+/month</small>
                  </p>
                  <p className="hp-plan__meta">Includes 5 profiles · add packs as you grow</p>
                  <p className="hp-plan__save">
                    <b>Save $24/year</b> with annual billing
                  </p>
                  <p className="hp-plan__desc">
                    For creators and teams managing multiple profiles and brands.
                  </p>
                  <ul className="hp-plan__list">
                    {PRO.map((item) => (
                      <li key={item}>
                        <Check size={11} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ClaimButton
                    className="hp-pill hp-pill--line hp-plan__cta"
                    detail={{ plan: "pro" }}
                  >
                    Try Free For 14 Days
                  </ClaimButton>
                </article>
              </div>

              <p className="hp-center">
                <a className="hp-underline" href="/pricing">
                  Compare all plan features
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="hp-sec hp-faq" aria-labelledby="faq-title">
          <Sphere tone="aqua" />
          <div className="hp-wrap">
            <h2 id="faq-title" className="hp-h2">
              Frequently asked questions
            </h2>
            <p className="hp-sub">
              Everything you need to know. Can&apos;t find an answer? Reach out anytime.
            </p>

            <div className="hp-faq__list">
              {FAQS.map((faq, index) => (
                <details className="hp-faq__item" key={faq.q}>
                  <summary>
                    <span className="hp-faq__num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="hp-faq__q">{faq.q}</span>
                    <Chevron size={14} className="hp-faq__chev" />
                  </summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="hp-sec hp-sec--tight">
          <div className="hp-wrap">
            <div className="hp-panel hp-panel--blue hp-end">
              <span className="hp-end__cut" aria-hidden="true" />
              <h2 className="hp-end__title">Claim your link today</h2>
              <p className="hp-end__kicker">
                One link for everything you create, sell, and share.
                <br />
                Free to build, live in minutes.
              </p>
              <div className="hp-end__form">
                <HomeHandleForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="hp-foot">
        <div className="hp-wrap">
          <div className="hp-foot__card">
            <div className="hp-foot__brand">
              <Image
                src="/brand/liinks-wordmark.png"
                alt="Liinks"
                width={300}
                height={84}
                className="hp-foot__logo"
              />
              <p>Making bio links shine since 2020</p>
              <p>
                Built with love by{" "}
                <a href="/about">Charlie Clark</a>
              </p>
              <p>
                A member of 1% for the Planet <span aria-hidden="true">🌍</span>
              </p>
              <p className="hp-foot__badge">
                <Globe size={13} /> Join the{" "}
                <a className="hp-underline" href="/customers/creators">
                  gallery
                </a>
              </p>
            </div>

            {FOOTER.map((column) => (
              <nav className="hp-foot__col" key={column.title} aria-label={column.title}>
                <h2>{column.title}</h2>
                {column.links.map(([label, href]) => (
                  <a key={label} href={href}>
                    {label}
                  </a>
                ))}
              </nav>
            ))}

            <div className="hp-foot__news">
              <h2>Stay up to date</h2>
              <HomeSubscribe />
              <div className="hp-foot__socials">
                <a href="https://www.instagram.com/liinks.co" aria-label="Instagram">
                  <Instagram size={16} />
                </a>
                <a href="https://www.liinks.co" aria-label="Liinks">
                  <LinkChain size={16} />
                </a>
                <a href="https://www.liinks.co" aria-label="Liinks on X">
                  <XGlyph />
                </a>
              </div>
            </div>
          </div>

          <p className="hp-foot__ai">
            <Sparkle size={14} /> Ask AI about Liinks
          </p>
          <p className="hp-foot__fine">
            © {new Date().getFullYear()} Liinks ·{" "}
            <a href="/credits">Photo credits</a> ·{" "}
            <a href="/legal/privacy">Privacy</a> ·{" "}
            <a href="/legal/terms">Terms</a>
          </p>
        </div>
      </footer>

      <ClaimDialog />
    </div>
  );
}

function XGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M2 1.5h3.6l3.1 4.2 3.8-4.2H15l-5 5.5 5.2 7.5h-3.6L8.1 9.9 4 14.5H1.5l5.5-6.2L2 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
