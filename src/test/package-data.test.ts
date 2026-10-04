import { describe, expect, it } from "vitest";

import { FULL_BODY_PACKAGES, SAME_DAY_PACKAGES } from "@/data/packages";
import { ALL_TEST_PRICES } from "@/data/prices";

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
    ["Child Health Check (0–10 years)", "₹2,050"],
  ])("keeps the supplied price for %s", (name, price) => {
    const item = [...SAME_DAY_PACKAGES, ...FULL_BODY_PACKAGES].find((entry) => entry.name === name);
    expect(item?.price).toBe(price);
  });

  it("prices the child health package as the sum of its listed tests", () => {
    const includedTests = ["CBC", "ESR", "Urine routine", "Stool Routine", "Vitamin D", "Blood grouping"];
    const total = includedTests.reduce((sum, testName) => {
      const item = ALL_TEST_PRICES.find((entry) => entry.test === testName);
      expect(item, `${testName} should exist in the price list`).toBeDefined();
      return sum + Number(item?.price.replace(/[₹,]/g, "") ?? 0);
    }, 0);
    const childPackage = FULL_BODY_PACKAGES.find((entry) => entry.name === "Child Health Check (0–10 years)");

    expect(total).toBe(2050);
    expect(childPackage?.price).toBe(`₹${total.toLocaleString("en-IN")}`);
  });
});