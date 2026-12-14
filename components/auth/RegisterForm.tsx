"use client";

import { useActionState } from "react";

import { register } from "@/lib/auth-actions";

const styles = {
  form: "mt-8 flex flex-col gap-4",
  input:
    "rounded-full border border-line bg-surface px-5 py-3 text-sm focus-visible:outline-2 focus-visible:outline-accent",
  error: "text-sm text-danger",
  button:
    "cursor-pointer rounded-full bg-accent px-5 py-3 text-sm font-medium text-canvas disabled:opacity-60",
};

export function RegisterForm() {
  const [error, action, pending] = useActionState(register, undefined);

  return (
    <form action={action} className={styles.form}>
      <input
        name="name"
        placeholder="Name"
        aria-label="Name"
        autoComplete="name"
        required
        className={styles.input}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        aria-label="Email"
        autoComplete="email"
        required
        className={styles.input}
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        aria-label="Password"
        autoComplete="new-password"
        minLength={8}
        required
        className={styles.input}
      />
      {error && <p className={styles.error}>{error}</p>}
      <button type="submit" disabled={pending} className={styles.button}>
        Create account
      </button>
    </form>
  );
}