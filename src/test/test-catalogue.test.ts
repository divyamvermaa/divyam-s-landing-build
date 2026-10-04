import { describe, expect, it } from "vitest";

import { CONCERN_TEST_GROUPS, TEST_CATALOGUE } from "@/data/tests";

const EXPECTED_COUNTS: Record<string, number> = {
  Blood: 14,
  Diabetes: 5,
  Liver: 9,
  Kidney: 9,
  Heart: 9,
  Pancreas: 2,
  "Joints and inflammation": 5,
  "Fever and infection": 10,
  "Infection screening": 4,
  Urine: 7,
  Stool: 12,
  Fertility: 1,
  "Body fluids": 1,
  Stains: 5,
  Cultures: 6,
  "Thyroid and hormones": 3,
  Vitamins: 2,
  Molecular: 1,
};

describe("test catalogue", () => {
  it("contains the supplied count for every department", () => {
    const actual = Object.fromEntries(
      Object.keys(EXPECTED_COUNTS).map((department) => [
        department,
        TEST_CATALOGUE.filter((item) => item.department === department).length,
      ]),
    );
    expect(actual).toEqual(EXPECTED_COUNTS);
    expect(TEST_CATALOGUE).toHaveLength(105);
  });

  it.each([
    ["CBC", "own"],
    ["HbA1c", "partner"],
    ["Lipid profile", "partner"],
    ["Thyroid profile (T3, T4, TSH)", "partner"],
  ] as const)("marks %s as %s", (name, location) => {
    expect(TEST_CATALOGUE.find((item) => item.name === name)?.location).toBe(location);
  });

  it("references only catalogue tests from concern groups", () => {
    const names = new Set(TEST_CATALOGUE.map((item) => item.name));
    for (const group of CONCERN_TEST_GROUPS) {
      for (const name of group.tests) expect(names.has(name), `${group.label}: ${name}`).toBe(true);
    }
  });
});