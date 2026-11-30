import { describe, expect, it } from "vitest";

import { PACKAGES, PACKAGE_TABS, PARENTS_CARD_PACKAGE, REASON_PACKAGES } from "@/data/packages";
import { getTestPrice, numberToPrice, priceToNumber } from "@/data/prices";

describe("health package prices", () => {
  it.each([
    ["Basic Health Check", "₹1,800"],
    ["Fever Panel", "₹3,100"],
    ["Liver and Kidney Check", "₹1,800"],
    ["Pre-Surgery Check", "₹1,400"],
    ["Full Body Checkup", "₹3,700"],
    ["Full Body + Vitamins", "₹5,900"],
    ["Diabetes Care", "₹2,150"],
    ["Women's Wellness", "₹3,250"],
    ["Senior Citizen (50+)", "₹6,800"],
    ["Child Health Check (0 to 10)", "₹2,150"],
  ] as const)("keeps the copy-doc price for %s", (name, price) => {
    expect(PACKAGES[name].price).toBe(price);
  });

  it.each(Object.values(PACKAGES).map((item) => [item.name, item] as const))(
    "prices %s as the exact sum of its tests",
    (_name, item) => {
      const total = item.tests.reduce((sum, test) => {
        const price = getTestPrice(test);
        expect(price, `${item.name}: ${test} must be on the price list`).toBeDefined();
        return sum + priceToNumber(price ?? "0");
      }, 0);
      expect(numberToPrice(total)).toBe(item.price);
    },
  );
});

describe("package tabs in section 7", () => {
  it("shows the copy-doc tabs, Children first, with their card lines", () => {
    expect(
      PACKAGE_TABS.map((tab) => [tab.tab, tab.cards.map((card) => [card.package, card.line])]),
    ).toEqual([
      [
        "Children",
        [
          ["Child Health Check (0 to 10)", "Growth, appetite and repeated fevers"],
          ["Fever Panel", "Fever that will not settle in three days"],
        ],
      ],
      [
        "Men",
        [
          ["Full Body Checkup", "The yearly one, if you have not had one"],
          ["Full Body + Vitamins", "Adds vitamin D and B12 for tiredness"],
          ["Diabetes Care", "Sugar already high, or it runs in the family"],
        ],
      ],
      [
        "Women",
        [
          ["Women's Wellness", "Blood count, thyroid and the usual checks"],
          ["Full Body + Vitamins", "Tiredness, hair fall, weak bones"],
          ["Basic Health Check", "The short one, to start somewhere"],
        ],
      ],
      [
        "Parents 50+",
        [
          ["Senior Citizen (50+)", "The full picture, once a year"],
          ["Diabetes Care", "Sugar watched properly, not by guess"],
          ["Liver and Kidney Check", "For anyone on long-running medicines"],
        ],
      ],
    ]);
  });

  it("points the reason line and the parents card at the right packages", () => {
    expect(REASON_PACKAGES).toEqual(["Pre-Surgery Check", "Fever Panel"]);
    expect(PARENTS_CARD_PACKAGE).toBe("Senior Citizen (50+)");
  });
});
