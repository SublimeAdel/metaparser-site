import { describe, expect, it } from "vitest";
import { validateUrl } from "@/domain/metadata/validation";

describe("validateUrl", () => {
  it("accepts a bare domain and normalizes the scheme", () => {
    const result = validateUrl("example.com");
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.url).toBe("https://example.com");
  });

  it("accepts http and https", () => {
    expect(validateUrl("http://example.com").ok).toBe(true);
    expect(validateUrl("https://example.com/path?q=1").ok).toBe(true);
  });

  it("rejects an empty string", () => {
    const result = validateUrl("   ");
    expect(result.ok).toBe(false);
  });

  it("rejects non-http(s) schemes", () => {
    const result = validateUrl("ftp://example.com");
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.message).toMatch(/http/i);
  });

  it("blocks localhost (ssrf)", () => {
    expect(validateUrl("http://localhost:3000").ok).toBe(false);
    expect(validateUrl("localhost").ok).toBe(false);
  });

  it("blocks private and reserved ip ranges (ssrf)", () => {
    for (const host of [
      "http://127.0.0.1",
      "http://10.0.0.1",
      "http://192.168.1.1",
      "http://169.254.1.1",
      "http://172.16.0.1",
    ]) {
      const result = validateUrl(host);
      expect(result.ok, host).toBe(false);
    }
  });

  it("rejects malformed input", () => {
    expect(validateUrl("http://").ok).toBe(false);
  });
});
