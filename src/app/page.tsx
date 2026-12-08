import Image from "next/image";
import Link from "next/link";
import CallLog from "@/components/CallLog";
import ContactCta from "@/components/ContactCta";
import Reveal from "@/components/Reveal";
import { experience, profile, strengths } from "@/content/profile";

/** Home page: hero, three strengths, and the full work history as a call log. */
export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="section grid items-center gap-14 pb-20 pt-8 md:grid-cols-[1.3fr_1fr] md:pt-16">
        <Reveal>
          <p className="eyebrow">Customer service · Quality control · {profile.location.split(",")[0]}</p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Calm on the line.
            <br />
            <span className="text-secondary">Sharp on the </span>
            <span className="underline decoration-accent decoration-[6px] underline-offset-[10px]">details.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-base-content/80">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary rounded-full px-7">
              Start a conversation
            </Link>
            <Link href="/#experience" className="btn btn-outline rounded-full px-7">
              See my work history
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative mx-auto w-full max-w-sm">
          <Image
            src="/images/gerald-hug.jpg"
            alt="Portrait of Gerald Hug in a gray suit, light blue shirt and striped navy tie"
            width={1452}
            height={1776}
            priority
            sizes="(min-width: 768px) 384px, 90vw"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
          />
          {/* "Status ticket" card, the site's call-center motif. */}
          <div className="absolute -bottom-6 -left-4 rounded-2xl border border-base-300 bg-base-100 p-4 shadow-lg sm:-left-8">
            <p className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-widest text-base-content/70">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              On shift
            </p>
            <p className="mt-2 font-semibold">Tata Consultancy Services</p>
            <p className="text-sm text-base-content/70">Customer Service Rep · since Apr 2025</p>
          </div>
        </Reveal>
      </section>

      {/* ---------- Strengths ---------- */}
      <section className="section mt-8" aria-labelledby="strengths-heading">
        <h2 id="strengths-heading" className="sr-only">
          What I do
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {strengths.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-base-300 bg-base-200/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-md">
                <p className="eyebrow">{s.label}</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-base-content/75">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Experience ---------- */}
      <section id="experience" className="section mt-28 scroll-mt-24" aria-labelledby="experience-heading">
        <Reveal>
          <p className="eyebrow">Call log</p>
          <h2 id="experience-heading" className="mt-3 text-4xl font-semibold tracking-tight">
            Work history
          </h2>
        </Reveal>
        <div className="mt-10">
          <CallLog roles={experience} />
        </div>
      </section>

      <ContactCta />
    </>
  );
}
