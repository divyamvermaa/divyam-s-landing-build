// Health packages. A package price is the sum of the tests inside it: no bundle markup,
// no struck-out price. src/test/package-data.test.ts checks every sum against prices.ts.

export type PackageName =
  | "Basic Health Check"
  | "Fever Panel"
  | "Liver and Kidney Check"
  | "Pre-Surgery Check"
  | "Full Body Checkup"
  | "Full Body + Vitamins"
  | "Diabetes Care"
  | "Women's Wellness"
  | "Senior Citizen (50+)"
  | "Child Health Check (0 to 10)";

export type HealthPackage = {
  name: PackageName;
  /** Exact test names from ALL_TEST_PRICES in src/data/prices.ts. */
  tests: string[];
  price: string;
};

export type ReportTime = "Same day" | "1 to 2 days";

/**
 * Report time per package, confirmed by Divyam on 3 Dec 2026. "Same day" is never a
 * blanket claim: a package with thyroid, HbA1c or vitamin D takes 1 to 2 days.
 * src/test/package-data.test.ts checks these.
 */
export const PACKAGE_REPORT_TIME: Record<PackageName, ReportTime> = {
  "Basic Health Check": "Same day",
  "Fever Panel": "Same day",
  "Pre-Surgery Check": "Same day",
  "Liver and Kidney Check": "Same day",
  "Full Body Checkup": "1 to 2 days",
  "Full Body + Vitamins": "1 to 2 days",
  "Women's Wellness": "1 to 2 days",
  "Senior Citizen (50+)": "1 to 2 days",
  "Child Health Check (0 to 10)": "1 to 2 days",
  "Diabetes Care": "1 to 2 days",
};

/** Tests that need an empty stomach, so the card can say so. */
const EMPTY_STOMACH_TESTS = new Set(["Blood sugar fasting (BSF)", "Lipid profile"]);

export function needsEmptyStomach(name: PackageName) {
  return PACKAGES[name].tests.some((test) => EMPTY_STOMACH_TESTS.has(test));
}

/**
 * Body-system groups for the opening package cards (Vively-style). Plain words first.
 * Every package test must belong to exactly one group; the test checks it.
 */
export const TEST_GROUPS: { name: string; line: string; tests: string[] }[] = [
  {
    name: "Blood health",
    line: "How your blood carries oxygen and fights infection",
    tests: ["CBC", "ESR", "Blood grouping"],
  },
  {
    name: "Sugar",
    line: "Today's sugar and the 3-month average",
    tests: ["Blood sugar fasting (BSF)", "Blood sugar PP (BSPP)", "HbA1c"],
  },
  { name: "Liver", line: "How your liver is handling food and medicines", tests: ["LFT"] },
  {
    name: "Kidneys",
    line: "How well your kidneys clean your blood",
    tests: ["KFT", "Creatinine", "Urine routine", "Sodium, potassium, calcium"],
  },
  { name: "Heart", line: "Cholesterol and the fats in your blood", tests: ["Lipid profile"] },
  { name: "Thyroid", line: "The gland behind energy, weight and mood", tests: ["Thyroid profile"] },
  {
    name: "Vitamins",
    line: "Behind tiredness, hair fall and weak bones",
    tests: ["Vitamin D", "Vitamin B12"],
  },
  {
    name: "Fever and infection",
    line: "What is behind a fever that will not settle",
    tests: ["CRP", "Dengue", "Malaria", "Widal"],
  },
  {
    name: "Before surgery",
    line: "Infections a hospital checks before an operation",
    tests: ["HIV", "HBsAg", "HCV"],
  },
  { name: "Stomach", line: "Infection or worms in the gut", tests: ["Stool Routine"] },
];

export function groupsFor(name: PackageName) {
  const tests = PACKAGES[name].tests;
  return TEST_GROUPS.map((group) => ({
    ...group,
    tests: group.tests.filter((test) => tests.includes(test)),
  })).filter((group) => group.tests.length > 0);
}

const BASIC = ["CBC", "Blood sugar fasting (BSF)", "LFT", "KFT", "Urine routine"];
const FULL_BODY = [...BASIC, "Lipid profile", "Thyroid profile", "HbA1c"];
const FULL_BODY_VITAMINS = [...FULL_BODY, "Vitamin D", "Vitamin B12"];

export const PACKAGES: Record<PackageName, HealthPackage> = {
  "Basic Health Check": { name: "Basic Health Check", tests: BASIC, price: "₹1,800" },
  "Fever Panel": {
    name: "Fever Panel",
    tests: ["CBC", "CRP", "Dengue", "Malaria", "Widal", "Urine routine"],
    price: "₹3,100",
  },
  "Liver and Kidney Check": {
    name: "Liver and Kidney Check",
    tests: ["LFT", "KFT", "Sodium, potassium, calcium"],
    price: "₹1,800",
  },
  "Pre-Surgery Check": {
    name: "Pre-Surgery Check",
    tests: [
      "HIV",
      "HBsAg",
      "HCV",
      "CBC",
      "Blood grouping",
      "Blood sugar fasting (BSF)",
      "Creatinine",
    ],
    price: "₹1,400",
  },
  "Full Body Checkup": { name: "Full Body Checkup", tests: FULL_BODY, price: "₹3,700" },
  "Full Body + Vitamins": {
    name: "Full Body + Vitamins",
    tests: FULL_BODY_VITAMINS,
    price: "₹5,900",
  },
  "Diabetes Care": {
    name: "Diabetes Care",
    tests: [
      "Blood sugar fasting (BSF)",
      "Blood sugar PP (BSPP)",
      "HbA1c",
      "KFT",
      "Lipid profile",
      "Urine routine",
    ],
    price: "₹2,150",
  },
  "Women's Wellness": {
    name: "Women's Wellness",
    tests: ["CBC", "Thyroid profile", "Vitamin D", "Vitamin B12", "Blood sugar fasting (BSF)"],
    price: "₹3,250",
  },
  "Senior Citizen (50+)": {
    name: "Senior Citizen (50+)",
    tests: [...FULL_BODY_VITAMINS, "Sodium, potassium, calcium", "CRP"],
    price: "₹6,800",
  },
  "Child Health Check (0 to 10)": {
    name: "Child Health Check (0 to 10)",
    tests: ["CBC", "ESR", "Urine routine", "Stool Routine", "Vitamin D", "Blood grouping"],
    price: "₹2,150",
  },
};

export type PackageCard = {
  package: PackageName;
  /** The line on the card, exactly as in the copy doc. It changes by tab. */
  line: string;
};

export type PackageTab = {
  tab: "Children" | "Men" | "Women" | "Parents 50+";
  cards: PackageCard[];
};

/** Section 7 tabs, Children first. */
export const PACKAGE_TABS: PackageTab[] = [
  {
    tab: "Children",
    cards: [
      { package: "Child Health Check (0 to 10)", line: "Growth, appetite and repeated fevers" },
      { package: "Fever Panel", line: "Fever that will not settle in three days" },
    ],
  },
  {
    tab: "Men",
    cards: [
      { package: "Full Body Checkup", line: "The yearly one, if you have not had one" },
      { package: "Full Body + Vitamins", line: "Adds vitamin D and B12 for tiredness" },
      { package: "Diabetes Care", line: "Sugar already high, or it runs in the family" },
    ],
  },
  {
    tab: "Women",
    cards: [
      { package: "Women's Wellness", line: "Blood count, thyroid and the usual checks" },
      { package: "Full Body + Vitamins", line: "Tiredness, hair fall, weak bones" },
      { package: "Basic Health Check", line: "The short one, to start somewhere" },
    ],
  },
  {
    tab: "Parents 50+",
    cards: [
      { package: "Senior Citizen (50+)", line: "The full picture, once a year" },
      { package: "Diabetes Care", line: "Sugar watched properly, not by guess" },
      { package: "Liver and Kidney Check", line: "For anyone on long-running medicines" },
    ],
  },
];

/** "Booked for a reason, not a routine?" line under the tabs. */
export const REASON_PACKAGES: PackageName[] = ["Pre-Surgery Check", "Fever Panel"];

/** The wider Parents' health check card at the end of section 7. */
export const PARENTS_CARD_PACKAGE: PackageName = "Senior Citizen (50+)";
