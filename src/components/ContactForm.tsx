"use client";

import { useEffect, useRef } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { submitContact, type ContactState } from "@/actions/contact";
import { CONTACT_LIMITS } from "@/lib/limits";

const initialState: ContactState = { status: "idle" };

/** Submit button that shows a spinner while the server action runs. */
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary w-full rounded-full sm:w-auto sm:px-10" disabled={pending}>
      {pending && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

/**
 * Contact form. Browser limits (required, maxLength, type="email") give quick feedback,
 * but they are NOT security: the server action re-validates and sanitizes everything.
 */
export default function ContactForm() {
  const [state, formAction] = useFormState(submitContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // Clear the fields after a successful send.
  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const err = state.fieldErrors ?? {};
  const inputClass = (field: keyof typeof err) =>
    `w-full rounded-2xl transition-colors focus:border-primary ${err[field] ? "input-error" : ""}`;

  return (
    <form ref={formRef} action={formAction} className="space-y-5">
      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-control">
          <span className="label-text mb-2 font-medium">Name</span>
          <input
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={CONTACT_LIMITS.name}
            autoComplete="name"
            className={`input input-bordered ${inputClass("name")}`}
            aria-invalid={Boolean(err.name)}
          />
          {err.name && <span className="mt-1.5 text-sm text-error">{err.name}</span>}
        </label>

        <label className="form-control">
          <span className="label-text mb-2 font-medium">Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={CONTACT_LIMITS.email}
            autoComplete="email"
            className={`input input-bordered ${inputClass("email")}`}
            aria-invalid={Boolean(err.email)}
          />
          {err.email && <span className="mt-1.5 text-sm text-error">{err.email}</span>}
        </label>
      </div>

      <label className="form-control">
        <span className="label-text mb-2 font-medium">Subject</span>
        <input
          name="subject"
          type="text"
          required
          minLength={3}
          maxLength={CONTACT_LIMITS.subject}
          className={`input input-bordered ${inputClass("subject")}`}
          aria-invalid={Boolean(err.subject)}
        />
        {err.subject && <span className="mt-1.5 text-sm text-error">{err.subject}</span>}
      </label>

      <label className="form-control">
        <span className="label-text mb-2 font-medium">Message</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={CONTACT_LIMITS.message}
          rows={6}
          className={`textarea textarea-bordered text-base ${inputClass("message")}`}
          aria-invalid={Boolean(err.message)}
        />
        {err.message && <span className="mt-1.5 text-sm text-error">{err.message}</span>}
      </label>

      {/* Status message, announced to screen readers. */}
      <div aria-live="polite">
        {state.message && (
          <div role="status" className={`alert rounded-2xl ${state.status === "success" ? "alert-success" : "alert-error"}`}>
            <span>{state.message}</span>
          </div>
        )}
      </div>

      <SubmitButton />
    </form>
  );
}
