import { describe, expect, it } from "vitest";
import { sanitizeText } from "@/lib/sanitize";

describe("sanitizeText", () => {
  it("removes script blocks together with their contents", () => {
    expect(sanitizeText('Hi<script>alert("x")</script> there')).toBe("Hi there");
  });

  it("strips tags but keeps the visible text", () => {
    expect(sanitizeText("<b>Bold</b> move")).toBe("Bold move");
  });

  it("drops event-handler payloads hidden in tags", () => {
    expect(sanitizeText('<img src=x onerror="alert(1)">Hello')).toBe("Hello");
  });

  it("catches full-width look-alike brackets after normalization", () => {
    expect(sanitizeText("\uFF1Cb\uFF1Ehi\uFF1C/b\uFF1E")).toBe("hi");
  });

  it("keeps harmless angle brackets used in plain text", () => {
    expect(sanitizeText("2 < 3 and 5 > 4")).toBe("2 < 3 and 5 > 4");
  });

  it("removes invisible control characters", () => {
    expect(sanitizeText("Hel\u0000lo\u0007")).toBe("Hello");
  });

  it("collapses whitespace on single-line fields", () => {
    expect(sanitizeText("  Ana \n  Cruz  ")).toBe("Ana Cruz");
  });

  it("keeps paragraphs on multiline fields but limits blank lines", () => {
    expect(sanitizeText("Line 1\r\n\r\n\r\n\r\nLine 2", { multiline: true })).toBe("Line 1\n\nLine 2");
  });

  it("enforces a maximum length", () => {
    expect(sanitizeText("abcdef", { maxLength: 3 })).toBe("abc");
  });

  it("returns an empty string for non-string input", () => {
    expect(sanitizeText(42)).toBe("");
    expect(sanitizeText(null)).toBe("");
  });
});
