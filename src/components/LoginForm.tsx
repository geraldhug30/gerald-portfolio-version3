"use client";

import { useFormState, useFormStatus } from "react-dom";
import { loginAction, type LoginState } from "@/actions/auth";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn-primary w-full rounded-full" disabled={pending}>
      {pending && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
      Sign in
    </button>
  );
}

/** Username/password form for the single admin account. */
export default function LoginForm() {
  const [state, formAction] = useFormState<LoginState, FormData>(loginAction, {});

  return (
    <form action={formAction} className="space-y-5">
      <label className="form-control">
        <span className="label-text mb-2 font-medium">Username</span>
        <input name="username" type="text" required maxLength={64} autoComplete="username" className="input input-bordered rounded-2xl" />
      </label>
      <label className="form-control">
        <span className="label-text mb-2 font-medium">Password</span>
        <input name="password" type="password" required maxLength={128} autoComplete="current-password" className="input input-bordered rounded-2xl" />
      </label>
      <div aria-live="polite">
        {state.error && (
          <div role="alert" className="alert alert-error rounded-2xl">
            <span>{state.error}</span>
          </div>
        )}
      </div>
      <SubmitButton />
    </form>
  );
}
