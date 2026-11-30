import { describe, expect, it } from "vitest";

import { PACKAGES } from "@/data/packages";
import { getTestPrice } from "@/data/prices";
import {
  EVERYDAY_WORDS,
  TEST_CATALOGUE,
  TEST_CHIPS,
  TEST_GROUPS,
  getSearchPrice,
  searchTests,
} from "@/data/tests";

const names = new Set(TEST_CATALOGUE.map((item) => item.name));

describe("test databank", () => {
  it("backs the 'Over 200 tests' claim in 24 groups", () => {
    expect(TEST_GROUPS).toHaveLength(24);
    expect(TEST_CATALOGUE.length).toBeGreaterThan(200);
    expect(TEST_CATALOGUE).toHaveLength(225);
    expect(names.size).toBe(TEST_CATALOGUE.length);
  });

  it("records nothing about where a test is run", () => {
    for (const test of TEST_CATALOGUE)
      expect(Object.keys(test).sort()).toEqual(
        test.priceRef ? ["group", "name", "priceRef"] : ["group", "name"],
      );
  });

  it("points every priced test at a real price-list entry", () => {
    for (const test of TEST_CATALOGUE.filter((item) => item.priceRef)) {
      expect(getTestPrice(test.priceRef!), test.name).toBeDefined();
    }
    expect(
      getSearchPrice(TEST_CATALOGUE.find((item) => item.name === "Complete blood count (CBC)")!),
    ).toBe("₹400");
    expect(getSearchPrice(TEST_CATALOGUE.find((item) => item.name === "AMH")!)).toBeUndefined();
  });

  it("references only databank tests from everyday words and chips", () => {
    for (const entry of EVERYDAY_WORDS) {
      for (const name of entry.tests)
        expect(names.has(name), `${entry.words[0]}: ${name}`).toBe(true);
    }
    for (const chip of TEST_CHIPS) {
      expect(chip.tests.length, chip.label).toBeGreaterThan(0);
      for (const name of chip.tests) expect(names.has(name), `${chip.label}: ${name}`).toBe(true);
      if (chip.package) expect(PACKAGES[chip.package], chip.label).toBeDefined();
    }
  });

  it("has the nine copy-doc chips in order", () => {
    expect(TEST_CHIPS.map((chip) => chip.label)).toEqual([
      "Full body",
      "Sugar",
      "Fever",
      "Thyroid",
      "Vitamins",
      "Pregnancy",
      "Liver",
      "Kidney",
      "Lifestyle check",
    ]);
  });

  it.each([
    ["CBC", "Complete blood count (CBC)"],
    ["thyroid", "Thyroid test (T3, T4, TSH)"],
    ["FNAC", "FNAC, needle test for a lump"],
    ["pregnancy", "Pregnancy blood test (beta hCG)"],
    ["jaundice", "Hepatitis E IgM, jaundice"],
    ["lump", "Biopsy (histopathology)"],
    ["typhoid", "Typhidot"],
    ["khoon ki kami", "Ferritin"],
    ["beta hcg", "Pregnancy blood test (beta hCG)"],
  ])("finds %s", (query, expected) => {
    expect(searchTests(query).map((item) => item.name)).toContain(expected);
  });

  it("finds nothing for one letter or an unknown word", () => {
    expect(searchTests("c")).toEqual([]);
    expect(searchTests("zzzz")).toEqual([]);
  });
});
