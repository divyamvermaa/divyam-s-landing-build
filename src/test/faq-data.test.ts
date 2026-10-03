import { describe, expect, it } from "vitest";

import { FAQ_ITEMS } from "@/data/faq";

describe("FAQ content", () => {
  it("contains the nine supplied questions in order", () => {
    expect(FAQ_ITEMS.map((item) => item.question)).toEqual([
      "When will my report be ready?",
      "How do I get my report?",
      "Who checks my report?",
      "Who sees my report?",
      "How does home collection work?",
      "Are your prices fixed?",
      "Do I need to fast?",
      "Do I need an appointment?",
      "Are you the same lab as Divyam Janch Ghar?",
    ]);
  });
});