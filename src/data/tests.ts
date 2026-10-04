export type TestLocation = "own" | "partner";

export type DiagnosticTest = {
  name: string;
  department: string;
  location: TestLocation;
  keywords: string[];
};

const test = (
  department: string,
  name: string,
  location: TestLocation,
  keywords: string[] = [],
): DiagnosticTest => ({ name, department, location, keywords });

export const TEST_CATALOGUE: DiagnosticTest[] = [
  test("Blood", "CBC", "own", ["complete blood count", "cbp", "blood count"]),
  test("Blood", "Hb", "own", ["haemoglobin", "hemoglobin"]),
  test("Blood", "ESR", "own", ["sedimentation"]),
  test("Blood", "PBS", "own", ["peripheral smear", "blood smear"]),
  test("Blood", "AEC", "own", ["eosinophil count", "absolute eosinophil"]),
  test("Blood", "ANC / ALC", "own", ["absolute neutrophil", "absolute lymphocyte count"]),
  test("Blood", "Retic count", "own", ["reticulocyte"]),
  test("Blood", "MP smear", "own", ["malaria parasite", "malaria smear"]),
  test("Blood", "MF smear", "own", ["microfilaria", "filaria"]),
  test("Blood", "BT/CT", "own", ["bleeding time", "clotting time"]),
  test("Blood", "Blood group", "own", ["abo", "rh", "blood grouping"]),
  test("Blood", "Cross-match", "own", ["crossmatch", "blood transfusion"]),
  test("Blood", "Coombs test", "own", ["dct", "ict", "direct coombs", "indirect coombs"]),
  test("Blood", "PT/INR", "partner", ["prothrombin time", "inr"]),

  test("Diabetes", "FBS", "own", ["fasting blood sugar", "sugar", "glucose", "bsf"]),
  test("Diabetes", "PPBS", "own", ["post prandial sugar", "pp sugar", "bspp"]),
  test("Diabetes", "RBS", "own", ["random blood sugar", "bsr"]),
  test("Diabetes", "OGTT", "own", ["glucose tolerance"]),
  test("Diabetes", "HbA1c", "partner", ["glycated haemoglobin", "a1c", "3 month sugar"]),

  test("Liver", "LFT", "own", ["liver function test"]),
  test("Liver", "Bilirubin", "own", ["total bilirubin", "direct", "indirect", "jaundice", "serum bilirubin"]),
  test("Liver", "SGOT", "own", ["ast"]),
  test("Liver", "SGPT", "own", ["alt"]),
  test("Liver", "ALP", "own", ["alkaline phosphatase"]),
  test("Liver", "GGT", "own", ["gamma gt"]),
  test("Liver", "Total protein", "own"),
  test("Liver", "Albumin", "own"),
  test("Liver", "A/G ratio", "own", ["albumin globulin"]),

  test("Kidney", "KFT", "own", ["kidney function test", "rft", "renal"]),
  test("Kidney", "Creatinine", "own", ["serum creatinine"]),
  test("Kidney", "Urea", "own", ["blood urea"]),
  test("Kidney", "BUN", "own", ["blood urea nitrogen"]),
  test("Kidney", "Uric acid", "own"),
  test("Kidney", "Electrolytes (Na, K, Cl)", "own", ["sodium", "potassium", "chloride"]),
  test("Kidney", "Calcium", "own", ["serum calcium", "ca"]),
  test("Kidney", "Phosphorus", "own", ["phosphate"]),
  test("Kidney", "Magnesium", "own", ["mg"]),

  test("Heart", "Lipid profile", "partner", ["cholesterol", "triglycerides", "hdl", "ldl"]),
  test("Heart", "CPK", "own", ["ck total", "creatine kinase"]),
  test("Heart", "CK-MB", "own"),
  test("Heart", "LDH", "own", ["lactate dehydrogenase"]),
  test("Heart", "Troponin I", "own", ["trop i", "ctni"]),
  test("Heart", "Troponin T", "own", ["trop t"]),
  test("Heart", "Myoglobin", "own"),
  test("Heart", "D-Dimer", "own"),
  test("Heart", "BNP", "own"),

  test("Pancreas", "Amylase", "partner", ["serum amylase"]),
  test("Pancreas", "Lipase", "partner", ["serum lipase"]),

  test("Joints and inflammation", "CRP", "own", ["c reactive protein"]),
  test("Joints and inflammation", "RF", "own", ["rheumatoid factor", "arthritis"]),
  test("Joints and inflammation", "ASO", "own", ["anti streptolysin"]),
  test("Joints and inflammation", "C3", "own", ["complement"]),
  test("Joints and inflammation", "C4", "own", ["complement"]),

  test("Fever and infection", "Dengue (NS1, IgG/IgM)", "own", ["dengue"]),
  test("Fever and infection", "Malaria", "own", ["malaria rapid", "malaria card"]),
  test("Fever and infection", "Widal", "own", ["typhoid"]),
  test("Fever and infection", "Typhidot", "own", ["typhoid"]),
  test("Fever and infection", "Chikungunya", "own"),
  test("Fever and infection", "Leptospira", "own"),
  test("Fever and infection", "Scrub typhus", "own"),
  test("Fever and infection", "rK39", "own", ["kala azar", "leishmania"]),
  test("Fever and infection", "Influenza A & B", "own", ["flu"]),
  test("Fever and infection", "COVID-19 antigen", "own", ["covid rapid", "rat", "corona"]),

  test("Infection screening", "HIV", "own"),
  test("Infection screening", "HBsAg", "own", ["hepatitis b"]),
  test("Infection screening", "HCV", "own", ["hepatitis c"]),
  test("Infection screening", "VDRL", "own", ["syphilis", "rpr"]),

  test("Urine", "Urine R/M", "own", ["urine routine", "urine test"]),
  test("Urine", "UPT", "own", ["pregnancy test", "urine pregnancy"]),
  test("Urine", "Urine microalbumin", "own", ["microalbumin"]),
  test("Urine", "Urine protein", "own"),
  test("Urine", "Urine creatinine", "own"),
  test("Urine", "UPCR", "own", ["protein creatinine ratio"]),
  test("Urine", "Urine uric acid", "own"),

  test("Stool", "Stool R/M", "own", ["stool routine", "stool test"]),
  test("Stool", "FOBT", "own", ["occult blood", "stool blood"]),
  test("Stool", "Hanging drop", "own", ["cholera", "vibrio"]),
  test("Stool", "H. pylori antigen", "own", ["helicobacter", "stool antigen"]),
  test("Stool", "Rotavirus", "own"),
  test("Stool", "Adenovirus", "own"),
  test("Stool", "C. difficile toxin", "own", ["clostridium"]),
  test("Stool", "E. histolytica antigen", "own", ["amoeba", "entamoeba"]),
  test("Stool", "Giardia antigen", "own"),
  test("Stool", "Cryptosporidium antigen", "own"),
  test("Stool", "Calprotectin", "own"),
  test("Stool", "Lactoferrin", "own"),

  test("Fertility", "Semen analysis", "own", ["sperm count", "seminogram"]),
  test("Body fluids", "Fluid analysis", "own", ["csf", "pleural", "ascitic", "peritoneal", "synovial"]),

  test("Stains", "Gram stain", "own"),
  test("Stains", "AFB stain", "own", ["zn stain", "tb", "tuberculosis", "sputum afb"]),
  test("Stains", "KOH mount", "own", ["fungal", "fungus"]),
  test("Stains", "Albert stain", "own", ["diphtheria"]),
  test("Stains", "India ink", "own", ["cryptococcus"]),

  test("Cultures", "Urine culture", "partner"),
  test("Cultures", "Blood culture", "partner"),
  test("Cultures", "Pus culture", "partner", ["wound swab"]),
  test("Cultures", "Sputum culture", "partner"),
  test("Cultures", "Throat swab culture", "partner"),
  test("Cultures", "Stool culture", "partner"),

  test("Thyroid and hormones", "Thyroid profile (T3, T4, TSH)", "partner", ["thyroid", "tsh", "t3", "t4"]),
  test("Thyroid and hormones", "Testosterone", "partner"),
  test("Thyroid and hormones", "Estradiol", "partner", ["e2"]),

  test("Vitamins", "Vitamin D", "partner", ["vit d", "25 oh"]),
  test("Vitamins", "Vitamin B12", "partner", ["vit b12", "cobalamin"]),
  test("Molecular", "RT-PCR", "partner", ["pcr"]),
];

export type ConcernTestGroup = {
  label: string;
  heading: string;
  tests: string[];
};

export const CONCERN_TEST_GROUPS: ConcernTestGroup[] = [
  { label: "Fever", heading: "Tests usually done for fever", tests: ["CBC", "MP smear", "Malaria", "Dengue (NS1, IgG/IgM)", "Widal", "Typhidot", "CRP", "Chikungunya", "Scrub typhus", "Urine R/M"] },
  { label: "Diabetes", heading: "Tests usually done for diabetes", tests: ["FBS", "PPBS", "RBS", "OGTT", "HbA1c", "Urine microalbumin", "KFT", "Lipid profile"] },
  { label: "Heart", heading: "Tests usually done for heart health", tests: ["Lipid profile", "CPK", "CK-MB", "LDH", "Troponin I", "Troponin T", "D-Dimer", "BNP", "CRP"] },
  { label: "Liver", heading: "Tests usually done for the liver", tests: ["LFT", "Bilirubin", "SGOT", "SGPT", "ALP", "GGT", "Albumin", "HBsAg", "HCV"] },
  { label: "Kidney", heading: "Tests usually done for the kidneys", tests: ["KFT", "Creatinine", "Urea", "BUN", "Uric acid", "Electrolytes (Na, K, Cl)", "Urine R/M", "Urine microalbumin", "UPCR"] },
  { label: "Thyroid", heading: "Tests usually done for thyroid", tests: ["Thyroid profile (T3, T4, TSH)"] },
  { label: "Vitamins", heading: "Tests usually done for vitamin levels", tests: ["Vitamin D", "Vitamin B12", "Calcium"] },
  { label: "Women's health", heading: "Tests usually done for women's health", tests: ["CBC", "Hb", "Thyroid profile (T3, T4, TSH)", "Vitamin D", "Vitamin B12", "FBS", "UPT", "Urine R/M", "Estradiol"] },
  { label: "Before surgery", heading: "Tests usually done before surgery", tests: ["CBC", "BT/CT", "PT/INR", "Blood group", "FBS", "Creatinine", "HIV", "HBsAg", "HCV", "Urine R/M"] },
];

export function getTestByName(name: string) {
  return TEST_CATALOGUE.find((item) => item.name === name);
}