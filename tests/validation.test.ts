import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/validation";

const valid = {
  name: "  Ana <b>Cruz</b> ",
  email: " ANA@Example.com ",
  subject: "Hiring inquiry",
  message: "Hello Gerald, we would like to talk.",
};

describe("contactSchema", () => {
  it("accepts a valid message and returns cleaned values", () => {
    const result = contactSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Ana Cruz");
      expect(result.data.email).toBe("ana@example.com");
    }
  });

  it("rejects a name that is only markup", () => {
    const result = contactSchema.safeParse({ ...valid, name: "<script>x</script>" });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.flatten().fieldErrors.name).toBeDefined();
  });

  it("rejects an invalid email address", () => {
    const result = contactSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects missing fields (e.g. null from FormData)", () => {
    const result = contactSchema.safeParse({ name: null, email: null, subject: null, message: null });
    expect(result.success).toBe(false);
  });

  it("rejects non-string payloads used for NoSQL injection", () => {
    const result = contactSchema.safeParse({ ...valid, email: { $gt: "" } });
    expect(result.success).toBe(false);
  });
});
