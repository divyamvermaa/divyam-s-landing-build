// The searchable test databank, from the "Test databank" tab of the copy doc.
// Tests are grouped by what the patient needs, never by machine or by where they run.
// Nothing in this module records which tests are run in-house: the page must never show it.

import { getTestPrice } from "@/data/prices";
import type { PackageName } from "@/data/packages";

export type DiagnosticTest = {
  /** Search name, exactly as in the databank. */
  name: string;
  group: string;
  /** Exact name in ALL_TEST_PRICES when the test is on the price list. */
  priceRef?: string;
};

// Each group's tests, in databank order. One CBC entry replaces the databank's
// "CBC (22 parameters)" and "CBC detailed (27 parameters)": since 25 Oct the lab
// runs one CBC at one price.
const GROUPS: [group: string, tests: string[]][] = [
  [
    "Blood counts",
    [
      "Complete blood count (CBC)",
      "Haemoglobin (Hb)",
      "Platelet count",
      "TLC / DLC",
      "PCV (haematocrit)",
      "ESR",
      "Peripheral smear (PBS)",
      "Absolute counts (ANC, ALC, AEC, AMC)",
      "Reticulocyte count",
      "Malaria parasite smear (MP)",
      "Microfilaria smear (MF)",
      "Bleeding and clotting time (BT/CT)",
      "Sickling test",
      "G6PD screen",
      "Osmotic fragility",
      "Hb electrophoresis, thalassaemia screen",
    ],
  ],
  [
    "Blood group and transfusion",
    [
      "Blood group (ABO, Rh)",
      "Cross-match",
      "Coombs test, direct",
      "Coombs test, indirect",
      "Rh antibody titre",
    ],
  ],
  [
    "Sugar",
    [
      "Fasting sugar (FBS)",
      "After-food sugar (PPBS)",
      "Random sugar (RBS)",
      "Glucose tolerance test (OGTT)",
      "Pregnancy sugar test, GCT",
      "3-month sugar (HbA1c)",
      "Fasting insulin",
      "C-peptide",
    ],
  ],
  [
    "Liver",
    [
      "Liver test (LFT)",
      "Bilirubin (total, direct, indirect)",
      "SGOT",
      "SGPT",
      "Alkaline phosphatase (ALP)",
      "GGT",
      "Total protein",
      "Albumin",
      "A/G ratio",
    ],
  ],
  [
    "Kidney and minerals",
    [
      "Kidney test (KFT)",
      "Creatinine",
      "Urea / BUN",
      "Uric acid",
      "Electrolytes (sodium, potassium, chloride)",
      "Calcium",
      "Phosphorus",
      "Magnesium",
    ],
  ],
  [
    "Heart and cholesterol",
    [
      "Cholesterol test (lipid profile)",
      "CK-Total",
      "CK-MB",
      "LDH",
      "Troponin I",
      "Troponin T",
      "Myoglobin",
      "D-dimer",
      "BNP / NT-proBNP",
      "hs-CRP",
      "Homocysteine",
      "Lipoprotein(a)",
    ],
  ],
  ["Pancreas", ["Amylase", "Lipase"]],
  [
    "Inflammation and joints",
    [
      "CRP",
      "RA factor (RF)",
      "ASO",
      "C3",
      "C4",
      "Anti-CCP",
      "ANA",
      "Anti-dsDNA",
      "HLA-B27",
      "Procalcitonin",
    ],
  ],
  [
    "Fever rapid tests",
    [
      "Dengue (NS1, IgG/IgM)",
      "Malaria antigen card, Pf/Pv",
      "Typhoid (Widal)",
      "Typhidot",
      "Chikungunya",
      "Leptospira",
      "Scrub typhus",
      "Kala-azar (rK39)",
      "Influenza A and B",
      "COVID-19 antigen",
      "Filaria antigen card",
    ],
  ],
  [
    "Infection screening",
    [
      "HIV 1 and 2",
      "Hepatitis B, Australia antigen (HBsAg)",
      "Hepatitis C (HCV)",
      "Syphilis (VDRL)",
      "Hepatitis A IgM, jaundice",
      "Hepatitis E IgM, jaundice",
      "Hepatitis B profile: HBeAg, anti-HBs, anti-HBc",
      "H. pylori antibody",
      "TORCH panel",
    ],
  ],
  [
    "Urine",
    [
      "Urine routine (R/M)",
      "Urine sugar",
      "Urine ketones",
      "Bile salts and pigments",
      "Urine pregnancy test (UPT)",
      "24-hour urine protein",
      "Urine creatinine",
      "Protein/creatinine ratio",
      "Urine microalbumin",
      "Urine uric acid",
      "Bence Jones protein",
    ],
  ],
  [
    "Stool",
    [
      "Stool routine",
      "Occult blood (FOBT)",
      "Hanging drop, cholera",
      "H. pylori stool antigen",
      "Rotavirus",
      "Adenovirus",
      "C. difficile toxin",
      "E. histolytica antigen",
      "Giardia antigen",
      "Cryptosporidium",
      "Calprotectin",
      "Lactoferrin",
    ],
  ],
  [
    "Semen and body fluids",
    [
      "Semen analysis",
      "Semen culture",
      "CSF, pleural, ascitic or synovial fluid analysis",
      "Body fluid for cancer cells",
      "ADA, adenosine deaminase",
    ],
  ],
  [
    "Cultures, stains and TB",
    [
      "Urine culture",
      "Blood culture",
      "Pus or wound swab culture",
      "Sputum culture",
      "Throat or nasal swab culture",
      "Ear or eye discharge culture",
      "Stool culture",
      "Fungal culture",
      "Vaginal swab culture",
      "Gram stain",
      "Sputum AFB, TB",
      "KOH, fungus",
      "Albert stain",
      "India ink",
      "Slit skin smear, leprosy",
      "Mantoux, TB skin test",
    ],
  ],
  [
    "Thyroid",
    [
      "Thyroid test (T3, T4, TSH)",
      "TSH alone",
      "Free T3",
      "Free T4",
      "Anti-TPO",
      "Anti-thyroglobulin",
      "Thyroglobulin",
      "Newborn TSH",
    ],
  ],
  [
    "Hormones and fertility",
    [
      "Pregnancy blood test (beta hCG)",
      "LH",
      "FSH",
      "Prolactin",
      "AMH",
      "Progesterone",
      "Estradiol (E2)",
      "Testosterone (total, free)",
      "DHEA-S",
      "SHBG",
      "17-OHP",
      "Androstenedione",
      "Cortisol",
      "Growth hormone",
      "ACTH",
      "PTH",
      "Aldosterone and renin",
    ],
  ],
  [
    "Vitamins, iron and minerals",
    [
      "Vitamin D",
      "Vitamin B12",
      "Active B12",
      "Folic acid",
      "Vitamin A",
      "Vitamin E",
      "Vitamin K1",
      "Vitamin B1",
      "Vitamin B6",
      "Vitamin C",
      "Iron profile (iron, TIBC, transferrin)",
      "Ferritin",
      "Zinc",
      "Copper",
      "Selenium",
      "Heavy metals (lead, arsenic, mercury, cadmium, aluminium)",
    ],
  ],
  [
    "Pregnancy screening",
    ["Double marker", "Triple marker", "Quadruple marker", "NIPT", "Antenatal profile"],
  ],
  [
    "Cancer markers",
    [
      "PSA (total, free)",
      "CEA",
      "CA-125",
      "CA 19-9",
      "CA 15-3",
      "AFP",
      "Beta-2 microglobulin",
      "Chromogranin A",
      "Calcitonin",
      "Protein electrophoresis (SPEP)",
      "Immunofixation (IFE)",
    ],
  ],
  [
    "Allergy and immunity",
    [
      "Total IgE",
      "Allergy panels (food, dust, inhalants)",
      "Immunoglobulins (IgG, IgA, IgM)",
      "Celiac test (tTG)",
      "ANCA",
      "Antiphospholipid antibodies",
    ],
  ],
  [
    "Clotting",
    [
      "PT / INR",
      "APTT",
      "Thrombin time",
      "Fibrinogen",
      "Factor VIII and IX",
      "Protein C",
      "Protein S",
      "Antithrombin III",
    ],
  ],
  [
    "PCR and viral load",
    [
      "COVID-19 RT-PCR",
      "Hepatitis B viral load",
      "Hepatitis C viral load and genotype",
      "HIV-1 viral load",
      "TB GeneXpert or Truenat",
      "Respiratory PCR panel",
      "Gut infection PCR panel",
      "STI PCR panel",
      "HPV DNA",
      "Dengue, chikungunya and Zika PCR",
    ],
  ],
  ["Genetics", ["BCR-ABL", "BRCA1 and BRCA2", "JAK2", "K-Ras, N-Ras, EGFR", "Karyotyping"]],
  [
    "Biopsy and cytology",
    ["Biopsy (histopathology)", "IHC", "Pap smear", "FNAC, needle test for a lump", "Cell block"],
  ],
];

/** Databank name → exact ALL_TEST_PRICES name, for tests on the price list. */
const PRICE_REFS: Record<string, string> = {
  "Complete blood count (CBC)": "CBC",
  ESR: "ESR",
  "Bleeding and clotting time (BT/CT)": "BT/CT (bleeding and clotting time)",
  "Blood group (ABO, Rh)": "Blood grouping",
  "Fasting sugar (FBS)": "Blood sugar fasting (BSF)",
  "After-food sugar (PPBS)": "Blood sugar PP (BSPP)",
  "Random sugar (RBS)": "Blood sugar random (BSR)",
  "3-month sugar (HbA1c)": "HbA1c",
  "Liver test (LFT)": "LFT",
  "Bilirubin (total, direct, indirect)": "Serum bilirubin",
  SGOT: "SGOT",
  SGPT: "SGPT",
  "Alkaline phosphatase (ALP)": "Alkaline phosphatase",
  "Kidney test (KFT)": "KFT",
  Creatinine: "Creatinine",
  "Uric acid": "Uric acid",
  Calcium: "Serum calcium (alone)",
  "Cholesterol test (lipid profile)": "Lipid profile",
  Amylase: "Amylase",
  CRP: "CRP",
  "RA factor (RF)": "RF (rheumatoid factor)",
  ASO: "ASO",
  "Dengue (NS1, IgG/IgM)": "Dengue",
  "Malaria antigen card, Pf/Pv": "Malaria",
  "Typhoid (Widal)": "Widal",
  "HIV 1 and 2": "HIV",
  "Hepatitis B, Australia antigen (HBsAg)": "HBsAg",
  "Hepatitis C (HCV)": "HCV",
  "Urine routine (R/M)": "Urine routine",
  "Stool routine": "Stool Routine",
  "Semen analysis": "Semen analysis",
  "Urine culture": "Urine culture",
  "Thyroid test (T3, T4, TSH)": "Thyroid profile",
  "Vitamin D": "Vitamin D",
  "Vitamin B12": "Vitamin B12",
  "PT / INR": "Prothrombin time",
};

export const TEST_GROUPS = GROUPS.map(([group]) => group);

export const TEST_CATALOGUE: DiagnosticTest[] = GROUPS.flatMap(([group, tests]) =>
  tests.map((name) => ({
    name,
    group,
    ...(PRICE_REFS[name] ? { priceRef: PRICE_REFS[name] } : {}),
  })),
);

export function getTestByName(name: string) {
  return TEST_CATALOGUE.find((item) => item.name === name);
}

/** The price shown in search, only for tests on the price list. */
export function getSearchPrice(test: DiagnosticTest) {
  return test.priceRef ? getTestPrice(test.priceRef) : undefined;
}

export type EverydayWord = {
  words: string[];
  tests: string[];
};

/** "Everyday words the search must understand", from the databank tab. */
export const EVERYDAY_WORDS: EverydayWord[] = [
  {
    words: ["pregnancy", "pregnant"],
    tests: [
      "Urine pregnancy test (UPT)",
      "Pregnancy blood test (beta hCG)",
      "Double marker",
      "Antenatal profile",
    ],
  },
  {
    words: ["jaundice", "peeliya"],
    tests: [
      "Liver test (LFT)",
      "Bilirubin (total, direct, indirect)",
      "Hepatitis A IgM, jaundice",
      "Hepatitis E IgM, jaundice",
      "Hepatitis B, Australia antigen (HBsAg)",
    ],
  },
  { words: ["lump", "gaanth"], tests: ["FNAC, needle test for a lump", "Biopsy (histopathology)"] },
  {
    words: ["sugar", "diabetes"],
    tests: [
      "Fasting sugar (FBS)",
      "After-food sugar (PPBS)",
      "Random sugar (RBS)",
      "3-month sugar (HbA1c)",
      "Glucose tolerance test (OGTT)",
      "Pregnancy sugar test, GCT",
      "Urine sugar",
    ],
  },
  {
    words: ["fever", "bukhaar", "typhoid"],
    tests: [
      "Dengue (NS1, IgG/IgM)",
      "Malaria antigen card, Pf/Pv",
      "Malaria parasite smear (MP)",
      "Typhoid (Widal)",
      "Typhidot",
      "Complete blood count (CBC)",
      "CRP",
    ],
  },
  {
    words: ["tb"],
    tests: [
      "Sputum AFB, TB",
      "Mantoux, TB skin test",
      "TB GeneXpert or Truenat",
      "ADA, adenosine deaminase",
    ],
  },
  {
    words: ["cholesterol", "heart"],
    tests: ["Cholesterol test (lipid profile)", "hs-CRP", "Troponin I", "Troponin T"],
  },
  {
    words: ["periods", "pcod"],
    tests: ["LH", "FSH", "Prolactin", "AMH", "Thyroid test (T3, T4, TSH)"],
  },
  {
    words: ["khoon ki kami", "anaemia", "anemia"],
    tests: [
      "Haemoglobin (Hb)",
      "Complete blood count (CBC)",
      "Iron profile (iron, TIBC, transferrin)",
      "Ferritin",
      "Vitamin B12",
    ],
  },
  {
    words: ["australia antigen", "hepatitis"],
    tests: [
      "Hepatitis B, Australia antigen (HBsAg)",
      "Hepatitis B profile: HBeAg, anti-HBs, anti-HBc",
      "Hepatitis B viral load",
      "Hepatitis A IgM, jaundice",
      "Hepatitis E IgM, jaundice",
    ],
  },
];

export type TestChip = {
  label: string;
  tests: string[];
  package?: PackageName;
};

const testsInGroup = (group: string) =>
  TEST_CATALOGUE.filter((test) => test.group === group).map((test) => test.name);

const everyday = (word: string) =>
  EVERYDAY_WORDS.find((entry) => entry.words.includes(word))?.tests ?? [];

/** The nine "Find your test" chips in section 5, in copy-doc order. */
export const TEST_CHIPS: TestChip[] = [
  {
    label: "Full body",
    tests: [
      "Complete blood count (CBC)",
      "Fasting sugar (FBS)",
      "Liver test (LFT)",
      "Kidney test (KFT)",
      "Urine routine (R/M)",
      "Cholesterol test (lipid profile)",
      "Thyroid test (T3, T4, TSH)",
      "3-month sugar (HbA1c)",
    ],
    package: "Full Body Checkup",
  },
  { label: "Sugar", tests: everyday("sugar"), package: "Diabetes Care" },
  { label: "Fever", tests: everyday("fever"), package: "Fever Panel" },
  { label: "Thyroid", tests: testsInGroup("Thyroid") },
  {
    label: "Vitamins",
    tests: testsInGroup("Vitamins, iron and minerals"),
    package: "Full Body + Vitamins",
  },
  { label: "Pregnancy", tests: everyday("pregnancy") },
  { label: "Liver", tests: testsInGroup("Liver"), package: "Liver and Kidney Check" },
  {
    label: "Kidney",
    tests: testsInGroup("Kidney and minerals"),
    package: "Liver and Kidney Check",
  },
  {
    // Smoking, drinking, junk food and long desk hours. The label stays neutral.
    label: "Lifestyle check",
    tests: [
      "Fasting sugar (FBS)",
      "3-month sugar (HbA1c)",
      "Cholesterol test (lipid profile)",
      "Liver test (LFT)",
      "Uric acid",
      "Vitamin D",
      "Vitamin B12",
    ],
  },
];

function normalize(value: string) {
  return value.toLocaleLowerCase().replace(/[\s.\-/(),:]/g, "");
}

/** Finds short names, full names and everyday words. */
export function searchTests(query: string): DiagnosticTest[] {
  const q = normalize(query.trim());
  if (q.length < 2) return [];

  const names = new Set<string>();
  for (const entry of EVERYDAY_WORDS) {
    if (
      entry.words.some((word) => normalize(word).startsWith(q) || q.startsWith(normalize(word)))
    ) {
      entry.tests.forEach((name) => names.add(name));
    }
  }
  for (const test of TEST_CATALOGUE) {
    if (
      normalize(test.name).includes(q) ||
      (test.priceRef && normalize(test.priceRef).includes(q))
    ) {
      names.add(test.name);
    }
  }
  return TEST_CATALOGUE.filter((test) => names.has(test.name));
}
