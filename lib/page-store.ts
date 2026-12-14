"use client";

export type PageTheme =
  | "cream"
  | "midnight"
  | "lilac"
  | "editorial"
  | "sunrise"
  | "forest"
  | "mono"
  | "peach";

export type PageLink = {
  id: string;
  label: string;
  url: string;
};

export type BuiltPage = {
  handle: string;
  name: string;
  bio: string;
  theme: PageTheme;
  links: PageLink[];
  updatedAt: string;
};

export const THEMES: {
  id: PageTheme;
  name: string;
  note: string;
  swatches: [string, string, string];
}[] = [
  {
    id: "cream",
    name: "Cream",
    note: "Warm and quiet",
    swatches: ["#f6efdf", "#14110f", "#c9a227"],
  },
  {
    id: "midnight",
    name: "Midnight",
    note: "Dark and loud",
    swatches: ["#14110f", "#f7f2e6", "#ffd84d"],
  },
  {
    id: "lilac",
    name: "Lilac",
    note: "Soft and editorial",
    swatches: ["#e9deff", "#2c2151", "#7c5cff"],
  },
  {
    id: "editorial",
    name: "Editorial",
    note: "Ink on newsprint",
    swatches: ["#fffdf7", "#14110f", "#b31515"],
  },
  {
    id: "sunrise",
    name: "Sunrise",
    note: "Retro warm",
    swatches: ["#ffd9b0", "#4a2317", "#e2552b"],
  },
  {
    id: "forest",
    name: "Forest",
    note: "Deep greens",
    swatches: ["#dfe8d9", "#16281c", "#2f6b3f"],
  },
  {
    id: "mono",
    name: "Mono",
    note: "Pure black on white",
    swatches: ["#ffffff", "#111111", "#111111"],
  },
  {
    id: "peach",
    name: "Peach",
    note: "Playful pastel",
    swatches: ["#ffe1cf", "#3d1f16", "#ff7a4d"],
  },
];

export const THEME_IDS = THEMES.map((theme) => theme.id);

export function isTheme(value: string | null | undefined): value is PageTheme {
  return Boolean(value) && THEME_IDS.includes(value as PageTheme);
}

const KEY = "liinks.pages.v1";

function readAll(): Record<string, BuiltPage> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, BuiltPage>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function readPage(handle: string): BuiltPage | null {
  const pages = readAll();
  return pages[handle] ?? null;
}

export function writePage(page: BuiltPage) {
  if (typeof window === "undefined") return;
  try {
    const pages = readAll();
    pages[page.handle] = page;
    window.localStorage.setItem(KEY, JSON.stringify(pages));
  } catch {
    /* storage full or blocked: the page still works for this session */
  }
}

export function listPages(): BuiltPage[] {
  return Object.values(readAll()).sort((a, b) =>
    a.updatedAt < b.updatedAt ? 1 : -1,
  );
}

export function newLink(label = "", url = ""): PageLink {
  return {
    id: Math.random().toString(36).slice(2, 9),
    label,
    url,
  };
}

export function normalizeUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^(https?:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, "")}`;
}

export function linkProblem(url: string) {
  const value = url.trim();
  if (!value) return "Add a URL.";
  const withProtocol = normalizeUrl(value);
  try {
    const parsed = new URL(withProtocol);
    if (!parsed.hostname.includes(".")) return "That does not look like a web address.";
    return null;
  } catch {
    return "That does not look like a web address.";
  }
}

export const DEFAULT_LINKS: PageLink[] = [
  { id: "l1", label: "Shop new arrivals", url: "https://example.com/shop" },
  { id: "l2", label: "Watch the studio tour", url: "https://example.com/watch" },
  { id: "l3", label: "Book a session", url: "https://example.com/book" },
];
