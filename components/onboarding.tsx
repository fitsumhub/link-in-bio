"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check } from "@/components/icons";
import { PhonePreview } from "@/components/page-preview";
import { normalizeHandle, validateHandle } from "@/lib/handle";
import {
  DEFAULT_LINKS,
  THEMES,
  isTheme,
  linkProblem,
  newLink,
  normalizeUrl,
  readPage,
  writePage,
  type BuiltPage,
  type PageLink,
  type PageTheme,
} from "@/lib/page-store";

const DRAFT_KEY = "liinks.draft.v1";
// Set by the home page's live editor so "Build this page" continues that stack.
const HANDOFF_KEY = "liinks.handoff.v1";

// Kept for the lifetime of the module so a second mount (React's strict-mode
// double effect) restores the same stack instead of the emptied key.
let pendingHandoff: Record<string, unknown> | null = null;

function takeHandoff() {
  if (pendingHandoff) return pendingHandoff;
  try {
    const raw = window.localStorage.getItem(HANDOFF_KEY);
    if (raw) {
      pendingHandoff = JSON.parse(raw) as Record<string, unknown>;
      window.localStorage.removeItem(HANDOFF_KEY);
    }
  } catch {
    pendingHandoff = null;
  }
  return pendingHandoff;
}

const STEPS = ["Handle", "Look", "Links"];

type Draft = {
  handle: string;
  name: string;
  bio: string;
  theme: PageTheme;
  links: PageLink[];
};

const EMPTY: Draft = {
  handle: "",
  name: "",
  bio: "",
  theme: "lilac",
  links: DEFAULT_LINKS.map((link) => ({ ...link })),
};

function titleFromHandle(handle: string) {
  if (!handle) return "Your name";
  return handle
    .replace(/[._-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

function ThemePicker({
  value,
  onChange,
  legend = "Theme",
}: {
  value: PageTheme;
  onChange: (theme: PageTheme) => void;
  legend?: string;
}) {
  return (
    <fieldset className="bld-fieldset">
      <legend className="bld-label">{legend}</legend>
      <div className="bld-themes" role="group" aria-label="Page theme">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={`bld-theme${value === theme.id ? " is-active" : ""}`}
            aria-label={`${theme.name} theme`}
            aria-pressed={value === theme.id}
            onClick={() => onChange(theme.id)}
          >
            <span className="bld-theme__swatch" aria-hidden="true">
              {theme.swatches.map((swatch, index) => (
                <i key={`${swatch}-${index}`} style={{ background: swatch }} />
              ))}
            </span>
            <span className="bld-theme__name">{theme.name}</span>
            <span className="bld-theme__note">{theme.note}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Onboarding() {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [plan, setPlan] = useState<string | null>(null);
  const [handleError, setHandleError] = useState("");
  const [linkErrors, setLinkErrors] = useState<Record<string, string>>({});
  const [published, setPublished] = useState<BuiltPage | null>(null);
  const [copied, setCopied] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const handleRef = useRef<HTMLInputElement>(null);
  const steppedRef = useRef(false);
  const stepRef = useRef(0);

  // The page is prerendered without a query string, so read the real one
  // from the URL on mount rather than from useSearchParams.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const requestedTheme = query.get("theme");
    const rawHandle = normalizeHandle(query.get("handle") ?? "");
    const requestedHandle = validateHandle(rawHandle) ? "" : rawHandle;
    const requestedStep = Number(query.get("step"));
    const requestedName = (query.get("name") ?? "").trim().slice(0, 40);
    const requestedBio = (query.get("bio") ?? "").slice(0, 140);
    setPlan(query.get("plan"));
    if (requestedStep === 1 || requestedStep === 2) {
      // Landed here from a form submit that fired before the app hydrated.
      const problem = validateHandle(requestedHandle);
      if (problem) {
        goTo(0);
        setHandleError(problem);
      } else {
        goTo(requestedStep);
      }
    }
    let restored: Partial<Draft> = {};
    const handed = takeHandoff();
    if (handed) {
      restored = handed as Partial<Draft>;
    } else {
      try {
        const raw = window.localStorage.getItem(DRAFT_KEY);
        if (raw) restored = JSON.parse(raw) as Partial<Draft>;
      } catch {
        restored = {};
      }
    }
    setDraft((current) => {
      const handle = requestedHandle || restored.handle || current.handle;
      const saved = handle ? readPage(handle) : null;
      return {
        handle,
        name: saved?.name ?? (requestedName || restored.name || ""),
        bio: saved?.bio ?? (requestedBio || restored.bio || ""),
        theme: saved?.theme
          ? saved.theme
          : isTheme(requestedTheme)
            ? requestedTheme
            : isTheme(restored.theme)
              ? (restored.theme as PageTheme)
              : current.theme,
        links: saved?.links.length
          ? saved.links
          : Array.isArray(restored.links) && restored.links.length
            ? restored.links
            : current.links,
      };
    });
  }, []);

  useEffect(() => {
    if (published) return;
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* private mode: the draft just does not persist */
    }
  }, [draft, published]);

  useEffect(() => {
    // Only move focus when the visitor changes step, not on first paint.
    if (!steppedRef.current) return;
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const preview: BuiltPage = useMemo(
    () => ({
      handle: draft.handle || "yourname",
      name: draft.name || titleFromHandle(draft.handle),
      bio: draft.bio,
      theme: draft.theme,
      links: draft.links,
      updatedAt: new Date().toISOString(),
    }),
    [draft],
  );

  function patch(next: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...next }));
  }

  function goTo(target: number) {
    const clamped = Math.max(0, Math.min(target, STEPS.length - 1));
    stepRef.current = clamped;
    setStep(clamped);
  }

  function next() {
    const current = stepRef.current;
    if (current === 0) {
      const value = normalizeHandle(draft.handle);
      const problem = validateHandle(value);
      if (problem) {
        setHandleError(problem);
        handleRef.current?.focus();
        return;
      }
      setHandleError("");
      patch({ handle: value });
    }
    if (current === 1 && !draft.name.trim()) {
      patch({ name: titleFromHandle(draft.handle) });
    }
    steppedRef.current = true;
    goTo(current + 1);
  }

  function updateLink(id: string, next: Partial<PageLink>) {
    patch({
      links: draft.links.map((link) =>
        link.id === id ? { ...link, ...next } : link,
      ),
    });
    if (linkErrors[id]) {
      setLinkErrors((current) => {
        const copy = { ...current };
        delete copy[id];
        return copy;
      });
    }
  }

  function moveLink(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= draft.links.length) return;
    const links = [...draft.links];
    [links[index], links[target]] = [links[target], links[index]];
    patch({ links });
  }

  function publish() {
    const filled = draft.links.filter(
      (link) => link.label.trim() || link.url.trim(),
    );
    const problems: Record<string, string> = {};
    filled.forEach((link) => {
      const problem = linkProblem(link.url);
      if (problem) problems[link.id] = problem;
    });
    if (!filled.length) {
      problems[draft.links[0]?.id ?? "new"] = "Add at least one link before publishing.";
    }
    if (Object.keys(problems).length) {
      setLinkErrors(problems);
      return;
    }
    const page: BuiltPage = {
      ...preview,
      links: filled.map((link) => ({ ...link, url: normalizeUrl(link.url) })),
      updatedAt: new Date().toISOString(),
    };
    writePage(page);
    setPublished(page);
  }

  async function copy() {
    if (!published) return;
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}/p/${published.handle}`,
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (published) {
    return (
      <div className="bld bld--done">
        <main className="bld__inner">
          <div className="bld-done">
            <span className="bld-done__tick" aria-hidden="true">
              <Check size={26} />
            </span>
            <h1 ref={headingRef} tabIndex={-1} className="bld-done__title">
              liinks.co/{published.handle} is live
            </h1>
            <p className="bld-done__body">
              Your page is saved in this browser. Open it, share the link, or
              keep editing: every change shows up the moment you make it.
            </p>
            <div className="bld-done__url">
              <span>liinks.co/</span>
              <strong>{published.handle}</strong>
              <button type="button" onClick={copy}>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <div className="bld-done__actions">
              <Link className="bld-btn bld-btn--ink" href={`/p/${published.handle}`}>
                Open my page
              </Link>
              <button
                type="button"
                className="bld-btn bld-btn--ghost"
                onClick={() => {
                  setPublished(null);
                  goTo(2);
                }}
              >
                Keep editing
              </button>
            </div>
            <p className="bld-done__fine">
              {plan === "pro"
                ? "Pro trial: 14 days free, then $12/month. Cancel anytime."
                : "14-day free trial when you go live. No card to build."}
            </p>
          </div>
          <div className="bld-side bld-side--done">
            <PhonePreview page={published} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bld">
      <header className="bld-top">
        <Link className="bld-top__brand" href="/">
          liinks<span>.</span>
        </Link>
        <ol className="bld-steps" aria-label="Progress">
          {STEPS.map((label, index) => (
            <li key={label}>
              <button
                type="button"
                className={`bld-steps__dot${
                  index === step ? " is-current" : ""
                }${index < step ? " is-done" : ""}`}
                aria-current={index === step ? "step" : undefined}
                disabled={index > step}
                onClick={() => index < step && goTo(index)}
              >
                <span aria-hidden="true">{index < step ? "✓" : index + 1}</span>
                {label}
              </button>
            </li>
          ))}
        </ol>
        <Link className="bld-top__exit" href="/">
          Back to site
        </Link>
      </header>

      <main className="bld__inner">
        <div className="bld-main">
          {step === 0 ? (
            <section aria-labelledby="bld-h1">
              <p className="bld-kicker">Step 1 of 3 · Free to build</p>
              <h1 id="bld-h1" ref={headingRef} tabIndex={-1} className="bld-title">
                Claim your link
              </h1>
              <p className="bld-lede">
                Your handle is the address of your page. Pick the one you put in
                your bio, and you can change it later.
              </p>
              <form
                className="bld-form"
                action="/start"
                method="get"
                onSubmit={(event) => {
                  event.preventDefault();
                  next();
                }}
                noValidate
              >
                <input type="hidden" name="step" value="1" />
                <input type="hidden" name="handle" value={draft.handle} />
                <input type="hidden" name="theme" value={draft.theme} />
                {plan ? <input type="hidden" name="plan" value={plan} /> : null}
                <label className="bld-label" htmlFor="bld-handle">
                  Your handle
                </label>
                <div className={`bld-handle${handleError ? " has-error" : ""}`}>
                  <span aria-hidden="true">liinks.co/</span>
                  <input
                    ref={handleRef}
                    id="bld-handle"
                    value={draft.handle}
                    onChange={(event) => {
                      patch({ handle: event.target.value });
                      if (handleError) setHandleError("");
                    }}
                    placeholder="yourname"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    aria-invalid={Boolean(handleError)}
                    aria-describedby={handleError ? "bld-handle-error" : "bld-handle-hint"}
                  />
                </div>
                {handleError ? (
                  <p className="bld-error" id="bld-handle-error" role="alert">
                    {handleError}
                  </p>
                ) : (
                  <p className="bld-hint" id="bld-handle-hint">
                    Letters, numbers, dots, dashes and underscores. 3 to 24
                    characters.
                  </p>
                )}

                <div className="bld-actions">
                  <button type="submit" className="bld-btn bld-btn--ink">
                    Continue <ArrowRight size={14} />
                  </button>
                </div>
                <p className="bld-hint">
                  Next up: Make it yours — add your name and pick a look.
                </p>
                <ul className="bld-trust">
                  <li>Free to build</li>
                  <li>No card needed</li>
                  <li>Change it anytime</li>
                </ul>
              </form>
            </section>
          ) : null}

          {step === 1 ? (
            <section aria-labelledby="bld-h2">
              <p className="bld-kicker">Step 2 of 3</p>
              <h1 id="bld-h2" ref={headingRef} tabIndex={-1} className="bld-title">
                Make it yours
              </h1>
              <p className="bld-lede">
                Add your name and a line about what you do, then pick a look.
                The preview on the right follows every change.
              </p>

              <form
                className="bld-form"
                action="/start"
                method="get"
                onSubmit={(event) => {
                  event.preventDefault();
                  next();
                }}
              >
                <input type="hidden" name="step" value="2" />
                <input type="hidden" name="handle" value={draft.handle} />
                <input type="hidden" name="name" value={draft.name} />
                <input type="hidden" name="bio" value={draft.bio} />
                <input type="hidden" name="theme" value={draft.theme} />
                {plan ? <input type="hidden" name="plan" value={plan} /> : null}
                <label className="bld-label" htmlFor="bld-name">
                  Name
                </label>
                <input
                  id="bld-name"
                  className="bld-input"
                  value={draft.name}
                  onChange={(event) => patch({ name: event.target.value })}
                  placeholder={titleFromHandle(draft.handle)}
                  maxLength={40}
                />

                <label className="bld-label" htmlFor="bld-bio">
                  Short bio <span className="bld-counter">{draft.bio.length}/140</span>
                </label>
                <textarea
                  id="bld-bio"
                  className="bld-input bld-input--area"
                  value={draft.bio}
                  onChange={(event) => patch({ bio: event.target.value.slice(0, 140) })}
                  placeholder="Designer in Lisbon. Prints, workshops and the odd playlist."
                  rows={3}
                  maxLength={140}
                />

                <ThemePicker
                  value={draft.theme}
                  onChange={(theme) => patch({ theme })}
                />

                <div className="bld-actions">
                  <button
                    type="button"
                    className="bld-btn bld-btn--ghost"
                    onClick={() => goTo(0)}
                  >
                    Back
                  </button>
                  <button type="submit" className="bld-btn bld-btn--ink">
                    Continue <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            </section>
          ) : null}

          {step === 2 ? (
            <section aria-labelledby="bld-h3">
              <p className="bld-kicker">Step 3 of 3</p>
              <h1 id="bld-h3" ref={headingRef} tabIndex={-1} className="bld-title">
                Add your links
              </h1>
              <p className="bld-lede">
                Three to start with. Rename them, reorder them, or add your own.
                You can add more later.
              </p>

              <ul className="bld-links">
                {draft.links.map((link, index) => (
                  <li key={link.id} className={linkErrors[link.id] ? "has-error" : undefined}>
                    <div className="bld-links__head">
                      <span className="bld-links__num">{index + 1}</span>
                      <button
                        type="button"
                        className="bld-icon"
                        aria-label={`Move ${link.label || "link"} up`}
                        disabled={index === 0}
                        onClick={() => moveLink(index, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="bld-icon"
                        aria-label={`Move ${link.label || "link"} down`}
                        disabled={index === draft.links.length - 1}
                        onClick={() => moveLink(index, 1)}
                      >
                        ↓
                      </button>
                      <button
                        type="button"
                        className="bld-icon bld-icon--remove"
                        aria-label={`Remove ${link.label || "link"}`}
                        onClick={() =>
                          patch({
                            links: draft.links.filter((item) => item.id !== link.id),
                          })
                        }
                      >
                        ✕
                      </button>
                    </div>
                    <label className="sr-only" htmlFor={`label-${link.id}`}>
                      Link {index + 1} label
                    </label>
                    <input
                      id={`label-${link.id}`}
                      className="bld-input"
                      value={link.label}
                      onChange={(event) => updateLink(link.id, { label: event.target.value })}
                      placeholder="Link title"
                      maxLength={60}
                    />
                    <label className="sr-only" htmlFor={`url-${link.id}`}>
                      Link {index + 1} URL
                    </label>
                    <input
                      id={`url-${link.id}`}
                      className="bld-input bld-input--url"
                      value={link.url}
                      onChange={(event) => updateLink(link.id, { url: event.target.value })}
                      placeholder="https://example.com"
                      inputMode="url"
                      autoCapitalize="none"
                      spellCheck={false}
                      aria-invalid={Boolean(linkErrors[link.id])}
                    />
                    {linkErrors[link.id] ? (
                      <p className="bld-error" role="alert">
                        {linkErrors[link.id]}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="bld-add"
                onClick={() => patch({ links: [...draft.links, newLink()] })}
              >
                + Add another link
              </button>

              <ThemePicker
                value={draft.theme}
                onChange={(theme) => patch({ theme })}
                legend="Theme"
              />

              <div className="bld-actions">
                <button
                  type="button"
                  className="bld-btn bld-btn--ghost"
                  onClick={() => goTo(1)}
                >
                  Back
                </button>
                <button type="button" className="bld-btn bld-btn--ink" onClick={publish}>
                  Publish my page
                </button>
              </div>
              <p className="bld-hint">
                Tip: start with a link you already have, or keep the sample links
                as placeholders.
              </p>
            </section>
          ) : null}
        </div>

        <aside className="bld-side" aria-label="Live preview">
          <p className="bld-side__label">Live preview</p>
          <PhonePreview page={preview} />
          <p className="bld-side__note">
            liinks.co/{preview.handle}
          </p>
        </aside>
      </main>
    </div>
  );
}
