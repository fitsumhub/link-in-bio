# Architecture

Next.js 16 App Router, no backend. Marketing pages are static; the builder is client-side and stores pages in the browser.

## Routes
- `/` landing (hero claim form, stack-lab editor, blocks, templates, plans, reviews, footer)
- `/customers`, `/customers/creators` gallery hub and creator gallery (shared `components/showcase-gallery.tsx`)
- `/credits` asset credits
- `/start` three-step builder (`components/onboarding.tsx`), reads `?handle=`, `?theme=`, `?plan=`, `?step=`
- `/p/[handle]` published page reader (`app/p/[handle]/page.tsx`)

## Stack lab (`components/stack-lab.tsx`, home `#builder`)
Interactive demo of the editor: rename/reorder/remove blocks, cycle block type, four themes (`Loud`, `Ink`, `Lilac`, `Cream`), handle field with inline error, copy link, "Keep this stack" to `/start`.
- Theme swatch buttons are named `<Theme> theme` (`aria-label`), e.g. `button[aria-label="Ink theme"]`; the builder's theme buttons in `onboarding.tsx` follow the same rule.
- An invalid handle never leaks into the phone preview, the copy link or the `/start` URL: the component keeps the last valid value (`lastGoodHandle`) and `onboarding.tsx` ignores an invalid `?handle=`.

## Builder data
- `lib/page-store.ts`: `BuiltPage { handle, name, bio, theme, links[] }`, the eight themes, URL normalisation and validation. Persisted in `localStorage` under `liinks.pages.v1`; the in-progress draft lives under `liinks.draft.v1`.
- `lib/handle.ts`: handle normalisation, reserved and taken lists, shared by the claim dialog and the builder.
- `components/page-preview.tsx`: renders the themed link page (`PageBody`, handle shown as `@handle`) and the phone frame used by the builder and `/p/[handle]`.

## Template gallery (`/` `#themes`)
- `TEMPLATES` in `app/page.tsx` holds the nine cards: name, category, tone (the theme id used in `?theme=`), `vibe` line and, for page templates, `avatar` (from `public/avatars/`), `person`, `handle` and three real `links[]` labels. The Showcase entry is `kind: "gallery"` and draws six photo tiles instead.
- Each card is one `<a>` covering preview plus meta; the mock page inside is `aria-hidden` so assistive tech hears only the card's `aria-label`.
- Category chips are CSS-only: hidden radios `tpl-*` drive `:checked ~` filters and the selected chip style. Clicking the hidden radio itself fails a browser check (the label is the target); click the label.
- Styles live in the Templates block of `app/home.css`; tone colours come from `--tpl-bg/--tpl-ink/--tpl-fill/--tpl-line/--tpl-ring` variables per `.hp-tpl--<tone>`.

## Claim flow
Every CTA opens `ClaimDialog` (`components/claim.tsx`, custom event `liinks:claim` with optional `{handle, theme, plan}`). "Create my page" navigates to `/start?handle=<handle>&step=1`; `?step=` is the zero-based builder step, so a claimed handle opens the builder at the Look step ("Make it yours") and skips the claim step. The home hero form (`#hero-handle`, `.start-form__button`) opens the dialog in its success state; template cards link straight to `/start?theme=<theme>`.
- The `/p/[handle]` empty state keeps one CTA labelled "Build my page" and says "Build this page in about a minute" in its paragraph, so both the site-wide CTA wording and the page-specific phrase stay visible.

## Styling
Design tokens live in `app/globals.css`; page-level styles in `app/home.css` and `app/sections.css`. Builder and published-page styles are in `app/builder.css`, imported by `/start` and `/p/[handle]` — imports are relative to the route folder (`../builder.css`). Motion (including scroll-driven `view()` reveals) is in `app/motion.css`, imported by the root layout; sections animate only when scrolled into view and stand still under reduced motion.

## Not built
No auth, database or real payments. "Log in" and footer legal links point at the site's own pages. `/p/[handle]` reads only this browser's `localStorage`, so a page built in one browser profile shows its empty state in another.
