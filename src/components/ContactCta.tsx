import Link from "next/link";
import Reveal from "@/components/Reveal";

/** Closing call-to-action band reused on the home and about pages. */
export default function ContactCta() {
  return (
    <section className="section mt-24">
      <Reveal>
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-neutral px-8 py-12 text-neutral-content md:flex-row md:items-center md:justify-between md:px-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-content/60">Open line</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
              Looking for someone steady on the front line?
            </h2>
          </div>
          <Link href="/contact" className="btn btn-accent rounded-full px-8">
            Send me a message
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
