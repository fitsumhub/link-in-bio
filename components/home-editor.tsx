"use client";

import { useState, type CSSProperties } from "react";
import { THEMES, type PageTheme } from "@/lib/page-store";
import { ArrowRight, ArrowUpRight, Close, Plus } from "./icons";

type DemoLink = { id: string; label: string; url: string };

const START_LINKS: DemoLink[] = [
  { id: "l1", label: "Shop new arrivals", url: "https://example.com/shop" },
  { id: "l2", label: "Watch the studio tour", url: "https://example.com/watch" },
  { id: "l3", label: "Book a session", url: "https://example.com/book" },
];

const HANDLE = "dora.kamau";
const NAME = "Dora Kamau";
const BIO = "Meditation teacher. New drop every Thursday.";

export function HomeEditor() {
  const [theme, setTheme] = useState<PageTheme>("cream");
  const [links, setLinks] = useState<DemoLink[]>(START_LINKS);
  const [notice, setNotice] = useState("");

  const active = THEMES.find((entry) => entry.id === theme) ?? THEMES[0];
  const [bg, ink, fill] = active.swatches;

  function move(index: number, delta: number) {
    const next = index + delta;
    if (next < 0 || next >= links.length) return;
    const copy = [...links];
    [copy[index], copy[next]] = [copy[next], copy[index]];
    setLinks(copy);
    setNotice(`${copy[next].label || "Untitled link"} moved to position ${next + 1}.`);
  }

  function rename(index: number, label: string) {
    setLinks(links.map((link, i) => (i === index ? { ...link, label } : link)));
    setNotice(`Link ${index + 1} renamed.`);
  }

  function remove(index: number) {
    const removed = links[index];
    setLinks(links.filter((_, i) => i !== index));
    setNotice(`${removed.label || "Untitled link"} removed.`);
  }

  function add() {
    const fresh = {
      id: `l${Date.now()}`,
      label: "New link",
      url: "https://example.com",
    };
    setLinks([...links, fresh]);
    setNotice(`New link added at position ${links.length + 1}.`);
  }

  function keepDraft() {
    try {
      window.localStorage.setItem(
        "liinks.handoff.v1",
        JSON.stringify({ handle: HANDLE, name: NAME, bio: BIO, theme, links }),
      );
    } catch {
      /* private mode: the builder starts from its own defaults */
    }
  }

  return (
    <div className="hp-editor">
      <div className="hp-editor__controls">
        <p className="hp-editor__label" id="hp-editor-theme">
          Theme
        </p>
        <div
          className="hp-editor__themes"
          role="group"
          aria-labelledby="hp-editor-theme"
        >
          {THEMES.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className={
                entry.id === theme
                  ? "hp-editor__swatch is-active"
                  : "hp-editor__swatch"
              }
              aria-label={`${entry.name} theme`}
              aria-pressed={entry.id === theme}
              onClick={() => {
                setTheme(entry.id);
                setNotice(`${entry.name} theme applied.`);
              }}
            >
              <span style={{ background: entry.swatches[0] }} />
              <span style={{ background: entry.swatches[1] }} />
              <span style={{ background: entry.swatches[2] }} />
              <em>{entry.name}</em>
            </button>
          ))}
        </div>

        <p className="hp-editor__label">Links</p>
        <ul className="hp-editor__links">
          {links.map((link, index) => (
            <li key={link.id}>
              <span className="hp-editor__grip" aria-hidden="true">
                {index + 1}
              </span>
              <input
                type="text"
                value={link.label}
                aria-label={`Link ${index + 1} label`}
                maxLength={40}
                onChange={(event) => rename(index, event.target.value)}
              />
              <button
                type="button"
                aria-label={`Move link ${index + 1} up`}
                disabled={index === 0}
                onClick={() => move(index, -1)}
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Move link ${index + 1} down`}
                disabled={index === links.length - 1}
                onClick={() => move(index, 1)}
              >
                ↓
              </button>
              <button
                type="button"
                aria-label={`Remove link ${index + 1}`}
                onClick={() => remove(index)}
              >
                <Close size={12} />
              </button>
            </li>
          ))}
        </ul>

        <div className="hp-editor__foot">
          <button
            type="button"
            className="hp-editor__add"
            onClick={add}
            disabled={links.length >= 6}
          >
            <Plus size={12} /> Add a link
          </button>
          <a
            className="hp-editor__go"
            href={`/start?handle=${HANDLE}&theme=${theme}`}
            onClick={keepDraft}
          >
            Build this page <ArrowRight size={13} />
          </a>
        </div>
      </div>

      <div className="hp-editor__preview">
        <div
          className="hp-editor__page"
          style={
            {
              "--hp-bg": bg,
              "--hp-ink": ink,
              "--hp-fill": fill,
            } as CSSProperties
          }
        >
          <span className="hp-editor__avatar" aria-hidden="true">
            DK
          </span>
          <p className="hp-editor__name">{NAME}</p>
          <p className="hp-editor__handle">@{HANDLE}</p>
          <p className="hp-editor__bio">{BIO}</p>
          <ul>
            {links.length ? (
              links.map((link) => (
                <li key={link.id}>
                  <span className="hp-editor__link">
                    {link.label.trim() || "Untitled link"}
                    <ArrowUpRight size={11} />
                  </span>
                </li>
              ))
            ) : (
              <li className="hp-editor__empty">
                Add your first link and it shows up right here.
              </li>
            )}
          </ul>
          <p className="hp-editor__addr">liinks.co/{HANDLE}</p>
        </div>
        <span className="hp-editor__notch" aria-hidden="true" />
      </div>

      <p className="sr-only" aria-live="polite">
        {notice}
      </p>
    </div>
  );
}
