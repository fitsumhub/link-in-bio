"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Camera, Check, Globe, Sparkle } from "./icons";
import { ClaimButton } from "./claim";

type Category = {
  id: string;
  label: string;
  icon: ReactNode;
};

type Page = {
  name: string;
  handle: string;
  category: string;
  cover: string;
  avatar: string;
  bio: string;
  links: string[];
  bg: string;
  ink: string;
  panel: string;
};

const CATEGORIES: Category[] = [
  { id: "all", label: "All", icon: <Globe size={13} /> },
  { id: "creators", label: "Digital Creators", icon: <Sparkle size={13} /> },
  { id: "photo", label: "Video & Photography", icon: <Camera size={13} /> },
  { id: "apps", label: "Apps & Services", icon: <Check size={13} /> },
  { id: "art", label: "Art & Design", icon: <Sparkle size={13} /> },
  { id: "music", label: "Music & Performance", icon: <Sparkle size={13} /> },
  { id: "commerce", label: "Brands & Commerce", icon: <Check size={13} /> },
  { id: "communities", label: "Communities", icon: <Globe size={13} /> },
  { id: "fitness", label: "Fitness & Coaching", icon: <Check size={13} /> },
  { id: "travel", label: "Travel & Real Estate", icon: <Globe size={13} /> },
  { id: "fashion", label: "Fashion & Beauty", icon: <Sparkle size={13} /> },
  { id: "food", label: "Food & Drink", icon: <Check size={13} /> },
  { id: "tech", label: "Tech & Gaming", icon: <Camera size={13} /> },
  { id: "influencers", label: "Influencers & Bloggers", icon: <Sparkle size={13} /> },
];

const PAGES: Page[] = [
  {
    name: "Build it Bigger",
    handle: "builditbigger",
    category: "commerce",
    cover: "/stock/merch-tshirt.png",
    avatar: "/avatars/brikk.png",
    bio: "Building the world's largest 3D printed Toy Brick Titanic.",
    links: ["Build it Bigger Campaign", "The store", "Watch the build"],
    bg: "#2a0b12",
    ink: "#ffdfd4",
    panel: "#4a1a24",
  },
  {
    name: "Basheer Jones",
    handle: "basheerjones",
    category: "communities",
    cover: "/hero/mark.jpg",
    avatar: "/avatars/outintech.jpg",
    bio: "Advocate and community leader bringing people together.",
    links: ["The Drew Martin Brief", "Community fund", "Book a talk"],
    bg: "#f6f5f1",
    ink: "#14110f",
    panel: "#ebe8e0",
  },
  {
    name: "The Joy of Cheok",
    handle: "cheok",
    category: "creators",
    cover: "/stock/shop-bakery.jpg",
    avatar: "/avatars/tracysaundersmakeup.png",
    bio: "Paintings, prints and small ceramics, made slowly.",
    links: ["New collection", "Shop prints", "Studio visits"],
    bg: "#fdf3cf",
    ink: "#2b2416",
    panel: "#ffe9a8",
  },
  {
    name: "Allie",
    handle: "alliemade",
    category: "fashion",
    cover: "/hero/her.rosesflorist.jpg",
    avatar: "/avatars/katiedoble.jpeg",
    bio: "Neutral layers, soft tailoring and the odd good bag.",
    links: ["Shop the look", "Style guide", "Weekly edit"],
    bg: "#f3eee7",
    ink: "#2a241d",
    panel: "#e6ded2",
  },
  {
    name: "Fern & Stem",
    handle: "fernandstem",
    category: "food",
    cover: "/stock/shop-flowers.jpg",
    avatar: "/avatars/travelpioneers.jpeg",
    bio: "Seasonal flowers, arranged the way the garden gives them.",
    links: ["Mother's Day preorder", "Workshops", "The stem club"],
    bg: "#e6f2e0",
    ink: "#1e2c1a",
    panel: "#cfe6c4",
  },
  {
    name: "Rue Alvarez",
    handle: "ruealvarez",
    category: "music",
    cover: "/hero/fakear.jpg",
    avatar: "/avatars/donika.parker.png",
    bio: "New record out now. Tour dates and presaves below.",
    links: ["Presave 'Night Bus'", "Tour dates", "Merch"],
    bg: "#1638d8",
    ink: "#f3f5ff",
    panel: "#2b4bff",
  },
  {
    name: "Studio Good",
    handle: "studiogood",
    category: "commerce",
    cover: "/stock/merch-tshirt.png",
    avatar: "/avatars/brikk.png",
    bio: "Small batch goods for people who read the label.",
    links: ["Drop 004 hoodie", "Size guide", "Join the mailing list"],
    bg: "#ffd7c2",
    ink: "#2b1a12",
    panel: "#ffc0a2",
  },
  {
    name: "The Maker",
    handle: "themakermakes",
    category: "art",
    cover: "/art/builder.png",
    avatar: "/avatars/danfleyshman.jpeg",
    bio: "Furniture, tools and a very messy workshop.",
    links: ["Commission a piece", "Process notes", "Tool list"],
    bg: "#ddd2ff",
    ink: "#221a35",
    panel: "#c9baff",
  },
  {
    name: "Juniper Lane",
    handle: "juniperlane",
    category: "food",
    cover: "/stock/shop-bakery.jpg",
    avatar: "/avatars/tracysaundersmakeup.png",
    bio: "A bakery that opens at six and sells out by ten.",
    links: ["Order Friday's bake", "See the menu", "Book a cake"],
    bg: "#fff7e6",
    ink: "#241d12",
    panel: "#f3e6cf",
  },
  {
    name: "Lena Park",
    handle: "lenapark",
    category: "creators",
    cover: "/stock/creator-lena.jpg",
    avatar: "/avatars/katiedoble.jpeg",
    bio: "Photographer and sometimes film shooter in Seoul.",
    links: ["New drop: Studio 04", "Read the journal", "Shop prints"],
    bg: "#efe6ff",
    ink: "#1f1730",
    panel: "#ddcffb",
  },
  {
    name: "Theo Marsh",
    handle: "theomarsh",
    category: "photo",
    cover: "/stock/creator-theo.jpg",
    avatar: "/avatars/danfleyshman.jpeg",
    bio: "Films about the sea, and the people who work it.",
    links: ["Book a shoot", "Latest film: Northline", "Print shop"],
    bg: "#101418",
    ink: "#e9e4da",
    panel: "#242b33",
  },
  {
    name: "Butter & Rye",
    handle: "butterandrye",
    category: "food",
    cover: "/stock/shop-bakery.jpg",
    avatar: "/avatars/tracysaundersmakeup.png",
    bio: "Laminated everything. Croissants with a cult following.",
    links: ["Order Friday's batch", "See the menu", "Book a class"],
    bg: "#f8f5ef",
    ink: "#241d12",
    panel: "#e9e2d5",
  },
  {
    name: "Athletic Brewing",
    handle: "athleticbrewing",
    category: "commerce",
    cover: "/hero/athleticbrewing.jpg",
    avatar: "/avatars/brikk.png",
    bio: "Non-alcoholic beer brewed for people who still want one.",
    links: ["Find a stockist", "New release", "Brewery tour"],
    bg: "#14110f",
    ink: "#fff3dc",
    panel: "#2a231c",
  },
  {
    name: "Dora Kamau",
    handle: "dorakamau",
    category: "fitness",
    cover: "/hero/dora.kamau.jpg",
    avatar: "/avatars/donika.parker.png",
    bio: "Meditation teacher and breathwork guide.",
    links: ["Join Sunday's session", "1:1 coaching", "Free audio pack"],
    bg: "#d8efe4",
    ink: "#152a22",
    panel: "#bfe3d2",
  },
  {
    name: "Travel Pioneers",
    handle: "travelpioneers",
    category: "travel",
    cover: "/hero/prixdelausanne.png",
    avatar: "/avatars/travelpioneers.jpeg",
    bio: "Slow trips, small hotels, long train rides.",
    links: ["The Japan route", "Hotel map", "Pack with me"],
    bg: "#e8eef7",
    ink: "#17202c",
    panel: "#d2ddeb",
  },
  {
    name: "Prix de Lausanne",
    handle: "prixdelausanne",
    category: "music",
    cover: "/hero/prixdelausanne.png",
    avatar: "/avatars/danfleyshman.jpeg",
    bio: "The ballet competition that starts careers.",
    links: ["Watch 2026 finals", "Meet the dancers", "Tickets"],
    bg: "#f7efe6",
    ink: "#2a2117",
    panel: "#e6d8c6",
  },
  {
    name: "Alexis Jackson",
    handle: "alexisrjackson",
    category: "creators",
    cover: "/hero/alexisrjackson.jpg",
    avatar: "/avatars/donika.parker.png",
    bio: "Stylist. Words for hire. Currently in London.",
    links: ["Portfolio", "Book me", "Newsletter"],
    bg: "#fff3f7",
    ink: "#2b1620",
    panel: "#ffdbe8",
  },
  {
    name: "Lash x Architect",
    handle: "lashxarchitect",
    category: "fashion",
    cover: "/hero/lashxarchitect.jpg",
    avatar: "/avatars/donika.parker.png",
    bio: "Lashes, brows and a waitlist that is worth it.",
    links: ["Book an appointment", "Aftercare", "Gift cards"],
    bg: "#f6e9e2",
    ink: "#2a1d16",
    panel: "#ecd6c9",
  },
  {
    name: "Goodee World",
    handle: "goodeeworld",
    category: "art",
    cover: "/hero/goodeeworld.jpg",
    avatar: "/avatars/outintech.jpg",
    bio: "Design objects with a lighter footprint.",
    links: ["Shop the edit", "Our makers", "Journal"],
    bg: "#e7e2d4",
    ink: "#23231a",
    panel: "#d8d1be",
  },
  {
    name: "Kernel",
    handle: "kernelapp",
    category: "apps",
    cover: "/art/stack-liinks.png",
    avatar: "/avatars/outintech.jpg",
    bio: "A tiny app that keeps your week honest.",
    links: ["Download for iOS", "Changelog", "Support"],
    bg: "#1a1d2b",
    ink: "#e7e9f7",
    panel: "#2a2e42",
  },
  {
    name: "Nope Studio",
    handle: "nopestudio",
    category: "apps",
    cover: "/art/builder-phone.png",
    avatar: "/avatars/brikk.png",
    bio: "Brand, web and product design for small teams.",
    links: ["Start a project", "Selected work", "Day rates"],
    bg: "#f2f0ea",
    ink: "#14110f",
    panel: "#e2ded4",
  },
  {
    name: "Sable",
    handle: "sablegame",
    category: "tech",
    cover: "/art/stack-chrome.png",
    avatar: "/avatars/danfleyshman.jpeg",
    bio: "An indie game about a city that forgets you.",
    links: ["Wishlist on Steam", "Devlog", "Discord"],
    bg: "#101820",
    ink: "#dff3ff",
    panel: "#1d2b38",
  },
  {
    name: "Urban Farmer TV",
    handle: "urbanfarmertv",
    category: "influencers",
    cover: "/hero/urbanfarmertv.jpg",
    avatar: "/avatars/urbanfarmertv.png",
    bio: "Growing food on rooftops, one episode at a time.",
    links: ["Watch the series", "Seed shop", "Rooftop tours"],
    bg: "#e3f0d8",
    ink: "#1c2a15",
    panel: "#cde4bb",
  },
  {
    name: "Mason Watts",
    handle: "masonwattss",
    category: "photo",
    cover: "/hero/masonwattss.jpg",
    avatar: "/avatars/danfleyshman.jpeg",
    bio: "Editorial and portrait photography, based in Leeds.",
    links: ["Recent work", "Rates", "Email me"],
    bg: "#f4f1ec",
    ink: "#191713",
    panel: "#e5e0d6",
  },
  {
    name: "Young Fri Kanna",
    handle: "youngfrikanna",
    category: "music",
    cover: "/hero/youngfrikanna.jpg",
    avatar: "/avatars/donika.parker.png",
    bio: "Rap, records and the occasional radio show.",
    links: ["Listen to the EP", "Tour", "Vinyl"],
    bg: "#f0e6ff",
    ink: "#211531",
    panel: "#dcc8ff",
  },
  {
    name: "Maya Okafor",
    handle: "mayaokafor",
    category: "creators",
    cover: "/stock/creator-maya.jpg",
    avatar: "/avatars/donika.parker.png",
    bio: "Writing about food, family and the spaces between.",
    links: ["Read the latest essay", "Archive", "Say hello"],
    bg: "#fdf0e6",
    ink: "#2a1f16",
    panel: "#f7dfca",
  },
  {
    name: "Hilary Grant",
    handle: "hilarygrant",
    category: "art",
    cover: "/hero/hilarygrant.png",
    avatar: "/avatars/katiedoble.jpeg",
    bio: "Knitted colourwork and the patterns behind it.",
    links: ["Shop patterns", "Ravelry", "Workshops"],
    bg: "#e4ecf7",
    ink: "#182231",
    panel: "#cfdcee",
  },
  {
    name: "Leah Undivided",
    handle: "leahundivided",
    category: "influencers",
    cover: "/hero/leahundivided.jpg",
    avatar: "/avatars/katiedoble.jpeg",
    bio: "Slow fashion, secondhand finds and honest reviews.",
    links: ["Shop my closet", "Watch the haul", "Newsletter"],
    bg: "#f6eee4",
    ink: "#241d15",
    panel: "#ece0d2",
  },
  {
    name: "Mark Ruiz",
    handle: "markruiz",
    category: "creators",
    cover: "/hero/mark.jpg",
    avatar: "/avatars/danfleyshman.jpeg",
    bio: "Documenting the blocks, the barbers and the block parties.",
    links: ["Latest series", "Print shop", "Book a story"],
    bg: "#eef2f8",
    ink: "#17202c",
    panel: "#dbe3ef",
  },
  {
    name: "Joy the Baker",
    handle: "joythebaker",
    category: "creators",
    cover: "/hero/joythebaker.jpg",
    avatar: "/avatars/tracysaundersmakeup.png",
    bio: "Baking, writing and a podcast about both.",
    links: ["Read the blog", "Listen to the show", "Baking 101"],
    bg: "#fff6e2",
    ink: "#2a2113",
    panel: "#f7e6c4",
  },
  {
    name: "Donika Parker",
    handle: "donikaparker",
    category: "creators",
    cover: "/hero/dora.kamau.jpg",
    avatar: "/avatars/donika.parker.png",
    bio: "Words, pictures and the occasional long walk.",
    links: ["Portfolio", "The newsletter", "Say hello"],
    bg: "#f2ecff",
    ink: "#221a33",
    panel: "#e0d3fb",
  },
  {
    name: "Katie Doble",
    handle: "katiedoble",
    category: "creators",
    cover: "/hero/goodeeworld.jpg",
    avatar: "/avatars/katiedoble.jpeg",
    bio: "Interiors, small objects and a very tidy shelf.",
    links: ["Shop the shelf", "Home tour", "Press"],
    bg: "#f3f0e8",
    ink: "#1d1b14",
    panel: "#e4dfd1",
  },
  {
    name: "Her Roses Florist",
    handle: "herroses",
    category: "creators",
    cover: "/hero/her.rosesflorist.jpg",
    avatar: "/avatars/travelpioneers.jpeg",
    bio: "Flowers for the people, delivered on a bike.",
    links: ["Order a bunch", "Weddings", "Weekly stems"],
    bg: "#fdeef2",
    ink: "#2b1620",
    panel: "#f8d9e3",
  },
  {
    name: "Tracy Saunders",
    handle: "tracysaunders",
    category: "creators",
    cover: "/hero/lashxarchitect.jpg",
    avatar: "/avatars/tracysaundersmakeup.png",
    bio: "Makeup artist. Tutorials without the filter.",
    links: ["Book a lesson", "Kit list", "Watch on YouTube"],
    bg: "#f5e9e2",
    ink: "#2a1c15",
    panel: "#e9d4c6",
  },
  {
    name: "Fakear",
    handle: "fakear",
    category: "music",
    cover: "/hero/fakear.jpg",
    avatar: "/avatars/donika.parker.png",
    bio: "Producer. New album out on the 14th.",
    links: ["Stream the album", "Tour dates", "Sample pack"],
    bg: "#12161b",
    ink: "#e8eef4",
    panel: "#232b34",
  },
  {
    name: "Nia Cole",
    handle: "niacole",
    category: "creators",
    cover: "/stock/creator-maya.jpg",
    avatar: "/avatars/outintech.jpg",
    bio: "Ceramics, colour and whatever is on the wheel today.",
    links: ["Shop the kiln", "Studio diary", "Workshops"],
    bg: "#fdeee6",
    ink: "#2b1c14",
    panel: "#f8d8c6",
  },
  {
    name: "Owen Fields",
    handle: "owenfields",
    category: "creators",
    cover: "/stock/music-studio.jpg",
    avatar: "/avatars/danfleyshman.jpeg",
    bio: "Recording other people's records since 2011.",
    links: ["Book studio time", "Gear list", "Listen"],
    bg: "#e8eae4",
    ink: "#1b1d18",
    panel: "#d6d9d0",
  },
];

const cardVars = (page: Page): CSSProperties =>
  ({
    "--card-bg": page.bg,
    "--card-ink": page.ink,
    "--card-panel": page.panel,
  }) as CSSProperties;

export function ShowcaseGallery({
  defaultCategory = "creators",
  heading,
  subtitle,
}: {
  defaultCategory?: string;
  heading?: string;
  subtitle?: string;
} = {}) {
  const [active, setActive] = useState(defaultCategory);

  const category = CATEGORIES.find((item) => item.id === active) ?? CATEGORIES[0];
  const pages = PAGES.filter(
    (page) => active === "all" || page.category === active,
  );
  const title = heading ?? (active === "all" ? "All pages" : category.label);
  const subject = active === "all" ? "creator" : category.label;

  return (
    <div className="gal">
      <section className="gal__hero">
        <div className="container gal__hero-inner">
          <ClaimButton className="gal__pill">
            Create your own
            <ArrowUpRight size={13} />
          </ClaimButton>
          <h1>{title}</h1>
          <p>
            {subtitle ?? (
              <>
                Browse our favourite {subject} pages for inspiration before you
                create your own.
              </>
            )}
          </p>
        </div>
      </section>

      <div className="container">
        <div className="gal__chips" role="group" aria-label="Page categories">
          {CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`gal__chip${item.id === active ? " is-active" : ""}`}
              aria-pressed={item.id === active}
              onClick={() => setActive(item.id)}
            >
              <span className="gal__chip-icon" aria-hidden="true">
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </div>

        <div className="gal__grid" aria-live="polite">
          {pages.map((page, index) => (
            <article className="gcard" key={page.handle} style={cardVars(page)}>
              <span className="gcard__badge" aria-hidden="true">
                <Sparkle size={11} />
              </span>
              <span className="gcard__share" aria-hidden="true">
                <ArrowUpRight size={11} />
              </span>
              <div className="gcard__cover">
                <Image
                  src={page.cover}
                  alt=""
                  fill
                  priority={index < 4}
                  sizes="(max-width: 620px) 45vw, (max-width: 900px) 30vw, 250px"
                />
              </div>
              <div className="gcard__avatar">
                <Image src={page.avatar} alt="" width={96} height={96} />
              </div>
              <h2 className="gcard__name">{page.name}</h2>
              <p className="gcard__handle">@{page.handle}</p>
              <p className="gcard__bio">{page.bio}</p>
              <div className="gcard__links">
                {page.links.map((link) => (
                  <span className="gcard__link" key={link}>
                    <span className="gcard__link-text">{link}</span>
                    <ArrowUpRight size={8} />
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
