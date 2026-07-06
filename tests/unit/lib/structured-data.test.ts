import { describe, expect, it } from "vitest";
import {
  faqItems,
  faqPageJsonLd,
  softwareApplicationJsonLd,
  stringifyJsonLd,
} from "@/lib/structured-data";

describe("stringifyJsonLd", () => {
  it("escapes opening angle brackets before rendering in a script tag", () => {
    const out = stringifyJsonLd({ name: "<script>alert(1)</script>" });
    expect(out).toContain("\\u003cscript>");
    expect(out).not.toContain("<script>");
  });
});

describe("softwareApplicationJsonLd", () => {
  it("describes MetaParser as a free web application", () => {
    const data = softwareApplicationJsonLd();
    expect(data["@type"]).toBe("SoftwareApplication");
    expect(data.isAccessibleForFree).toBe(true);
    expect(data.offers).toMatchObject({ price: "0", priceCurrency: "USD" });
  });
});

describe("faqPageJsonLd", () => {
  it("keeps faq structured data in sync with visible faq items", () => {
    const data = faqPageJsonLd();
    expect(data["@type"]).toBe("FAQPage");
    expect(data.mainEntity).toHaveLength(faqItems.length);
  });
});
