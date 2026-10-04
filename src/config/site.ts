export const BRAND = "Divyam Diagnostics";
export const PHONE_DISPLAY = "8873758053";
export const PHONE_TEL = "tel:+918873758053";
export const WHATSAPP = "918873758053";
export const ADDRESS =
  "3, Mahavir Tola Rd, near Montessori school, Begampur, Maharaja Hata, Nawada, Arrah, Bihar 802302";
export const LANDMARK = "Montessori School";
export const HOURS = "9 AM to 5 PM, every day";
export const MAPS_QUERY = "Divyam Path Labs, 3 Mahavir Tola Rd, Arrah, Bihar 802302";
export const SITE_URL = "https://divyam-diagnostics.lovable.app";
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