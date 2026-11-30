import { describe, expect, it } from "vitest";

import {
  ALL_TEST_PRICES,
  HOME_COLLECTION_CHARGE,
  PRICE_TABLE,
  displayPrice,
  getTestPrice,
  isFeverSeason,
} from "@/data/prices";

describe("price table in section 5", () => {
  it("shows the 12 copy-doc rows in order with their exact prices", () => {
    expect(PRICE_TABLE.map((row) => [row.label, displayPrice(row)])).toEqual([
      ["Sugar test (fasting, after food or random)", "₹50 each"],
      ["Complete blood count (CBC)", "₹400"],
      ["Thyroid test (T3, T4, TSH)", "₹600"],
      ["Liver test (LFT)", "₹600"],
      ["Kidney test (KFT)", "₹700"],
      ["Cholesterol test (lipid profile)", "₹600"],
      ["3-month sugar (HbA1c)", "₹700"],
      ["Vitamin D", "₹1,200"],
      ["Vitamin B12", "₹1,000"],
      ["Dengue", "₹1,000"],
      ["Malaria", "₹1,200"],
      ["Typhoid (Widal)", "₹50"],
    ]);
  });

  it("agrees with the full list for every test a row stands for", () => {
    for (const row of PRICE_TABLE) {
      for (const test of row.covers)
        expect(getTestPrice(test), `${row.label}: ${test}`).toBe(row.price);
    }
  });

  it("highlights only dengue, malaria and typhoid in fever season", () => {
    expect(PRICE_TABLE.filter((row) => row.feverSeason).map((row) => row.label)).toEqual([
      "Dengue",
      "Malaria",
      "Typhoid (Widal)",
    ]);
    expect(isFeverSeason(new Date(2026, 6, 1))).toBe(true);
    expect(isFeverSeason(new Date(2026, 10, 30))).toBe(true);
    expect(isFeverSeason(new Date(2026, 11, 1))).toBe(false);
    expect(isFeverSeason(new Date(2026, 5, 30))).toBe(false);
  });

  it("charges ₹150 for home collection", () => {
    expect(HOME_COLLECTION_CHARGE).toBe("₹150");
  });
});

describe("full test price list", () => {
  it("contains exactly 37 full test prices with one CBC row", () => {
    expect(ALL_TEST_PRICES).toHaveLength(37);
    expect(ALL_TEST_PRICES.filter((item) => item.test.includes("CBC"))).toEqual([
      { test: "CBC", price: "₹400" },
    ]);
  });

  it("keeps the required first 12 tests in order", () => {
    expect(ALL_TEST_PRICES.slice(0, 12).map((item) => item.test)).toEqual([
      "Blood sugar fasting (BSF)",
      "Blood sugar PP (BSPP)",
      "Blood sugar random (BSR)",
      "CBC",
      "LFT",
      "KFT",
      "HIV",
      "HCV",
      "HBsAg",
      "Dengue",
      "Malaria",
      "Widal",
    ]);
  });

  it.each([
    ["Blood sugar fasting (BSF)", "₹50"],
    ["Blood sugar PP (BSPP)", "₹50"],
    ["Blood sugar random (BSR)", "₹50"],
    ["HbA1c", "₹700"],
    ["CBC", "₹400"],
    ["ESR", "₹150"],
    ["BT/CT (bleeding and clotting time)", "₹100"],
    ["Prothrombin time", "₹1,200"],
    ["Blood grouping", "₹50"],
    ["LFT", "₹600"],
    ["SGOT", "₹100"],
    ["SGPT", "₹100"],
    ["Serum bilirubin", "₹100"],
    ["Alkaline phosphatase", "₹350"],
    ["KFT", "₹700"],
    ["Creatinine", "₹100"],
    ["Uric acid", "₹300"],
    ["Sodium, potassium, calcium", "₹500"],
    ["Serum calcium (alone)", "₹350"],
    ["Amylase", "₹400"],
    ["Lipid profile", "₹600"],
    ["CRP", "₹400"],
    ["RF (rheumatoid factor)", "₹200"],
    ["ASO", "₹300"],
    ["Thyroid profile", "₹600"],
    ["Vitamin D", "₹1,200"],
    ["Vitamin B12", "₹1,000"],
    ["HIV", "₹300"],
    ["HCV", "₹300"],
    ["HBsAg", "₹200"],
    ["Dengue", "₹1,000"],
    ["Malaria", "₹1,200"],
    ["Widal", "₹50"],
    ["Urine routine", "₹50"],
    ["Urine culture", "₹200"],
    ["Semen analysis", "₹300"],
    ["Stool Routine", "₹300"],
  ])("keeps the supplied full-list price for %s", (test, price) => {
    expect(ALL_TEST_PRICES.find((item) => item.test === test)?.price).toBe(price);
  });
});
