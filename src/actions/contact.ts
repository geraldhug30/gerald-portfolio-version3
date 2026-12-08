"use server";

import { headers } from "next/headers";
import { connectToDatabase } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";
import { getClientIp, hashIp } from "@/lib/request";
import { sanitizeText } from "@/lib/sanitize";
import { contactSchema } from "@/lib/validation";
import { Message } from "@/models/Message";

type ContactField = "name" | "email" | "subject" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
};

const SUCCESS: ContactState = {
  status: "success",
  message: "Thank you! Your message was sent. I’ll get back to you soon.",
};

/**
 * Server action behind the contact form.
 * Order matters: cheap checks (honeypot, rate limit) run before validation and the database.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // SPAM: the hidden "website" field is invisible to people; bots tend to fill it.
  // Pretend success so the bot learns nothing, but store nothing.
  if (String(formData.get("website") ?? "").length > 0) return SUCCESS;

  // ABUSE: max 5 messages per IP per hour.
  const ip = getClientIp();
  if (!rateLimit(`contact:${ip}`, 5, 60 * 60 * 1000)) {
    return { status: "error", message: "Too many messages from your connection. Please try again later." };
  }

  // VALIDATION + SANITIZING: the schema strips markup before checking lengths.
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const f = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: {
        name: f.name?.[0],
        email: f.email?.[0],
        subject: f.subject?.[0],
        message: f.message?.[0],
      },
    };
  }

  try {
    await connectToDatabase();
    await Message.create({
      ...parsed.data,
      ipHash: hashIp(ip),
      userAgent: sanitizeText(headers().get("user-agent"), { maxLength: 300 }),
    });
    return SUCCESS;
  } catch (error) {
    // Log only the error message; never echo database details back to the visitor.
    console.error("[contact] failed to save message:", error instanceof Error ? error.message : error);
    return {
      status: "error",
      message: "Something went wrong on my side. Please try again, or email me directly.",
    };
  }
}
