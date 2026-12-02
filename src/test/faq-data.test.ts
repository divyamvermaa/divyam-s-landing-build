import { describe, expect, it } from "vitest";

import { FAQ_GROUPS, FAQ_ITEMS, faqStructuredData } from "@/data/faq";

describe("FAQ content", () => {
  it("has the two copy-doc groups with their questions in order", () => {
    expect(
      FAQ_GROUPS.map((group) => [group.title, group.items.map((item) => item.question)]),
    ).toEqual([
      [
        "Before you book",
        [
          "Do I need to come on an empty stomach?",
          "How do I book?",
          "Can I walk in without booking?",
          "Do you take the sample at home?",
          "My parents are in Ara and I am not. Can I book for them?",
          "My test is not on your price list.",
        ],
      ],
      ["After you give your sample", ["When will I get my report?", "How do I pay?"]],
    ]);
  });

  it("uses the settled hours and home collection charge", () => {
    const answer = (question: string) =>
      FAQ_ITEMS.find((item) => item.question === question)?.answer;
    expect(answer("Can I walk in without booking?")).toBe(
      "Yes. The lab is open 7 AM to 7 PM, all seven days.",
    );
    expect(answer("Do you take the sample at home?")).toBe(
      "Collection charge ₹150, excluding the test price. Anywhere in Ara, 8 AM to 5 PM.",
    );
  });

  it("builds FAQ structured data from the same items as the visible FAQ", () => {
    const data = faqStructuredData();
    expect(data.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text])).toEqual(
      FAQ_ITEMS.map((item) => [item.question, item.answer]),
    );
  });
});
