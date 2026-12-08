import type { Metadata } from "next";
import Image from "next/image";
import CallLog from "@/components/CallLog";
import ContactCta from "@/components/ContactCta";
import Reveal from "@/components/Reveal";
import { education, experience, profile, skillGroups } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}: experience, education and skills.`,
};

/** About page: summary, skills, education and full experience. */
export default function AboutPage() {
  return (
    <>
      <section className="section grid gap-12 pt-10 md:grid-cols-[1fr_2fr] md:pt-16">
        <Reveal>
          <Image
            src="/images/gerald-hug.jpg"
            alt="Portrait of Gerald Hug"
            width={1452}
            height={1776}
            sizes="(min-width: 768px) 320px, 70vw"
            className="aspect-[4/5] w-full max-w-xs rounded-3xl object-cover shadow-lg"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">About</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
          <p className="mt-2 text-lg text-secondary">{profile.role}</p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-base-content/80">
            {profile.summary.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------- Skills ---------- */}
      <section className="section mt-24" aria-labelledby="skills-heading">
        <Reveal>
          <p className="eyebrow">Toolkit</p>
          <h2 id="skills-heading" className="mt-3 text-3xl font-semibold tracking-tight">
            Skills
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-base-300 p-7">
                <h3 className="font-semibold">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="badge badge-lg border-base-300 bg-base-200 py-3.5">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Education ---------- */}
      <section className="section mt-24" aria-labelledby="education-heading">
        <Reveal>
          <p className="eyebrow">Training</p>
          <h2 id="education-heading" className="mt-3 text-3xl font-semibold tracking-tight">
            Education
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <article className="h-full rounded-3xl bg-base-200/60 p-7">
                <p className="font-mono text-xs uppercase tracking-wider text-base-content/60">{e.year}</p>
                <h3 className="mt-3 text-xl font-semibold">{e.title}</h3>
                <p className="text-secondary">{e.school}</p>
                <p className="mt-3 leading-relaxed text-base-content/75">{e.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section className="section mt-24" aria-labelledby="about-experience-heading">
        <Reveal>
          <p className="eyebrow">Call log</p>
          <h2 id="about-experience-heading" className="mt-3 text-3xl font-semibold tracking-tight">
            Experience
          </h2>
        </Reveal>
        <div className="mt-8">
          <CallLog roles={experience} />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
