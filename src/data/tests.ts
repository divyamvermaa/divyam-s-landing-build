export type TestLocation = "own" | "partner";

export type DiagnosticTest = {
  name: string;
  location: TestLocation;
};

export type TestDepartment = {
  name: string;
  tests: DiagnosticTest[];
};

export const TEST_DEPARTMENTS: TestDepartment[] = [
  {
    name: "Blood",
    tests: [
      { name: "CBC", location: "own" },
      { name: "Haemoglobin", location: "own" },
      { name: "ESR", location: "own" },
      { name: "Blood group", location: "own" },
      { name: "BT/CT", location: "own" },
      { name: "Prothrombin time", location: "partner" },
    ],
  },
  {
    name: "Diabetes",
    tests: [
      { name: "Blood sugar (fasting / PP / random)", location: "own" },
      { name: "HbA1c", location: "partner" },
    ],
  },
  {
    name: "Liver",
    tests: [
      { name: "LFT", location: "own" },
      { name: "SGOT", location: "own" },
      { name: "SGPT", location: "own" },
      { name: "Serum bilirubin", location: "own" },
      { name: "Alkaline phosphatase", location: "own" },
    ],
  },
  {
    name: "Kidney",
    tests: [
      { name: "KFT", location: "own" },
      { name: "Creatinine", location: "own" },
      { name: "Uric acid", location: "own" },
      { name: "Sodium, potassium, calcium", location: "own" },
    ],
  },
  { name: "Pancreas", tests: [{ name: "Amylase", location: "partner" }] },
  { name: "Heart", tests: [{ name: "Lipid profile", location: "partner" }] },
  {
    name: "Joints",
    tests: [
      { name: "RF (rheumatoid factor)", location: "own" },
      { name: "ASO", location: "own" },
    ],
  },
  {
    name: "Fever and infection",
    tests: [
      { name: "Dengue", location: "own" },
      { name: "Malaria", location: "own" },
      { name: "Widal (typhoid)", location: "own" },
      { name: "CRP", location: "own" },
    ],
  },
  {
    name: "Infection screening",
    tests: [
      { name: "HIV", location: "own" },
      { name: "HBsAg (Hepatitis B)", location: "own" },
      { name: "HCV (Hepatitis C)", location: "own" },
    ],
  },
  {
    name: "Urine and stool",
    tests: [
      { name: "Urine routine", location: "own" },
      { name: "Stool routine", location: "own" },
    ],
  },
  {
    name: "Thyroid and hormones",
    tests: [
      { name: "Thyroid profile (T3, T4, TSH)", location: "partner" },
      { name: "Testosterone", location: "partner" },
      { name: "Estradiol", location: "partner" },
    ],
  },
  { name: "Fertility", tests: [{ name: "Semen analysis", location: "own" }] },
  {
    name: "Vitamins",
    tests: [
      { name: "Vitamin D", location: "partner" },
      { name: "Vitamin B12", location: "partner" },
    ],
  },
  {
    name: "Culture and molecular",
    tests: [
      { name: "Urine and blood culture", location: "partner" },
      { name: "RT-PCR", location: "partner" },
    ],
  },
];