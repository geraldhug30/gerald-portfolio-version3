import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}.`,
};

/** Contact page: direct details on the left, the database-backed form on the right. */
export default function ContactPage() {
  const details = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "Phone", value: profile.phoneDisplay, href: `tel:${profile.phoneHref}` },
    { label: "Based in", value: profile.location },
  ];

  return (
    <section className="section grid gap-14 pt-10 md:grid-cols-[1fr_1.4fr] md:pt-16">
      <Reveal>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">Let’s talk.</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-base-content/80">
          Whether it’s a role, a project, or a question, send a message and I’ll reply as soon as I can.
        </p>
        <dl className="mt-10 space-y-6">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="eyebrow">{d.label}</dt>
              <dd className="mt-1 text-lg">
                {d.href ? (
                  <a href={d.href} className="link-hover link">
                    {d.value}
                  </a>
                ) : (
                  d.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="relative rounded-3xl border border-base-300 bg-base-200/40 p-6 sm:p-9">
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
