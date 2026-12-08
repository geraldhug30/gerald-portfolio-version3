/**
 * Field limits shared by the zod schema, the Mongoose model, and the form's maxLength
 * attributes. Kept in its own dependency-free file so client components can import it
 * without bundling zod.
 */
export const CONTACT_LIMITS = { name: 80, email: 254, subject: 120, message: 2000 } as const;
