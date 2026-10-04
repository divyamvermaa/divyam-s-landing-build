import { describe, expect, it } from "vitest";

import { ALL_TEST_PRICES } from "@/data/prices";

describe("test price tables", () => {
  it("contains exactly 37 full test prices", () => {
    expect(ALL_TEST_PRICES).toHaveLength(37);
  });

  it("keeps the required first 12 tests in order", () => {
    expect(ALL_TEST_PRICES.slice(0, 12).map((item) => item.test)).toEqual([
      "Blood sugar fasting (BSF)", "Blood sugar PP (BSPP)", "Blood sugar random (BSR)",
      "CBC", "LFT", "KFT", "HIV", "HCV", "HBsAg", "Dengue", "Malaria", "Widal",
    ]);
  });

  it.each([
    ["Blood sugar fasting (BSF)", "₹50"], ["Blood sugar PP (BSPP)", "₹50"], ["Blood sugar random (BSR)", "₹50"],
    ["HbA1c", "₹700"], ["CBC", "₹300"], ["ESR", "₹150"], ["BT/CT (bleeding and clotting time)", "₹100"],
    ["Prothrombin time", "₹1,200"], ["Blood grouping", "₹50"], ["LFT", "₹600"], ["SGOT", "₹100"],
    ["SGPT", "₹100"], ["Serum bilirubin", "₹100"], ["Alkaline phosphatase", "₹350"], ["KFT", "₹700"],
    ["Creatinine", "₹100"], ["Uric acid", "₹300"], ["Sodium, potassium, calcium", "₹500"],
    ["Serum calcium (alone)", "₹350"], ["Amylase", "₹400"], ["Lipid profile", "₹600"], ["CRP", "₹400"],
    ["RF (rheumatoid factor)", "₹200"], ["ASO", "₹300"], ["Thyroid profile", "₹600"], ["Vitamin D", "₹1,200"],
    ["Vitamin B12", "₹1,000"], ["HIV", "₹300"], ["HCV", "₹300"], ["HBsAg", "₹200"], ["Dengue", "₹1,000"],
    ["Malaria", "₹1,200"], ["Widal", "₹50"], ["Urine routine", "₹50"], ["Urine culture", "₹200"],
    ["Semen analysis", "₹300"], ["Stool Routine", "₹300"],
  ])("keeps the supplied full-list price for %s", (test, price) => {
    expect(ALL_TEST_PRICES.find((item) => item.test === test)?.price).toBe(price);
  });
});