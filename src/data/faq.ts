// Visible FAQ and FAQPage structured data both read from this module, so they cannot drift.

import { HOURS } from "@/config/site";
import { HOME_COLLECTION_CHARGE } from "@/data/prices";

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqGroup = {
  title: string;
  items: FaqItem[];
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Before you book",
    items: [
      {
        question: "Do I need to come on an empty stomach?",
        answer:
          "For sugar, cholesterol and most full body checks, yes, 8 to 10 hours without food. Water is fine. We tell you when you book, so you do not come fasting for nothing.",
      },
      {
        question: "How do I book?",
        answer:
          "Send the test name on WhatsApp, or just a photo of the prescription. We reply with the price and the time.",
      },
      {
        question: "Can I walk in without booking?",
        answer: `Yes. The lab is open ${HOURS}.`,
      },
      {
        question: "Do you take the sample at home?",
        answer: `Collection charge ${HOME_COLLECTION_CHARGE}, excluding the test price. Anywhere in Ara, 9 AM to 5 PM.`,
      },
      {
        question: "My parents are in Ara and I am not. Can I book for them?",
        answer: "Yes, and you pay from where you are. They are not asked for money at the door.",
      },
      {
        question: "My test is not on your price list.",
        answer:
          "Send the name on WhatsApp. We can arrange most tests and we will tell you the price before you come.",
      },
    ],
  },
  {
    title: "After you give your sample",
    items: [
      {
        question: "When will I get my report?",
        answer:
          "It depends on the test, and we tell you before we take your sample. Rapid tests are done in 30 to 45 minutes while you wait. Most routine tests are the same day.",
      },
      {
        question: "How do I pay?",
        answer: "UPI or cash at the lab. Home collection is paid before the visit.",
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = FAQ_GROUPS.flatMap((group) => group.items);

export function faqStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
