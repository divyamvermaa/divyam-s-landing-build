import { describe, expect, it } from "vitest";

import {
  ADDRESS,
  HOURS,
  MAPS_QUERY,
  PHONE_DISPLAY,
  REPLY_PROMISE,
  PHONE_TEL,
  SITE_URL,
  WHATSAPP_MESSAGES,
  waLink,
} from "@/config/site";

describe("Divyam Diagnostics contact rules", () => {
  it("uses the supplied phone number for display and calls", () => {
    expect(PHONE_DISPLAY).toBe("8873758053");
    expect(PHONE_TEL).toBe("tel:+918873758053");
  });

  it("uses the exact home collection message", () => {
    expect(WHATSAPP_MESSAGES.homeCollection).toBe("Hi, I want to book home sample collection");
  });

  it("builds an encoded WhatsApp link", () => {
    expect(waLink(WHATSAPP_MESSAGES.general)).toBe(
      "https://wa.me/918873758053?text=Hi%20Divyam%20Diagnostics%2C%20I%20want%20to%20book%20a%20test",
    );
  });

  it("uses the supplied public site URL", () => {
    expect(SITE_URL).toBe("https://divyamdiagnostics.com");
  });

  it("uses the Google Business Profile address exactly", () => {
    expect(ADDRESS).toBe(
      "Ramna Maidan, 3 Mahavir Tola, in front of Montessori School, Ara, Bhojpur, Bihar 802301",
    );
    expect(MAPS_QUERY).toBe(
      "Divyam Diagnostics, Ramna Maidan, 3 Mahavir Tola, Ara, Bhojpur, Bihar 802301",
    );
  });

  it("uses the settled lab hours and reply promise", () => {
    expect(HOURS).toBe("7 AM to 7 PM, all seven days");
    expect(REPLY_PROMISE).toBe(
      "Message us any time. We reply within 30 minutes between 7 AM and 7 PM.",
    );
  });
});
