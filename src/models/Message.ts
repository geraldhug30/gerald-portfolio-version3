import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { CONTACT_LIMITS } from "@/lib/limits";

/** Lifecycle of a contact message in the dashboard inbox. */
export const MESSAGE_STATUSES = ["new", "read", "archived"] as const;
export type MessageStatus = (typeof MESSAGE_STATUSES)[number];

export const isMessageStatus = (value: unknown): value is MessageStatus =>
  typeof value === "string" && (MESSAGE_STATUSES as readonly string[]).includes(value);

/**
 * Contact message schema. Length limits mirror the zod schema, so the database rejects
 * oversized data even if a future code path skips validation.
 */
const messageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: CONTACT_LIMITS.name },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: CONTACT_LIMITS.email },
    subject: { type: String, required: true, trim: true, maxlength: CONTACT_LIMITS.subject },
    message: { type: String, required: true, trim: true, maxlength: CONTACT_LIMITS.message },
    status: { type: String, enum: MESSAGE_STATUSES, default: "new" },
    // Privacy-sensitive metadata is hidden from queries unless explicitly selected.
    ipHash: { type: String, select: false },
    userAgent: { type: String, maxlength: 300, select: false },
    // Bump when the document shape changes; lets migrations target old documents.
    schemaVersion: { type: Number, default: 1 },
  },
  { timestamps: true, collection: "messages" },
);

/*
 * INDEXES (see docs/MIGRATIONS.md before changing):
 *  - { createdAt: -1 }             "All messages, newest first" (dashboard default view)
 *  - { status: 1, createdAt: -1 }  Filter tabs (New / Read / Archived) + status counts
 *  - { email: 1, createdAt: -1 }   Look up every message from one sender
 */
messageSchema.index({ createdAt: -1 });
messageSchema.index({ status: 1, createdAt: -1 });
messageSchema.index({ email: 1, createdAt: -1 });

export type MessageDoc = InferSchemaType<typeof messageSchema>;

// Reuse the compiled model across hot reloads instead of redefining it (OverwriteModelError).
export const Message: Model<MessageDoc> =
  (models.Message as Model<MessageDoc> | undefined) ?? model<MessageDoc>("Message", messageSchema);
