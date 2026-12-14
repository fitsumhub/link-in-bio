import type { Metadata } from "next";
import Image from "next/image";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Reviews — Liinks",
  description:
    "What creators, speakers, studios and shops say about building their pages with Liinks.",
};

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
  {
    quote:
      "Fast to build, beautiful by default. Clients ask what we used for our page every time we share it.",
    name: "Fake AR Studio",
    role: "Design studio",
    avatar: "/hero/fakear.jpg",
  },
  {
    quote:
      "Our tasting room bookings doubled after we moved the menu and the booking link onto one page.",
    name: "Athletic Brewing",
    role: "Brewery taproom",
    avatar: "/hero/athleticbrewing.jpg",
  },
  {
    quote:
      "One link for the drop, the lookbook and the newsletter. It just works on a phone.",
    name: "Dora Kamau",
    role: "Artist & facilitator",
    avatar: "/hero/dora.kamau.jpg",
  },
];

export default function ReviewsPage() {
  return (
    <InfoPage
      eyebrow="Reviews"
      title="People with too many links."
      lede="Speakers, studios, breweries and creators use one Liinks page to hold the whole list. Here is what they say about it, in their own words."
    >
      <section className="pg-sec" aria-labelledby="reviews-title">
        <div className="container">
          <div className="pg-sec__head">
            <h2 id="reviews-title">
              Rated 4.8 out of 5 by 1,200+ creators
            </h2>
            <p>
              Reviews are collected from customers who opted in. Names and roles
              are shown as the customer wrote them.
            </p>
          </div>

          <div className="pg-quotes">
            {REVIEWS.map((review) => (
              <figure className="pg-quote" key={review.name}>
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <Image
                    src={review.avatar}
                    alt=""
                    width={44}
                    height={44}
                    sizes="44px"
                  />
                  <span>
                    <strong>{review.name}</strong>
                    <span>{review.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </InfoPage>
  );
}
