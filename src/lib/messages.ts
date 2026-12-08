import "server-only";
import { connectToDatabase } from "./db";
import { Message, type MessageStatus } from "@/models/Message";

/** Plain, serializable shape passed from the database to dashboard components. */
export type MessageView = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
  createdAt: string;
};

export type StatusCounts = Record<MessageStatus | "total", number>;

/** Loads the newest messages (optionally filtered by status) plus counts per status. */
export async function getDashboardData(status?: MessageStatus) {
  await connectToDatabase();

  const filter = status ? { status } : {};
  const [docs, grouped] = await Promise.all([
    // Uses the { status: 1, createdAt: -1 } or { createdAt: -1 } index.
    Message.find(filter).sort({ createdAt: -1 }).limit(100).lean(),
    Message.aggregate<{ _id: MessageStatus; count: number }>([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  const counts: StatusCounts = { total: 0, new: 0, read: 0, archived: 0 };
  for (const g of grouped) {
    counts[g._id] = g.count;
    counts.total += g.count;
  }

  const messages: MessageView[] = docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    email: d.email,
    subject: d.subject,
    message: d.message,
    status: d.status,
    createdAt: new Date(d.createdAt).toISOString(),
  }));

  return { messages, counts };
}
