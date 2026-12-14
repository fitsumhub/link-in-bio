import Image from "next/image";

const COLUMNS = [
  {
    speed: "74s",
    delay: "-18s",
    images: [
      { src: "/hero/alexisrjackson.jpg", alt: "" },
      { src: "/hero/fakear.jpg", alt: "" },
      { src: "/hero/joythebaker.jpg", alt: "" },
      { src: "/hero/lashxarchitect.jpg", alt: "" },
    ],
  },
  {
    speed: "88s",
    delay: "-41s",
    images: [
      { src: "/hero/athleticbrewing.jpg", alt: "" },
      { src: "/hero/goodeeworld.jpg", alt: "" },
      { src: "/hero/leahundivided.jpg", alt: "" },
      { src: "/hero/tracysaundersmakeup.png", alt: "" },
    ],
  },
  {
    speed: "80s",
    delay: "-9s",
    images: [
      { src: "/hero/dora.kamau.jpg", alt: "" },
      { src: "/hero/her.rosesflorist.jpg", alt: "" },
      { src: "/hero/brikk.png", alt: "" },
      { src: "/hero/danfleyshman.jpeg", alt: "" },
    ],
  },
  {
    speed: "94s",
    delay: "-33s",
    images: [
      { src: "/hero/hilarygrant.png", alt: "" },
      { src: "/hero/donika.parker.png", alt: "" },
      { src: "/hero/katiedoble.jpeg", alt: "" },
      { src: "/hero/outintech.jpg", alt: "" },
    ],
  },
];

export function HeroWall() {
  return (
    <div className="hero-wall" aria-hidden="true">
      <div className="hero-wall__tilt">
        {COLUMNS.map((column, columnIndex) => (
          <div
            className={`hero-wall__column hero-wall__column--${columnIndex + 1}`}
            key={columnIndex}
          >
            <div
              className="hero-wall__track"
              style={{
                animationDuration: column.speed,
                animationDelay: column.delay,
              }}
            >
              {[...column.images, ...column.images].map((image, index) => (
                <div className="wall-phone" key={`${image.src}-${index}`}>
                  <Image
                    src={image.src}
                    alt=""
                    width={375}
                    height={812}
                    sizes="(max-width: 900px) 120px, 190px"
                    priority={columnIndex === 0 && index < 2}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
