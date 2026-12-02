import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

// Reads the colours straight from styles.css so a palette change cannot skip this check.
const css = readFileSync(path.resolve(__dirname, "../styles.css"), "utf8");

function token(name: string): string {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, "i"));
  if (!match?.[1]) throw new Error(`--${name} not found in styles.css`);
  return match[1];
}

function channel(hex: string, start: number) {
  const c = parseInt(hex.slice(start, start + 2), 16) / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  return 0.2126 * channel(hex, 1) + 0.7152 * channel(hex, 3) + 0.0722 * channel(hex, 5);
}

function contrast(a: string, b: string) {
  const hi = Math.max(luminance(a), luminance(b));
  const lo = Math.min(luminance(a), luminance(b));
  return (hi + 0.05) / (lo + 0.05);
}

describe("Ara Teal colours meet WCAG AA for body text", () => {
  it.each<[string, string]>([
    ["foreground", "background"],
    ["foreground", "mist"],
    ["muted-foreground", "background"],
    ["muted-foreground", "mist"],
    ["primary", "background"],
    ["primary", "mist"],
    ["on-deep", "deep"],
    ["on-deep-soft", "deep"],
    ["on-deep-soft", "deep-2"],
    ["mint", "deep"],
    ["booking-ink", "booking"],
    ["booking-ink", "booking-hover"],
    ["ours-ink", "ours"],
  ])("%s on %s is at least 4.5:1", (text, ground) => {
    expect(contrast(token(text), token(ground))).toBeGreaterThanOrEqual(4.5);
  });

  it("the booking button stands out on the deep teal band (3:1 for a control)", () => {
    expect(contrast(token("booking"), token("deep"))).toBeGreaterThanOrEqual(3);
  });

  it("never puts white text on the booking green", () => {
    expect(css).not.toMatch(/background: var\(--booking\);\s*color: #fff/i);
  });
});
