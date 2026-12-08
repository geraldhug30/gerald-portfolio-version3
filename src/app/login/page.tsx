import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Admin login", robots: { index: false, follow: false } };

/** Admin login. Already signed-in visitors go straight to the dashboard. */
export default async function LoginPage() {
  if (await getSession()) redirect("/dashboard");

  return (
    <section className="section flex justify-center pt-16">
      <div className="w-full max-w-sm rounded-3xl border border-base-300 bg-base-200/40 p-8">
        <p className="eyebrow">Admin</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-2 text-sm text-base-content/70">View messages sent through the contact form.</p>
        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </section>
  );
}
