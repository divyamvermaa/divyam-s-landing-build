# Restructure Divyam Diagnostics page to the competitor-research layout

## What already exists vs what changes

| # | Recommended section | Today | Plan |
|---|---|---|---|
| 1 | Hero | Exists (English headline, real lab photo, "Book Your Test Now") | Rewrite in Hinglish: "Sahi Report, Time Par." + "Since 1999", sub-line about testing in Ara, CTA "WhatsApp pe book karein", note "Ghar se sample: ₹150, poore Ara mein". Keep current lab photo (no syringes). Hero sits on a deep Petrol Blue band. |
| 2 | Trust strip | Exists (4 items, long text) | Shorten to: Since 1999 · Reports reviewed by Dr Juned Ahmad, MBBS, MD · Home collection 7 days · UPI / cash. Keep grid/dividers. |
| 3 | The clock | Partly exists (Report time section, FAQ answer) | New horizontal timeline (vertical on mobile): sample in morning → rapid tests ~30–45 min → analyser tests same day if sample arrives by ~2 PM, small print for 3–5 day tests. Worded as conditional, not a promise. |
| 4 | Why we're faster | Partly exists (Why us) | Replace with two columns: tested in-house in Ara vs sent to NABL-accredited partner labs (no partner names). Test lists come from the typed test catalogue. |
| 5 | The people | Exists (Team: Pramod, Dr Juned) | Three text cards: Pramod Verma (DMLT, since 1999), Anjani Verma (CMLT, since 2018), Dr Juned Ahmad (text only). |
| 6 | Popular tests + prices | Exists (37-row table, 12 shown) | Keep the 12-row default with expand; add highlighted fever panel (Dengue, Malaria, Widal) and a CTA. Prices stay real from the price module (not placeholders). |
| 7 | Papa-Mummy Ara mein, aap bahar? | Missing | New 3-step section with its own WhatsApp message. |
| 8 | Proof (reviews, patient stories) | Missing | New section with clearly marked placeholder cards, hidden until real content is supplied (see question 3). |
| 9 | Heritage | Exists (About us, compact) | Add 1999 vs today photo pair (marked placeholders), "formerly Divyam Janch Ghar", address + landmark. |
| 10 | Test prep FAQ | Partly (fasting in FAQ) | Split FAQ data into a prep group: fasting, medicines, best time, what to bring. |
| 11 | Objection FAQ | Partly | Second group: NABL, home collection timing, WhatsApp report, report to doctor, payment. Both groups feed the FAQ structured data. |
| 12 | Final CTA + map + contact | Exists (Visit us + closing CTA + mobile bar) | Merge into one closing block; keep sticky mobile bar. |

Removed or folded in: top navigation menu (header keeps logo + one WhatsApp button), Find-a-test search, Packages, How it works, Concerns, Certificates, Home collection section (merged into hero note + section 7). Please confirm these removals (question 1).

## Design
Warm Paper background, Petrol Blue as one band for hero and footer, Source Serif 4 headings + Inter body, Booking Green only on CTAs, one CTA verb repeated throughout. No carousels or animation; keep page under ~1.5 MB.

## Questions before building
1. Remove Find-a-test search, Packages, Concerns and Certificates entirely, or keep any (e.g. packages below prices)?
2. Copy: the standing rule is supplied copy word for word. Will you send the full Hinglish text for every section, or should I draft it from your directions for you to approve?
3. Reviews and patient stories: our rules forbid invented testimonials. OK to show marked placeholders only in preview and hide them on the live site until you send real ones?
4. "Report goes to both phones" and the FAQ "WhatsApp report?" conflict with the rule never to say reports are sent on WhatsApp. Has that rule changed? If not, what should those lines say?
5. Address: new one ("Ramna Maidan, 3 Mahavir Tola, in front of Montessori School, Ara, Bhojpur, Bihar 802301") differs from the current one (Begampur, 802302). Replace everywhere, including map and search data?
6. Prices table: keep real prices from the existing list (recommended) rather than placeholders?
7. Anjani Verma, CMLT, since 2018 is new — confirm spelling and qualification as written.
8. Home collection "7 days": hours stay 9 AM to 5 PM?

## Technical notes
- New copy and sections stay in typed data modules (timeline steps, in-house vs partner test lists, team, FAQ groups) with tests for prices, fever panel, address and FAQ/structured-data parity.
- `/` stays prerendered; head metadata and LocalBusiness JSON-LD updated for new address and Hinglish title/description.
- Verify on production build at 390, 768, 1280px: no console errors, no horizontal scroll, page weight check.
