import type { Metadata } from "next";
import Link from "next/link";
import { logoutAction } from "@/actions/auth";
import { deleteMessage, setMessageStatus } from "@/actions/messages";
import ConfirmSubmitButton from "@/components/ConfirmSubmitButton";
import { getDashboardData, type MessageView, type StatusCounts } from "@/lib/messages";
import { requireAdmin } from "@/lib/session";
import { MESSAGE_STATUSES, isMessageStatus, type MessageStatus } from "@/models/Message";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic"; // always read fresh data, never cache the inbox

const STATUS_BADGE: Record<MessageStatus, string> = {
  new: "badge-accent",
  read: "badge-ghost",
  archived: "badge-outline",
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString("en-PH", { timeZone: "Asia/Manila", dateStyle: "medium", timeStyle: "short" });

/**
 * Admin inbox. Protected twice: by middleware and by requireAdmin() here.
 * Every value is rendered as React text (auto-escaped), so stored messages can never inject HTML.
 */
export default async function DashboardPage({ searchParams }: { searchParams: { status?: string } }) {
  const session = await requireAdmin();
  const filter = isMessageStatus(searchParams.status) ? searchParams.status : undefined;

  let data: { messages: MessageView[]; counts: StatusCounts } | null = null;
  try {
    data = await getDashboardData(filter);
  } catch (error) {
    console.error("[dashboard] failed to load messages:", error instanceof Error ? error.message : error);
  }

  return (
    <section className="section pt-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Messages</h1>
          <p className="mt-1 text-sm text-base-content/70">Signed in as {session.sub}</p>
        </div>
        <form action={logoutAction}>
          <button type="submit" className="btn btn-outline btn-sm rounded-full">
            Sign out
          </button>
        </form>
      </div>

      {!data ? (
        <div role="alert" className="alert alert-error mt-8 rounded-2xl">
          <span>Couldn’t load messages. Check MONGODB_URI and that the database is reachable.</span>
        </div>
      ) : (
        <>
          {/* ---------- Stats ---------- */}
          <div className="stats stats-vertical mt-8 w-full rounded-3xl border border-base-300 bg-base-200/40 sm:stats-horizontal">
            {(["total", ...MESSAGE_STATUSES] as const).map((key) => (
              <div key={key} className="stat">
                <div className="stat-title font-mono text-xs uppercase tracking-wider">{key}</div>
                <div className="stat-value text-3xl">{data.counts[key]}</div>
              </div>
            ))}
          </div>

          {/* ---------- Filters ---------- */}
          <nav className="mt-8 flex flex-wrap gap-2" aria-label="Filter messages">
            {[undefined, ...MESSAGE_STATUSES].map((s) => (
              <Link
                key={s ?? "all"}
                href={s ? `/dashboard?status=${s}` : "/dashboard"}
                aria-current={filter === s ? "page" : undefined}
                className={`btn btn-sm rounded-full capitalize ${filter === s ? "btn-primary" : "btn-ghost"}`}
              >
                {s ?? "All"}
              </Link>
            ))}
          </nav>

          {/* ---------- Message list ---------- */}
          {data.messages.length === 0 ? (
            <p className="mt-10 rounded-3xl border border-dashed border-base-300 p-10 text-center text-base-content/60">
              No messages here yet.
            </p>
          ) : (
            <ul className="mt-6 space-y-4">
              {data.messages.map((m) => (
                <li key={m.id} className="rounded-3xl border border-base-300 p-6 transition-shadow hover:shadow-md">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-semibold">{m.subject}</h2>
                      <p className="text-sm text-base-content/70">
                        {m.name} · <span className="font-mono">{m.email}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`badge ${STATUS_BADGE[m.status]} capitalize`}>{m.status}</span>
                      <time dateTime={m.createdAt} className="font-mono text-xs text-base-content/60">
                        {formatDate(m.createdAt)}
                      </time>
                    </div>
                  </div>

                  {/* whitespace-pre-wrap keeps the sender's paragraphs; React escapes the text. */}
                  <p className="mt-4 whitespace-pre-wrap break-words leading-relaxed text-base-content/85">{m.message}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                      className="btn btn-primary btn-sm rounded-full"
                    >
                      Reply by email
                    </a>
                    {MESSAGE_STATUSES.filter((s) => s !== m.status).map((s) => (
                      <form key={s} action={setMessageStatus}>
                        <input type="hidden" name="id" value={m.id} />
                        <input type="hidden" name="status" value={s} />
                        <button type="submit" className="btn btn-ghost btn-sm rounded-full">
                          Mark {s}
                        </button>
                      </form>
                    ))}
                    <form action={deleteMessage}>
                      <input type="hidden" name="id" value={m.id} />
                      <ConfirmSubmitButton
                        confirmText="Delete this message permanently?"
                        className="btn btn-ghost btn-sm rounded-full text-error"
                      >
                        Delete
                      </ConfirmSubmitButton>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  );
}
