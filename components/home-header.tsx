"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ClaimButton } from "./claim";
import { Chevron, Close, MenuIcon } from "./icons";

const NAV = [
  {
    href: "/customers",
    label: "Customers",
    children: [
      { href: "/customers", label: "All customers" },
      { href: "/customers/creators", label: "Digital Creators" },
      { href: "/customers/creators", label: "Creator gallery" },
    ],
  },
  { href: "/pricing", label: "Pricing" },
  { href: "/resources", label: "Resources" },
];

export function HomeHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`hp-head${open ? " is-open" : ""}`} id="top">
      <div className="hp-wrap hp-head__row">
        <a className="hp-brand" href="/#top" aria-label="Liinks home">
          <Image
            src="/brand/liinks-wordmark.png"
            alt="Liinks"
            width={300}
            height={84}
            priority
          />
        </a>

        <nav className="hp-nav" aria-label="Primary">
          {NAV.map((link) =>
            link.children ? (
              <div className="hp-nav__drop" key={link.label}>
                <a href={link.href}>
                  {link.label}
                  <Chevron size={12} />
                </a>
                <div className="hp-nav__menu">
                  {link.children.map((child) => (
                    <a key={child.label} href={child.href}>
                      {child.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={link.label} href={link.href}>
                {link.label}
                <Chevron size={12} />
              </a>
            ),
          )}
        </nav>

        <div className="hp-head__actions">
          <a
            className="hp-pill hp-pill--white hp-head__login"
            href="/login"
            rel="noreferrer"
          >
            Log in
          </a>
          <ClaimButton className="hp-pill hp-pill--ink hp-head__cta">
            Build my page
          </ClaimButton>
          <button
            ref={toggleRef}
            type="button"
            className="hp-burger"
            aria-expanded={open}
            aria-controls="hp-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close size={20} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <div
        id="hp-menu"
        className="hp-sheet"
        hidden={!open}
        onClick={() => setOpen(false)}
      >
        <nav aria-label="Mobile">
          {NAV.map((link) => (
            <div key={link.label}>
              <a href={link.href}>{link.label}</a>
              {link.children?.map((child) => (
                <a key={child.label} className="hp-sheet__sub" href={child.href}>
                  {child.label}
                </a>
              ))}
            </div>
          ))}
          <a href="/login">
            Log in
          </a>
        </nav>
        <ClaimButton className="hp-pill hp-pill--ink hp-sheet__cta">
          Build my page
        </ClaimButton>
      </div>
    </header>
  );
}
