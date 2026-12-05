"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { signupAction } from "@/actions/auth";

export default function SignupPage() {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    const fd = new FormData(e.currentTarget);

    startTransition(async () => {
      const res = await signupAction(fd);
      if (res && !res.success) {
        setErrorMsg(res.error ?? "Registration failed.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-serif text-4xl tracking-tight">
          Partner Registration
        </h1>
        <p className="text-xs text-muted-foreground">
          Register with the same email used on your RFQ to automatically sync
          past orders.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <input
              name="fullName"
              required
              className="w-full bg-card border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
              Company / Brand
            </label>
            <input
              name="companyName"
              required
              className="w-full bg-card border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Business Email
          </label>
          <input
            name="email"
            type="email"
            required
            className="w-full bg-card border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
              WhatsApp / Phone
            </label>
            <input
              name="phoneWhatsapp"
              type="tel"
              placeholder="+91 / +1..."
              required
              className="w-full bg-card border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
              Country
            </label>
            <input
              name="country"
              required
              className="w-full bg-card border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Password (Min. 8 Characters)
          </label>
          <input
            name="password"
            type="password"
            minLength={8}
            required
            className="w-full bg-card border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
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
          {isPending ? "Creating Account..." : "Register B2B Account"}
        </button>
      </form>

      <p className="text-xs text-muted-foreground pt-4 border-t border-border">
        Already registered?{" "}
        <Link
          href="/login"
          className="text-foreground font-semibold hover:text-primary underline underline-offset-4"
        >
          Sign in here
        </Link>
      </p>
    </div>
  );
}
