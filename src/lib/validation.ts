import { z } from "zod";
import { CONTACT_LIMITS } from "./limits";
import { sanitizeText } from "./sanitize";

export { CONTACT_LIMITS };

/** Anything that isn't a string (null, objects like {$gt: ""}) becomes "" and fails validation. */
const asString = (value: unknown): string => (typeof value === "string" ? value : "");

/**
 * Contact form schema. Each field is sanitized FIRST (preprocess), then validated,
 * so length checks run against the text we will actually store.
 */
export const contactSchema = z.object({
  name: z.preprocess(
    (v) => sanitizeText(v, { maxLength: CONTACT_LIMITS.name }),
    z.string().min(2, "Please enter your name."),
  ),
  email: z.preprocess(
    (v) => asString(v).trim().toLowerCase(),
    z
      .string()
      .min(1, "Please enter your email address.")
      .max(CONTACT_LIMITS.email, "That email address is too long.")
      .email("Please enter a valid email address."),
  ),
  subject: z.preprocess(
    (v) => sanitizeText(v, { maxLength: CONTACT_LIMITS.subject }),
    z.string().min(3, "Subject should be at least 3 characters."),
  ),
  message: z.preprocess(
    (v) => sanitizeText(v, { multiline: true, maxLength: CONTACT_LIMITS.message }),
    z.string().min(10, "Message should be at least 10 characters."),
  ),
});

export type ContactInput = z.infer<typeof contactSchema>;
