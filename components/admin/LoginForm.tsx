"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, {});

  return (
    <form action={action} className="card space-y-4 p-6">
      <label className="block">
        <span className="mb-1 block text-sm">Email</span>
        <input name="email" type="email" required autoComplete="username" className="field" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm">Password</span>
        <input name="password" type="password" required autoComplete="current-password" className="field" />
      </label>
      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <p role="alert" className="text-red-400">{state.error}</p>
    </form>
  );
}
