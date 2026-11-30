export const BRAND = "Divyam Diagnostics";
export const PHONE_DISPLAY = "8873758053";
export const PHONE_TEL = "tel:+918873758053";
export const WHATSAPP = "918873758053";
// Must match the Google Business Profile exactly, character for character.
export const ADDRESS =
  "Ramna Maidan, 3 Mahavir Tola, in front of Montessori School, Ara, Bhojpur, Bihar 802301";
export const LANDMARK = "Montessori School";
export const HOURS = "7 AM to 7 PM, all seven days";
export const HOME_COLLECTION_HOURS = "9 AM to 5 PM";
export const REPLY_PROMISE =
  "Message us any time. We reply within 30 minutes between 7 AM and 7 PM.";
export const MAPS_QUERY =
  "Divyam Diagnostics, Ramna Maidan, 3 Mahavir Tola, Ara, Bhojpur, Bihar 802301";
export const SITE_URL = "https://divyamdiagnostics.com";
export const GOOGLE_SITE_VERIFICATION = "";

// Owner to supply. Each line renders on /contact and /privacy only once it is filled in.
export const CONTACT_EMAIL = "info@divyamdiagnostics.com";
export const GRIEVANCE_OFFICER_NAME = "Divyam Verma";
export const GRIEVANCE_EMAIL = "info@divyamdiagnostics.com";

export const LEGAL_NAME = "Divyam Janch Ghar";

// Prefilled WhatsApp text. These never ask for a health condition: the visitor types
// anything personal into WhatsApp themselves, never into this site.
export const WHATSAPP_MESSAGES = {
  general: "Hi Divyam Diagnostics, I want to book a test",
  homeCollection: "Hi, I want to book home sample collection",
  parents: "Hi, I want to book home sample collection for my parents in Ara",
  prescription: "Hi, I want to send my prescription for the price",
  report: "Hi, I want to ask for my report",
  notListed: "Hi, my test isn't on your price list. Can you tell me the price?",
  package: (name: string) => `Hi, I want to book the ${name}`,
  test: (name: string) => `Hi, I want to book this test: ${name}`,
  askPrice: (name: string) => `Hi, what is the price of this test: ${name}`,
} as const;

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
