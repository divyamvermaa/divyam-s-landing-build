import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { PAYMENTS_ENABLED, RAZORPAY_KEY_ID } from "@/config/payments";

const root = path.resolve(__dirname, "..");
const PAGE_SOURCES = ["components/landing", "components/legal", "routes", "data", "config"];

function files(dir: string): string[] {
  const full = path.join(root, dir);
  return readdirSync(full).flatMap((name) => {
    const entry = path.join(full, name);
    if (statSync(entry).isDirectory()) return files(path.join(dir, name));
    return /\.(ts|tsx)$/.test(name) && !name.endsWith(".gen.ts") ? [entry] : [];
  });
}

const sources = PAGE_SOURCES.flatMap(files).map((file) => ({
  file: path.relative(root, file),
  text: readFileSync(file, "utf8"),
}));

describe("content rules from the build brief", () => {
  it("has no em dashes or en dashes in page copy", () => {
    for (const { file, text } of sources) expect(text, file).not.toMatch(/[—–]/);
  });

  it("never says which tests run in-house or at partner labs", () => {
    for (const { file, text } of sources) {
      expect(text, file).not.toMatch(/location:\s*"(own|partner)"/);
      expect(text, file).not.toMatch(/Tested at our NABL-accredited partner labs/);
    }
  });

  it("ships no NABL logo, no hard-coded reviews and no rating claims", () => {
    for (const { file, text } of sources) {
      expect(text, file).not.toMatch(/nabl[^"']*\.(png|svg|webp|jpe?g)/i);
      expect(text, file).not.toMatch(/aggregateRating|reviewCount|"@type":\s*"Review"/);
    }
  });

  it("never claims more than the databank documents", () => {
    for (const { file, text } of sources) expect(text, file).not.toMatch(/300\+/);
  });

  it("shows no phone number on any page (3 Dec 2026: WhatsApp and email only)", () => {
    for (const { file, text } of sources) {
      if (file.endsWith("site.ts")) continue;
      expect(text, file).not.toMatch(/PHONE_DISPLAY|PHONE_TEL|CallButton|8873758053/);
    }
  });

  it("keeps payments deferred with no key in the repo", () => {
    expect(PAYMENTS_ENABLED).toBe(false);
    expect(RAZORPAY_KEY_ID).toBe("");
  });
});
