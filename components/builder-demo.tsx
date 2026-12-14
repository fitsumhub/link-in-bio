"use client";

import Image from "next/image";
import { useState } from "react";
import { Monitor, Phone } from "./icons";

export function BuilderDemo() {
  const [view, setView] = useState<"desktop" | "phone">("desktop");

  return (
    <div className="builder-demo">
      <div className="view-toggle" role="group" aria-label="Preview device">
        <button
          type="button"
          className={view === "desktop" ? "is-active" : undefined}
          aria-pressed={view === "desktop"}
          onClick={() => setView("desktop")}
        >
          <Monitor />
          Desktop
        </button>
        <button
          type="button"
          className={view === "phone" ? "is-active" : undefined}
          aria-pressed={view === "phone"}
          onClick={() => setView("phone")}
        >
          <Phone />
          Phone
        </button>
      </div>
      <div className={`builder-demo__screen builder-demo__screen--${view}`}>
        {view === "desktop" ? (
          <Image
            src="/art/builder.png"
            alt="The Liinks page builder on desktop, with content blocks on the left and a live phone preview on the right"
            width={1170}
            height={840}
            sizes="(max-width: 900px) 100vw, 760px"
          />
        ) : (
          <div className="builder-demo__phone">
            <Image
              src="/art/builder-phone.png"
              alt="A flower studio's Liinks page shown on a phone"
              width={315}
              height={585}
              sizes="315px"
            />
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {view === "desktop" ? "Showing the desktop builder." : "Showing the phone preview."}
      </p>
    </div>
  );
}
