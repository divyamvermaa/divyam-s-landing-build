import { describe, expect, it } from "vitest";

import { FULL_BODY_PACKAGES, SAME_DAY_PACKAGES } from "@/data/packages";

describe("health package prices", () => {
  it.each([
    ["Basic Health Check", "₹1,700"],
    ["Fever Panel", "₹3,000"],
    ["Liver and Kidney Check", "₹1,800"],
    ["Pre-Surgery Check", "₹1,300"],
    ["Full Body Checkup", "₹3,600"],
    ["Full Body + Vitamins", "₹5,800"],
    ["Diabetes Care", "₹2,150"],
    ["Women's Wellness", "₹3,150"],
    ["Senior Citizen (50+)", "₹6,700"],
  ])("keeps the supplied price for %s", (name, price) => {
    const item = [...SAME_DAY_PACKAGES, ...FULL_BODY_PACKAGES].find((entry) => entry.name === name);
    expect(item?.price).toBe(price);
  });
});