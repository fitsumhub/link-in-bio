const RESERVED = new Set([
  "liinks",
  "admin",
  "support",
  "help",
  "login",
  "signup",
  "shop",
  "hello",
  "blog",
  "api",
  "start",
  "credits",
  "customers",
]);

const TAKEN = new Set(["lena", "theo", "fern", "bakery", "urbanfarm"]);

export function normalizeHandle(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/^@/, "")
    .replace(/\s+/g, "");
}

export function validateHandle(value: string) {
  if (!value) return "Enter a handle to claim your link.";
  if (!/^[a-z0-9._-]+$/.test(value)) {
    return "Letters, numbers, dots, dashes and underscores only.";
  }
  if (value.length < 3) return "Handles need at least 3 characters.";
  if (value.length > 24) return "Handles stop at 24 characters.";
  if (RESERVED.has(value)) return "That handle is reserved. Add your name to it.";
  if (TAKEN.has(value)) {
    return `liinks.co/${value} is taken. Try ${value}.makes instead.`;
  }
  return null;
}
