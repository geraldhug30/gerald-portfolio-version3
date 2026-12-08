"use server";

import { isValidObjectId } from "mongoose";
import { revalidatePath } from "next/cache";
import { connectToDatabase } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { Message, isMessageStatus } from "@/models/Message";

/**
 * Dashboard mutations. Each action re-verifies the session (server actions are public
 * POST endpoints) and validates its inputs before touching the database.
 */

export async function setMessageStatus(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = formData.get("status");
  if (!isValidObjectId(id) || !isMessageStatus(status)) return;

  await connectToDatabase();
  await Message.updateOne({ _id: id }, { $set: { status } });
  revalidatePath("/dashboard");
}

export async function deleteMessage(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!isValidObjectId(id)) return;

  await connectToDatabase();
  await Message.deleteOne({ _id: id });
  revalidatePath("/dashboard");
}
