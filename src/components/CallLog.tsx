import Reveal from "@/components/Reveal";
import type { Role } from "@/content/profile";

/**
 * Work history styled as a call log: monospace period on the left, role details on
 * the right, a role tag (CSR / QC / TL) like a queue label.
 */
export default function CallLog({ roles }: { roles: Role[] }) {
  return (
    <ol className="divide-y divide-base-300 border-y border-base-300">
      {roles.map((role, i) => (
        <li key={`${role.company}-${role.period}`}>
          <Reveal delay={i * 0.05}>
            <article className="grid gap-3 rounded-2xl px-2 py-8 transition-colors duration-300 hover:bg-base-200/60 md:grid-cols-[200px_1fr] md:gap-8 md:px-4">
              <div className="font-mono text-xs uppercase tracking-wider text-base-content/60">
                {role.period}
                {role.current && (
                  <span className="mt-2 flex items-center gap-2 text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" /> Current
                  </span>
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-semibold tracking-tight">{role.company}</h3>
                  <span className="badge badge-outline font-mono text-[0.65rem]">{role.tag}</span>
                </div>
                <p className="mt-1 text-secondary">{role.title}</p>
                <ul className="mt-4 space-y-2 text-base-content/80">
                  {role.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
