const HEX = /^([0-9a-f]{3}|[0-9a-f]{6})$/i;

// "2f7d4f" or "#2f7d4f" (or 3-digit) -> "#2f7d4f"; anything else -> null
export function parseColor(value) {
  const hex = (value ?? "").trim().replace(/^#/, "");
  return HEX.test(hex) ? `#${hex}` : null;
}

// Black or white text, whichever contrasts more with the given background
export function readableOn(hex) {
  let h = hex.slice(1);
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const luminance = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return luminance > 0.179 ? "#111111" : "#ffffff";
}
