// Every price shown on the page lives in this module. Exact values are covered by
// src/test/price-data.test.ts, so a change here needs its test changed in the same commit.

export type TestPrice = {
  test: string;
  price: string;
};

export const HOME_COLLECTION_CHARGE = "₹150";

/** The full list behind "See all tests and prices". */
export const ALL_TEST_PRICES: TestPrice[] = [
  { test: "Blood sugar fasting (BSF)", price: "₹50" },
  { test: "Blood sugar PP (BSPP)", price: "₹50" },
  { test: "Blood sugar random (BSR)", price: "₹50" },
  { test: "CBC", price: "₹400" },
  { test: "LFT", price: "₹600" },
  { test: "KFT", price: "₹700" },
  { test: "HIV", price: "₹300" },
  { test: "HCV", price: "₹300" },
  { test: "HBsAg", price: "₹200" },
  { test: "Dengue", price: "₹1,000" },
  { test: "Malaria", price: "₹1,200" },
  { test: "Widal", price: "₹50" },
  { test: "HbA1c", price: "₹700" },
  { test: "ESR", price: "₹150" },
  { test: "BT/CT (bleeding and clotting time)", price: "₹100" },
  { test: "Prothrombin time", price: "₹1,200" },
  { test: "Blood grouping", price: "₹50" },
  { test: "SGOT", price: "₹100" },
  { test: "SGPT", price: "₹100" },
  { test: "Serum bilirubin", price: "₹100" },
  { test: "Alkaline phosphatase", price: "₹350" },
  { test: "Creatinine", price: "₹100" },
  { test: "Uric acid", price: "₹300" },
  { test: "Sodium, potassium, calcium", price: "₹500" },
  { test: "Serum calcium (alone)", price: "₹350" },
  { test: "Amylase", price: "₹400" },
  { test: "Lipid profile", price: "₹600" },
  { test: "CRP", price: "₹400" },
  { test: "RF (rheumatoid factor)", price: "₹200" },
  { test: "ASO", price: "₹300" },
  { test: "Thyroid profile", price: "₹600" },
  { test: "Vitamin D", price: "₹1,200" },
  { test: "Vitamin B12", price: "₹1,000" },
  { test: "Urine routine", price: "₹50" },
  { test: "Urine culture", price: "₹200" },
  { test: "Semen analysis", price: "₹300" },
  { test: "Stool Routine", price: "₹300" },
];

export type PriceTableRow = {
  /** Common name first, technical name in brackets, exactly as in the copy doc. */
  label: string;
  price: string;
  /** True when one price applies to each of several tests ("₹50 each"). */
  each?: boolean;
  /** Full-list entries this row stands for. Their prices must equal `price`. */
  covers: string[];
  /** Gets a light brass highlight in fever season (July to November). */
  feverSeason?: boolean;
};

/** The 12-row price table in section 5, in copy-doc order. */
export const PRICE_TABLE: PriceTableRow[] = [
  {
    label: "Sugar test (fasting, after food or random)",
    price: "₹50",
    each: true,
    covers: ["Blood sugar fasting (BSF)", "Blood sugar PP (BSPP)", "Blood sugar random (BSR)"],
  },
  { label: "Complete blood count (CBC)", price: "₹400", covers: ["CBC"] },
  { label: "Thyroid test (T3, T4, TSH)", price: "₹600", covers: ["Thyroid profile"] },
  { label: "Liver test (LFT)", price: "₹600", covers: ["LFT"] },
  { label: "Kidney test (KFT)", price: "₹700", covers: ["KFT"] },
  { label: "Cholesterol test (lipid profile)", price: "₹600", covers: ["Lipid profile"] },
  { label: "3-month sugar (HbA1c)", price: "₹700", covers: ["HbA1c"] },
  { label: "Vitamin D", price: "₹1,200", covers: ["Vitamin D"] },
  { label: "Vitamin B12", price: "₹1,000", covers: ["Vitamin B12"] },
  { label: "Dengue", price: "₹1,000", covers: ["Dengue"], feverSeason: true },
  { label: "Malaria", price: "₹1,200", covers: ["Malaria"], feverSeason: true },
  { label: "Typhoid (Widal)", price: "₹50", covers: ["Widal"], feverSeason: true },
];

export function displayPrice(row: PriceTableRow) {
  return row.each ? `${row.price} each` : row.price;
}

export function priceToNumber(price: string) {
  return Number(price.replace(/[₹,]/g, ""));
}

export function numberToPrice(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export function getTestPrice(test: string) {
  return ALL_TEST_PRICES.find((item) => item.test === test)?.price;
}

/** Months (0-based) when dengue, malaria and typhoid rows are highlighted: July to November. */
export const FEVER_SEASON_MONTHS = [6, 7, 8, 9, 10] as const;

export function isFeverSeason(date: Date) {
  return (FEVER_SEASON_MONTHS as readonly number[]).includes(date.getMonth());
}
