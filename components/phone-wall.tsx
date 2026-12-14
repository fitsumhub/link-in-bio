import Image from "next/image";
import {
  ArrowUpRight,
  Instagram,
  LinkChain,
  Spotify,
  TikTok,
  YouTube,
} from "./icons";

type MiniCardProps = {
  theme: string;
  image: string;
  name: string;
  handle: string;
  links: string[];
  avatarPosition?: string;
  imagePosition?: string;
};

function MiniCard({
  theme,
  image,
  name,
  handle,
  links,
  avatarPosition = "50% 30%",
  imagePosition = "50% 35%",
}: MiniCardProps) {
  return (
    <article className={`mini ${theme}`}>
      <div className="mini__photo">
        <Image
          src={image}
          alt=""
          fill
          sizes="180px"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      <div className="mini__avatar">
        <Image
          src={image}
          alt=""
          width={72}
          height={72}
          style={{ objectPosition: avatarPosition }}
        />
      </div>
      <p className="mini__name">{name}</p>
      <p className="mini__handle">{handle}</p>
      <div className="mini__links">
        {links.map((link) => (
          <span className="mini__link" key={link}>
            {link}
            <ArrowUpRight size={9} />
          </span>
        ))}
      </div>
      <div className="mini__socials" aria-hidden="true">
        <Instagram size={11} />
        <TikTok size={11} />
        <YouTube size={11} />
        <Spotify size={11} />
      </div>
    </article>
  );
}

function NoticeCard({
  tone,
  label,
  rows,
}: {
  tone: string;
  label: string;
  rows: { icon: string; title: string; meta: string }[];
}) {
  return (
    <article className={`mini mini--notice ${tone}`}>
      <div className="notice__head">
        <span>{label}</span>
        <strong>9:34</strong>
      </div>
      <div className="notice__rows">
        {rows.map((row) => (
          <div className="notice__row" key={row.title}>
            <span className="notice__icon" aria-hidden="true">
              {row.icon}
            </span>
            <span>
              <strong>{row.title}</strong>
              <small>{row.meta}</small>
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

export function PhoneWall() {
  return (
    <div className="wall" aria-hidden="true">
      <span className="wall__sticker">
        <LinkChain size={15} />
        60+ themes
      </span>
      <div className="wall__tilt">
        <div className="wall-col wall-col--one">
          <MiniCard
            theme="mini--lilac"
            image="/stock/creator-lena.jpg"
            imagePosition="50% 28%"
            avatarPosition="50% 18%"
            name="Lena Park"
            handle="@lenapark"
            links={["New drop: Studio 04", "Read the journal", "Shop prints"]}
          />
          <MiniCard
            theme="mini--cream"
            image="/stock/shop-bakery.jpg"
            imagePosition="50% 55%"
            avatarPosition="50% 50%"
            name="Butter & Rye"
            handle="@butterandrye"
            links={["Order Friday's batch", "See the menu", "Book a cake"]}
          />
          <NoticeCard
            tone="notice--pink"
            label="Friday, 11 December"
            rows={[
              {
                icon: "✦",
                title: "New order request",
                meta: "Anniversary box · delivered Friday",
              },
              {
                icon: "✧",
                title: "New contact",
                meta: "Sam signed up via Get 10% off",
              },
            ]}
          />
        </div>

        <div className="wall-col wall-col--two">
          <NoticeCard
            tone="notice--sunset"
            label="Friday, 11 December"
            rows={[
              {
                icon: "✦",
                title: "New booking request",
                meta: "Bridal trial on the 14th, 10am",
              },
              {
                icon: "✧",
                title: "New lead",
                meta: "Thinking of selling. What's my home worth?",
              },
            ]}
          />
          <MiniCard
            theme="mini--ink"
            image="/stock/creator-theo.jpg"
            imagePosition="50% 38%"
            avatarPosition="50% 30%"
            name="Theo Marsh"
            handle="@theomarsh"
            links={["Book a shoot", "Latest film: Northline", "Print shop"]}
          />
          <MiniCard
            theme="mini--mint"
            image="/stock/shop-flowers.jpg"
            imagePosition="50% 50%"
            avatarPosition="50% 50%"
            name="Fern & Stem"
            handle="@fernandstem"
            links={["Mother's Day preorder", "Flower workshops", "Visit the studio"]}
          />
        </div>

        <div className="wall-col wall-col--three">
          <MiniCard
            theme="mini--peach"
            image="/stock/merch-tshirt.png"
            imagePosition="50% 30%"
            avatarPosition="50% 50%"
            name="Studio Good"
            handle="@studiogood"
            links={["Drop 004 hoodie — $58", "Size guide", "Join the mailing list"]}
          />
          <MiniCard
            theme="mini--blue"
            image="/stock/music-studio.jpg"
            imagePosition="50% 58%"
            avatarPosition="50% 50%"
            name="Rue Alvarez"
            handle="@ruealvarez"
            links={["Presave 'Night Bus'", "Tour dates", "Merch table"]}
          />
          <NoticeCard
            tone="notice--lilac"
            label="Your week on Liinks"
            rows={[
              {
                icon: "↗",
                title: "4,102 views",
                meta: "312 clicks · 86 new subscribers",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
