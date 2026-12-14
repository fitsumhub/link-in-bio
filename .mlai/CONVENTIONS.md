# Conventions

## Guards (added after a mistake repeated)
- Report a test, build or fix as passing only after running it in the same task; quote the command and its result, and write "Not verified:" otherwise.
- Fix overflow, clipped text, overlap and low contrast that the browser check reports before calling UI work done.
- A low-contrast flag on a coloured button inside the home page usually means a colour rule is losing to `.hp a { color: var(--ink) }`. Element-qualified rules inside `.hp` beat a single class, so write `a.hp-editor__go { … }`, not `.hp-editor__go { … }`, and confirm with `getComputedStyle` before changing colours.

## Styling
- Decorative background layers (auroras, glows, big soft blobs) belong in CSS on the section itself (`background` gradients, `::before`/`::after`), not as a large absolutely positioned `<div>` over the copy: the browser overlap check counts such a div as an element overlapping every text block inside it and reports false failures.
- One pseudo-element per section: `.hp-hero::after` already paints the pink orb, so new decoration goes into the gradient or `::before`.
- When the browser check reports overlapping text, measure `getBoundingClientRect` in a real Chromium (CDP) before editing; inline siblings in one block (headline line boxes) produce false positives in naive text-node comparisons.

## Builder
- The home live editor hands its stack to `/start` through `localStorage` key `liinks.handoff.v1`; `components/onboarding.tsx` reads it once into a module-level `pendingHandoff` so React's double effect cannot restore the emptied key and overwrite it with defaults.
- A handoff must never be written straight into `liinks.draft.v1`: the builder's own persist effect rewrites that key on mount.
