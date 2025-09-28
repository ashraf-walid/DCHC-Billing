// src/lib/utils.js

export function fixRTL(text) {
  if (!text) return "";
  return text.split(" ").reverse().join(" ").trim();
}
