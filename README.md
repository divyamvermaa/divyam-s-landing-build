# Divyam's Landing Build

Build a one-page landing page for Divyam Diagnostics, a pathology lab in Ara (Arrah), Bihar, running since 3 December 1999. This is a client build: accuracy over creativity. Use the copy I give you WORD FOR WORD. Do not invent, add, rephrase or "improve" any claim, number, review, certificate, test, price or report time. Do not add any text I haven't given you (no extra taglines, badges, stats or testimonials).

In THIS first step build only: global setup, the sticky header, the hero, the trust strip, the mobile bottom bar, and the SEO / tracking / payment scaffolding below. I will send the remaining sections in follow-up messages. Leave the page ending after the trust strip, with a simple footer placeholder.

AUDIENCE AND TONE
Local families in Ara, mostly on mobile phones, many older, many reading Hinglish. Information + booking page for a trusted local lab, not a sales page. Calm, plain, warm. Mobile-first. Minimal, lots of whitespace, one idea per section, icons + short lines over paragraphs. Large readable type (body 18px on mobile, never below 16px). Generous tap targets (min 48px).

HARD RULES (never break)
- No NABL logo anywhere. NABL is mentioned in text only.
- Never name or locate any partner lab.
- No photo of any doctor's face. The doctor is named in text only.
- No fake MRPs, strike-through prices, countdown timers, "limited offer" or discount badges.
- No forms of any kind. Every booking button opens WhatsApp.
- Never say reports are sent on WhatsApp.
- No ALL-CAPS labels, no fade-in-on-scroll animations, no decorative gradients. No extra sections.

BRAND SYSTEM (use only these colours, set them as design tokens in index.css / tailwind config)
- Petrol Blue #0E4D64 (primary): headings, header text, footer background, icons, nav, "Call" buttons (outline or solid)
- Booking Green #128C4A: ONLY for booking / WhatsApp buttons. Hover #0F7A40.
- Brass Gold #B8862B: thin decorative rules and the "Since 1999" seal only
- Deep Brass #9A6B1F: small gold-coloured text such as "Since 1999"
- Ink #1F2A30: body text
- Warm Paper #FAF8F4: page background
- Mist Blue #E6F0F2: alternate section backgrounds and cards
Fonts (max 2, self-hosted via @fontsource so there is no external font request): headings "Source Serif 4" (weights 600 and 700 only), body "Inter" (weights 400, 500, 600 only). font-display: swap. Preload the two most-used font files.

LOGO (attached)
- logo-horizontal.webp = horizontal lockup (mark + "Divyam DIAGNOSTICS" wordmark), transparent background. Use it in the header. It already contains the name, so don't repeat "Divyam Diagnostics" as text next to it.
- logo-full.webp = stacked version, keep in /public for later sections.
- apple-touch-icon.png = the "D" mark. Use it for favicon (generate 32px and 48px PNG versions from it) and apple-touch-icon.
Save all images to /public/images with explicit width and height attributes on every <img>.

SITE CONFIG (create src/config/site.ts and use these constants everywhere; never hard-code them in components)
- BRAND = "Divyam Diagnostics"
- PHONE_DISPLAY = "8873758053"
- PHONE_TEL = "tel:+918873758053"
- WHATSAPP = "918873758053"
- ADDRESS = "3, Mahavir Tola Rd, near Montessori school, Begampur, Maharaja Hata, Nawada, Arrah, Bihar 802302"  (exact Google Business Profile address, listed there as "Divyam Path Labs")
- LANDMARK = "Montessori School"
- HOURS = "9 AM to 5 PM, every day"
- MAPS_QUERY = "Divyam Path Labs, 3 Mahavir Tola Rd, Arrah, Bihar 802302"
- SITE_URL = "https://divyam-diagnostics.lovable.app" (single constant, so I can swap it for the custom domain later)
- A helper waLink(message) that returns https://wa.me/918873758053?text=<encodeURIComponent(message)>
WhatsApp messages (exact text):
- general: "Hi Divyam Diagnostics, I want to book a test"
- homeCollection: "Hi, I want to book home sample collection"
- package(name): "Hi, I want to book the " + name
- concern(name): "Hi, I want tests for " + name
- testEnquiry: "Hi, I want to ask about a test"
All WhatsApp links open in a new tab with rel="noopener".

CLICK TRACKING (placeholder, ready to switch on)
Create src/lib/analytics.ts:
- const GA4_MEASUREMENT_ID = "" and const META_PIXEL_ID = "" with a clear comment "PASTE ID HERE".
- Load gtag.js / Meta Pixel ONLY if the ID is non-empty, and only after window "load" (requestIdleCallback where available) so it never slows first paint.
- Always push to window.dataLayer even when IDs are empty.
- Export trackClick(type, section, label) where type is "whatsapp_click" | "call_click" | "directions_click". It pushes {event: type, section, label} to dataLayer, calls gtag("event", type, {section, label}) if GA4 is loaded, and fbq("track", "Contact", {section, label}) if the Pixel is loaded.
- Create reusable <WhatsAppButton message section label> and <CallButton section label> components that render real <a> links and call trackClick on click. Every WhatsApp and Call link on the page must use these, each with a unique section name (e.g. "header", "hero", "mobile_bar").

PAYMENT GATEWAY (placeholder only, nothing visible)
Create src/config/payments.ts with: PAYMENTS_ENABLED = false, PROVIDER = "razorpay", RAZORPAY_KEY_ID = "" (comment "PASTE KEY HERE"), CURRENCY = "INR". Create src/components/PayOnlineButton.tsx that returns null while PAYMENTS_ENABLED is false and loads the provider script lazily only on click when enabled. Do not render it anywhere yet, do not add any payment text, form or checkout page.

SEO AND PERFORMANCE (target: page fully usable in under 2 seconds on a mid-range Android over 4G; Lighthouse mobile performance 90+, CLS under 0.1)
- The full page content must be in the initial HTML for crawlers: server-render or prerender at build. Do not ship content that only appears after client-side JS runs.
- <html lang="en">. One <h1> only (the hero headline). Section headings are <h2>.
- <title>Divyam Diagnostics | Pathology Lab & Blood Tests in Ara (Arrah)</title>
- <meta name="description" content="Pathology tests and health checkups in Ara (Arrah), from our own lab since 1999.">
- <link rel="canonical" href={SITE_URL + "/"}>. Open Graph + Twitter tags (title, description, url, image = logo-full.webp). theme-color #0E4D64.
- Make sure there is NO noindex / nofollow meta tag or X-Robots-Tag anywhere.
- public/robots.txt: "User-agent: *\nAllow: /\n\nSitemap: {SITE_URL}/sitemap.xml"
- public/sitemap.xml with the single URL {SITE_URL}/ and a lastmod of today.
- Google Search Console: add a GOOGLE_SITE_VERIFICATION = "" constant in site.ts and only render <meta name="google-site-verification"> when it is non-empty.
- JSON-LD in <head>: {"@context":"https://schema.org","@type":["MedicalBusiness","DiagnosticLab"],"name":"Divyam Diagnostics","alternateName":["Divyam Path Labs","Divyam Janch Ghar"],"url":SITE_URL,"logo":SITE_URL+"/images/logo-full.webp","telephone":"+91-8873758053","foundingDate":"1999-12-03","address":{"@type":"PostalAddress","streetAddress":"3, Mahavir Tola Rd, near Montessori school, Begampur, Maharaja Hata, Nawada","addressLocality":"Arrah","addressRegion":"Bihar","postalCode":"802302","addressCountry":"IN"},"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"09:00","closes":"17:00"}],"hasMap":"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(MAPS_QUERY),"areaServed":"Ara (Arrah), Bihar","paymentAccepted":"UPI, Cash","currenciesAccepted":"INR"}
- Every image: descriptive alt text, WebP, explicit width/height (or aspect-ratio box) so nothing shifts. Hero image: responsive srcset (640w and 1280w), fetchpriority="high", not lazy, preloaded. All other images loading="lazy" decoding="async".
- No heavy libraries, no carousels, no animation libraries. Tree-shake icons (lucide-react named imports only). Keep the JS small.
- The sticky header and mobile bottom bar must have fixed heights so they cause no layout shift; add bottom padding to <body> on mobile equal to the bar height so the bar never covers content.
- Visible keyboard focus styles. Respect prefers-reduced-motion. Use smooth scrolling for anchor links with scroll-margin-top equal to the header height.

1. STICKY HEADER (Warm Paper background with a thin Brass Gold bottom rule)
Left: logo-horizontal.webp (about 44px tall on mobile, 52px on desktop), alt "Divyam Diagnostics". Beside or under it, small:
"#SahiReport, Time Par" (Petrol Blue, Inter 600)
"Since 1999" (Deep Brass, small)
Centre/right on desktop: nav links as on-page anchors: Tests (#tests) · Packages (#packages) · Home Collection (#home-collection) · Contact (#contact). On mobile, hide the nav links (keep it simple; the bottom bar does the work).
Right: one Booking Green button "Book on WhatsApp" (message: general, section "header").

2. HERO (id="top")
Copy, exactly:
Eyebrow (small, Petrol Blue, sentence case, not all caps): Home sample collection anywhere in Ara · ₹150 flat
H1: Get your blood test done without leaving home. Accurate report, on time.
Subhead: Pathology tests and health checkups in Ara (Arrah), from our own lab since 1999.
Checklist (green tick icons in Petrol Blue, not green):
- Sugar and diabetes tests
- Fever tests: dengue, malaria, typhoid
- Full body checkups
ONE button only, Booking Green, large: "Book home collection" (message: homeCollection, section "hero").
Nothing else in the hero. No secondary button, no badges, no rating.
Image: generate one photo-realistic image: an over-the-shoulder view of a male doctor's hands in a white coat adjusting a compound microscope in a clean, well-lit Indian pathology lab. His face must NOT be visible (shot from behind the shoulder, focus on hands and microscope). Soft daylight, white and petrol-blue tones, no text, no watermark, no logos, no people's faces. Save as WebP in 640w and 1280w, each under 120 KB. Alt text: "Hands adjusting a microscope in a pathology lab in Ara". No caption.
Layout: mobile = text first, then the image below the button; desktop = text left (max ~600px line length), image right with a gentle rounded corner. Reserve the image's aspect ratio so it never shifts.

3. TRUST STRIP (directly under the hero, Mist Blue background, a calm row of 4 icon + text items; 1 column on small mobile, 2x2 on larger mobile, 4 across on desktop)
Exact text:
- Serving Ara since 1999
- Registered under the Clinical Establishment Act, Provisional Reg. No. BJR-10/2022
- Every report checked by our technologist Pramod Verma (DMLT), then reviewed and signed by Dr Juned Ahmad, MBBS, MD (Physician), Reg. No. 63614/2025
- Specialised tests via NABL-accredited partner labs
Simple line icons in Petrol Blue (calendar, shield/document, clipboard-check, flask). No NABL logo.

4. MOBILE BOTTOM BAR (below 768px only, fixed to bottom, white with a thin top border, fixed height ~64px)
Two equal buttons side by side:
- "Call 8873758053" (Petrol Blue outline, tel link, CallButton section "mobile_bar")
- "Book on WhatsApp" (Booking Green, message: general, section "mobile_bar")
Respect iPhone safe-area inset at the bottom.

Placeholder footer for now: Petrol Blue background, white text "© 1999 to 2026 Divyam Diagnostics". I'll replace it later.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4fc2af26-3e41-423f-bbfd-0033bf7ca950).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
