"use client";

import { useEffect, useState } from "react";
import { ClaimButton } from "./claim";
import { ArrowRight } from "./icons";

export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const stops = document.querySelectorAll(".final, .site-footer");
    if (!hero || stops.length === 0) return;

    let heroInView = true;
    const stopsInView = new Set<Element>();
    const sync = () => setVisible(!heroInView && stopsInView.size === 0);

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        heroInView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.16 },
    );

    const stopObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) stopsInView.add(entry.target);
          else stopsInView.delete(entry.target);
        }
        sync();
      },
      { threshold: 0.08 },
    );

    heroObserver.observe(hero);
    stops.forEach((stop) => stopObserver.observe(stop));

    return () => {
      heroObserver.disconnect();
      stopObserver.disconnect();
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="mobile-cta">
      <p className="mobile-cta__meta">
        Free to build
        <span>14-day trial · from $5/mo</span>
      </p>
      <ClaimButton className="btn btn--ink mobile-cta__btn">
        Build my page
        <ArrowRight />
      </ClaimButton>
    </div>
  );
}
