import Link from "next/link";

/** 404 page. */
export default function NotFound() {
  return (
    <section className="section flex flex-col items-start pt-24">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 text-5xl font-bold tracking-tight">This line isn’t connected.</h1>
      <p className="mt-4 text-lg text-base-content/70">The page you’re looking for doesn’t exist.</p>
      <Link href="/" className="btn btn-primary mt-8 rounded-full px-7">
        Back to home
      </Link>
    </section>
  );
}
