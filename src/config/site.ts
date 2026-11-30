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
export const HOME_COLLECTION_CHARGE = "₹150";
export const REPLY_PROMISE = "Message us any time. We reply within 30 minutes between 7 AM and 7 PM.";
export const MAPS_QUERY = "Divyam Diagnostics, Ramna Maidan, 3 Mahavir Tola, Ara, Bhojpur, Bihar 802301";
export const SITE_URL = "https://divyamdiagnostics.com";
export const GOOGLE_SITE_VERIFICATION = "";

export const WHATSAPP_MESSAGES = {
  general: "Hi Divyam Diagnostics, I want to book a test",
  homeCollection: "Hi, I want to book home sample collection",
  package: (name: string) => `Hi, I want to book the ${name}`,
  concern: (name: string) => `Hi, I want tests for ${name}`,
  testEnquiry: "Hi, I want to ask about a test",
  notListed: "Hi, my test isn't on your price list. Can you tell me the price?",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}