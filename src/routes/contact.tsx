import { createFileRoute } from "@tanstack/react-router";

import { CallButton, DirectionsButton, WhatsAppButton } from "@/components/ContactButtons";
import { LegalPage } from "@/components/legal/LegalPage";
import {
  ADDRESS,
  CONTACT_EMAIL,
  GRIEVANCE_EMAIL,
  GRIEVANCE_OFFICER_NAME,
  HOME_COLLECTION_HOURS,
  HOURS,
  LEGAL_NAME,
  PHONE_DISPLAY,
  SITE_URL,
  WHATSAPP_MESSAGES,
} from "@/config/site";
import { HOME_COLLECTION_CHARGE } from "@/data/prices";

const title = "Contact Divyam Diagnostics, Ara";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content: `Address, phone and WhatsApp for Divyam Diagnostics: ${ADDRESS}.`,
      },
      { property: "og:title", content: title },
      { property: "og:url", content: `${SITE_URL}/contact` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <LegalPage title="Contact us">
      <dl>
        <dt>Address</dt>
        <dd>
          {ADDRESS}
          <br />
          <DirectionsButton section="contact_page" label="Get directions" className="focus-ring">
            Get directions
          </DirectionsButton>
        </dd>

        <dt>WhatsApp and phone</dt>
        <dd>
          <CallButton section="contact_page" label={PHONE_DISPLAY} className="focus-ring">
            {PHONE_DISPLAY}
          </CallButton>
          {" · "}
          <WhatsAppButton
            message={WHATSAPP_MESSAGES.general}
            section="contact_page"
            label="Message on WhatsApp"
            className="focus-ring"
          >
            Message on WhatsApp
          </WhatsAppButton>
        </dd>

        {CONTACT_EMAIL ? (
          <>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${CONTACT_EMAIL}`} className="focus-ring">
                {CONTACT_EMAIL}
              </a>
            </dd>
          </>
        ) : null}

        <dt>Lab timings</dt>
        <dd>{HOURS}</dd>

        <dt>Home collection</dt>
        <dd>
          {HOME_COLLECTION_HOURS}, anywhere in Ara. Collection charge {HOME_COLLECTION_CHARGE},
          excluding the test price.
        </dd>
      </dl>

      <h2>Complaints and questions about your personal data</h2>
      <p>
        If something went wrong with a test, a report, a payment or the way we handled your personal
        data, tell us and we will look into it.
      </p>
      <ul>
        {GRIEVANCE_OFFICER_NAME ? <li>Grievance officer: {GRIEVANCE_OFFICER_NAME}</li> : null}
        {GRIEVANCE_EMAIL ? (
          <li>
            Email:{" "}
            <a href={`mailto:${GRIEVANCE_EMAIL}`} className="focus-ring">
              {GRIEVANCE_EMAIL}
            </a>
          </li>
        ) : null}
        <li>WhatsApp or call {PHONE_DISPLAY}</li>
        <li>In person at the lab, {HOURS}</li>
        <li>
          By post to {LEGAL_NAME}, {ADDRESS}
        </li>
      </ul>
      <p>
        More about how we handle personal data is in our <a href="/privacy">privacy policy</a>.
      </p>
    </LegalPage>
  );
}
