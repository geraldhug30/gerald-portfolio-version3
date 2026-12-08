import Link from "next/link";
import { profile } from "@/content/profile";

/** Site footer with contact shortcut and a discreet admin link. */
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-base-300">
      <div className="section flex flex-col gap-4 py-10 text-sm text-base-content/70 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <div className="flex items-center gap-5">
          <a href={`mailto:${profile.email}`} className="link-hover link">
            {profile.email}
          </a>
          <Link href="/login" className="link-hover link font-mono text-xs uppercase tracking-widest">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
