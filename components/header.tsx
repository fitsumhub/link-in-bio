"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ClaimButton } from "./claim";
import { Chevron, Close, MenuIcon } from "./icons";

type NavLink = {
  href: string;
  label: string;
  external?: boolean;
  children?: { href: string; label: string }[];
};

const NAV_LINKS: NavLink[] = [
  {
    href: "/customers",
    label: "Customers",
    children: [
      { href: "/customers", label: "All customers" },
      { href: "/customers/creators", label: "Digital Creators" },
      { href: "/#themes", label: "Showcase themes" },
    ],
  },
  { href: "/pricing", label: "Pricing" },
  {
    href: "/resources",
    label: "Resources",
  },
];

export function Header() {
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
    <header className={`site-header${open ? " is-menu-open" : ""}`} id="top">
      <div className="container header__inner">
        <a href="/#top" className="brand" aria-label="Liinks home">
          <Image
            src="/brand/liinks-wordmark.png"
            alt="Liinks"
            width={300}
            height={84}
            className="brand__wordmark"
            priority
          />
        </a>

        <nav className="header__nav" aria-label="Primary">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <div className="nav-drop" key={link.label}>
                <a href={link.href}>
                  {link.label}
                  <Chevron size={13} className="nav-chevron" />
                </a>
                <div className="nav-drop__menu">
                  {link.children.map((child) => (
                    <a key={child.href + child.label} href={child.href}>
                      {child.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {link.label}
                <Chevron size={13} className="nav-chevron" />
              </a>
            ),
          )}
        </nav>

        <div className="header__actions">
          <a
            href="/login"
            className="header__login"
            rel="noreferrer"
          >
            Log in
          </a>
          <ClaimButton className="header__cta">Build my page</ClaimButton>
          <button
            ref={toggleRef}
            type="button"
            className="header__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close size={20} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className="mobile-menu"
        hidden={!open}
        onClick={() => setOpen(false)}
      >
        <nav aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <div key={link.label}>
              <a
                href={link.href}
                {...(link.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {link.label}
              </a>
              {link.children?.map((child) => (
                <a
                  key={child.href + child.label}
                  className="mobile-menu__sub"
                  href={child.href}
                >
                  {child.label}
                </a>
              ))}
            </div>
          ))}
          <a href="/login">
            Log in
          </a>
        </nav>
        <ClaimButton className="mobile-menu__cta">Build my page</ClaimButton>
      </div>
    </header>
  );
}
