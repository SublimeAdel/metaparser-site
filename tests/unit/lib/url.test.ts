import { describe, expect, it } from "vitest";
import { hostname, serpPath, truncate, withScheme } from "@/lib/url";

describe("withScheme", () => {
  it("prepends https:// when no scheme", () => {
    expect(withScheme("example.com")).toBe("https://example.com");
  });

  it("leaves existing schemes untouched", () => {
    expect(withScheme("http://example.com")).toBe("http://example.com");
    expect(withScheme("https://example.com")).toBe("https://example.com");
  });

  it("trims whitespace", () => {
    expect(withScheme("  example.com  ")).toBe("https://example.com");
  });

  it("returns empty for empty input", () => {
    expect(withScheme("   ")).toBe("");
  });
});

describe("hostname", () => {
  it("extracts host and strips www", () => {
    expect(hostname("https://www.stripe.com/pricing")).toBe("stripe.com");
  });

  it("returns the input on invalid url", () => {
    expect(hostname("not a url")).toBe("not a url");
  });
});

describe("serpPath", () => {
  it("renders host + path segments with breadcrumb separators", () => {
    expect(serpPath("https://www.stripe.com/docs/api")).toBe(
      "stripe.com › docs › api",
    );
  });

  it("returns just the host for a root url", () => {
    expect(serpPath("https://example.com")).toBe("example.com");
  });
});

describe("truncate", () => {
  it("leaves short text unchanged", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("truncates with an ellipsis at the limit", () => {
    const out = truncate("hello world", 8);
    expect(out.endsWith("…")).toBe(true);
    expect(out.length).toBeLessThanOrEqual(8);
  });
});
