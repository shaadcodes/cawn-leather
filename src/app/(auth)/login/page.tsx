"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { loginAction } from "@/actions/auth";

export default function LoginPage() {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    const fd = new FormData(e.currentTarget);

    startTransition(async () => {
      const res = await loginAction(fd);
      if (res && !res.success) {
        setErrorMsg(res.error ?? "Login failed.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-serif text-4xl tracking-tight">Sign In</h1>
        <p className="text-xs text-muted-foreground">
          Access your B2B order pipeline or Admin Command Center.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Business Email
          </label>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full bg-card border border-border px-3.5 py-3 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Password
          </label>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full bg-card border border-border px-3.5 py-3 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        {errorMsg && (
          <p className="text-xs text-red-500 font-medium">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-foreground text-background py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          {isPending ? "Verifying..." : "Sign In"}
        </button>
      </form>

      <p className="text-xs text-muted-foreground pt-4 border-t border-border">
        New wholesale buyer or brand?{" "}
        <Link
          href="/signup"
          className="text-foreground font-semibold hover:text-primary underline underline-offset-4"
        >
          Create a Partner Account
        </Link>
      </p>
    </div>
  );
}
