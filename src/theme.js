import { useEffect } from "react";
import { parseColor, readableOn } from "./colors.js";

// Applies ?primary= (page background), ?secondary= (accents) and ?font= (text color)
// as CSS variables on <html>. Invalid or missing values keep the defaults, and the
// variables are removed again when the page unmounts.
export function useTheme(searchParams) {
  const primary = parseColor(searchParams.get("primary"));
  const secondary = parseColor(searchParams.get("secondary"));
  const font = parseColor(searchParams.get("font"));

  useEffect(() => {
    const style = document.documentElement.style;
    const vars = {};

    if (primary) vars["--page-bg"] = primary;

    // An explicit font color wins; otherwise contrast with the primary color
    const text = font ?? (primary ? readableOn(primary) : null);
    if (text) vars["--page-text"] = text;

    if (secondary) {
      vars["--secondary"] = secondary;
      vars["--on-secondary"] = readableOn(secondary);
    }

    for (const [name, value] of Object.entries(vars)) style.setProperty(name, value);
    return () => {
      for (const name of Object.keys(vars)) style.removeProperty(name);
    };
  }, [primary, secondary, font]);
}
