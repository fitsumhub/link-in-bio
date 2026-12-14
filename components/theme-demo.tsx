"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowUpRight,
  Instagram,
  LinkChain,
  Spotify,
  TikTok,
  YouTube,
} from "./icons";

const THEMES = [
  {
    id: "bold",
    name: "Bold blocks",
    className: "demo--bold",
    swatches: ["#FFD84D", "#14110F", "#2B44FF"],
  },
  {
    id: "lilac",
    name: "Soft lilac",
    className: "demo--lilac",
    swatches: ["#E9DEFF", "#7C5CFF", "#FFFDF7"],
  },
  {
    id: "midnight",
    name: "Midnight",
    className: "demo--midnight",
    swatches: ["#14110F", "#2B44FF", "#FFD84D"],
  },
] as const;

export function ThemeDemo() {
  const [activeId, setActiveId] = useState<(typeof THEMES)[number]["id"]>(
    "bold",
  );
  const active = THEMES.find((theme) => theme.id === activeId) ?? THEMES[0];

  return (
    <div className="theme-demo">
      <div className="theme-demo__stage">
        <div className="theme-demo__bar">
          <p className="theme-demo__label" id="theme-picker-label">
            Pick a theme — the whole page follows
          </p>
          <div
            className="theme-chips"
            role="group"
            aria-labelledby="theme-picker-label"
          >
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                className={`theme-chip${theme.id === activeId ? " is-active" : ""}`}
                aria-pressed={theme.id === activeId}
                onClick={() => setActiveId(theme.id)}
              >
                <span className="theme-chip__swatches" aria-hidden="true">
                  {theme.swatches.map((swatch) => (
                    <span key={swatch} style={{ background: swatch }} />
                  ))}
                </span>
                {theme.name}
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing: {active.name}
          </p>
        </div>

        <div className="theme-demo__viewport">
          <span className="theme-demo__tag">
            <LinkChain size={14} />
            Live preview
          </span>
          <figure className={`demo-phone ${active.className}`}>
            <div className="demo-phone__screen">
              <div className="demo-phone__cover">
                <Image
                  src="/stock/creator-lena.jpg"
                  alt="Editorial portrait of a woman in a purple dress, used as a demo page cover"
                  fill
                  sizes="(max-width: 700px) 80vw, 340px"
                  style={{ objectPosition: "50% 26%" }}
                />
              </div>
              <div className="demo-phone__identity">
                <div className="demo-phone__avatar">
                  <Image
                    src="/stock/creator-lena.jpg"
                    alt=""
                    width={96}
                    height={96}
                    style={{ objectPosition: "50% 16%" }}
                  />
                </div>
                <h3>Lena Park</h3>
                <p>@lenapark · fashion & set design</p>
              </div>
              <div className="demo-phone__links">
                <span>
                  New drop: Studio 04 <ArrowUpRight size={12} />
                </span>
                <span>
                  Read the journal <ArrowUpRight size={12} />
                </span>
                <span>
                  Shop prints <ArrowUpRight size={12} />
                </span>
              </div>
              <div className="demo-phone__socials" aria-hidden="true">
                <Instagram size={14} />
                <TikTok size={14} />
                <YouTube size={14} />
                <Spotify size={14} />
              </div>
              <span className="demo-phone__footer">liinks.co/lenapark</span>
            </div>
            <span className="demo-phone__notch" aria-hidden="true" />
          </figure>
          <span className="theme-demo__stamp" aria-hidden="true">
            <strong>1</strong>
            <span>tap</span>
          </span>
        </div>
      </div>
    </div>
  );
}
