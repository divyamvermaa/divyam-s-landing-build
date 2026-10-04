export type HealthPackage = {
  name: string;
  forWhom: string;
  includes: string;
  price: string;
};

export const SAME_DAY_PACKAGES: HealthPackage[] = [
  {
    name: "Basic Health Check",
    forWhom: "A yearly check-up",
    includes: "CBC, fasting sugar, LFT, KFT, urine routine",
    price: "₹1,700",
  },
  {
    name: "Fever Panel",
    forWhom: "Fever for 2 days or more",
    includes: "CBC, CRP, dengue, malaria, Widal, urine routine",
    price: "₹3,000",
  },
  {
    name: "Liver and Kidney Check",
    forWhom: "Tiredness, swelling, long-term medicines",
    includes: "LFT, KFT, sodium, potassium, calcium",
    price: "₹1,800",
  },
  {
    name: "Pre-Surgery Check",
    forWhom: "Before an operation",
    includes: "HIV, HBsAg, HCV, CBC, blood group, fasting sugar, creatinine",
    price: "₹1,300",
  },
];

export const FULL_BODY_PACKAGES: HealthPackage[] = [
  {
    name: "Full Body Checkup",
    forWhom: "A thorough yearly check",
    includes: "Basic Health Check + lipid profile, thyroid profile, HbA1c",
    price: "₹3,600",
  },
  {
    name: "Full Body + Vitamins",
    forWhom: "Tiredness, body pain, hair fall",
    includes: "Full Body Checkup + vitamin D, vitamin B12",
    price: "₹5,800",
  },
  {
    name: "Diabetes Care",
    forWhom: "Diabetics, or checking your sugar",
    includes: "Fasting and PP sugar, HbA1c, KFT, lipid profile, urine routine",
    price: "₹2,150",
  },
  {
    name: "Women's Wellness",
    forWhom: "Tiredness, hair fall, irregular periods",
    includes: "CBC, thyroid profile, vitamin D, vitamin B12, fasting sugar",
    price: "₹3,150",
  },
  {
    name: "Senior Citizen (50+)",
    forWhom: "A fuller yearly check for parents",
    includes: "Full Body + Vitamins, plus sodium, potassium, calcium, CRP",
    price: "₹6,700",
  },
  {
    name: "Child Health Check (0–10 years)",
    forWhom: "Yearly check-up, frequent fever or tummy trouble, poor appetite",
    includes: "CBC, ESR, urine routine, stool routine, vitamin D, blood group",
    price: "₹2,050",
  },
];