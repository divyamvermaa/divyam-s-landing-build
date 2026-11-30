import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/legal/LegalPage";
import {
  ADDRESS,
  BRAND,
  GRIEVANCE_EMAIL,
  GRIEVANCE_OFFICER_NAME,
  HOURS,
  LEGAL_NAME,
  PHONE_DISPLAY,
  SITE_URL,
} from "@/config/site";
import { ANALYTICS_ENABLED } from "@/lib/analytics";

const title = "Privacy policy | Divyam Diagnostics";
const PRIVACY_LAST_UPDATED = "30 November 2026";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content:
          "How Divyam Diagnostics, Ara, handles your personal data under the Digital Personal Data Protection Act, 2023.",
      },
      { property: "og:title", content: title },
      { property: "og:url", content: `${SITE_URL}/privacy` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/privacy` }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated={PRIVACY_LAST_UPDATED}>
      <p>
        This policy explains what personal data {BRAND} collects, why, who it is shared with, how
        long it is kept, and the rights you have under the Digital Personal Data Protection Act,
        2023 (the DPDP Act).
      </p>

      <h2>Who we are</h2>
      <p>
        {BRAND} is a pathology lab in Ara, registered as {LEGAL_NAME}, at {ADDRESS}. For the
        personal data described here, we are the Data Fiduciary under the DPDP Act.
      </p>

      <h2>This website collects nothing from you</h2>
      <ul>
        <li>There are no forms, accounts, logins or patient records on this website.</li>
        <li>
          We do not ask you to type your name, address, age or any health information into this
          website.
        </li>
        <li>This website does not set cookies of its own.</li>
        <li>
          The booking buttons open WhatsApp or your phone's dialler. What you send there reaches us
          through WhatsApp or your phone network, not through this website.
        </li>
        <li>
          The map near the end of the home page is loaded from Google Maps. When it loads, Google
          receives your IP address and may set its own cookies, under Google's privacy policy.
        </li>
        {ANALYTICS_ENABLED ? (
          <li>
            We use analytics to count visits and button taps. It does not receive your name, phone
            number or any health information.
          </li>
        ) : (
          <li>This website does not use analytics or advertising trackers.</li>
        )}
      </ul>

      <h2>What we collect when you book or visit</h2>
      <p>
        When you book on WhatsApp or by phone, or come to the lab, we collect only what we need to
        do your test:
      </p>
      <ul>
        <li>your name and phone or WhatsApp number</li>
        <li>your address, if you book home collection</li>
        <li>the test you need, and the prescription if you send one</li>
        <li>your sample, and the test results from it</li>
        <li>payment details, such as a UPI transaction reference</li>
      </ul>
      <p>
        Test results and prescriptions are health information. We treat them with the most care and
        use them only for the purposes below.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>to collect your sample, test it and give you your report</li>
        <li>to arrange a home collection visit</li>
        <li>to tell you the price and take payment</li>
        <li>to answer your questions about your test or report</li>
        <li>to keep the records the law requires a clinical laboratory to keep</li>
      </ul>
      <p>We do not sell your personal data, and we do not use it for advertising.</p>

      <h2>Who it is shared with</h2>
      <ul>
        <li>
          <strong>You.</strong> Your report goes to the WhatsApp number that booked the test.
        </li>
        <li>
          <strong>Someone else you choose.</strong> We send a report to your doctor or to another
          number only when you agree to it.
        </li>
        <li>
          <strong>Accredited partner labs.</strong> Some advanced tests are done at NABL-accredited
          partner labs. They receive your sample and only the details needed to test it.
        </li>
        <li>
          <strong>WhatsApp and payment services.</strong> Messages you send us on WhatsApp, and UPI
          payments, are handled by those services under their own terms.
        </li>
        <li>
          <strong>Authorities.</strong> When the law requires it, for example a government health
          reporting duty.
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        We keep test records for as long as the law requires a clinical laboratory to keep them.
        After that, and when the purpose is over, we delete them. WhatsApp messages that are no
        longer needed are deleted from the lab's phone.
      </p>

      <h2>Your rights</h2>
      <p>Under the DPDP Act you can ask us:</p>
      <ul>
        <li>for a summary of the personal data we hold about you and who we have shared it with</li>
        <li>to correct or complete it</li>
        <li>to erase it, except what the law requires us to keep</li>
        <li>to stop using it, where we use it on the basis of your consent</li>
        <li>to let a person you nominate act for you if you die or cannot act for yourself</li>
      </ul>
      <p>
        If your test is for a child under 18, a parent or guardian books it and acts for the child
        under this policy.
      </p>

      <h2>Complaints</h2>
      <p>To use any of these rights, or to complain about how we handled your data, contact us:</p>
      <ul>
        {GRIEVANCE_OFFICER_NAME ? <li>Grievance officer: {GRIEVANCE_OFFICER_NAME}</li> : null}
        {GRIEVANCE_EMAIL ? (
          <li>
            Email: <a href={`mailto:${GRIEVANCE_EMAIL}`}>{GRIEVANCE_EMAIL}</a>
          </li>
        ) : null}
        <li>WhatsApp or call {PHONE_DISPLAY}</li>
        <li>In person at the lab, {HOURS}</li>
        <li>
          By post to {LEGAL_NAME}, {ADDRESS}
        </li>
      </ul>
      <p>
        If you are not satisfied with our reply, you can complain to the Data Protection Board of
        India.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        When this policy changes, we update it on this page and change the date at the top. More
        contact details are on our <a href="/contact">contact page</a>.
      </p>
    </LegalPage>
  );
}
