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
