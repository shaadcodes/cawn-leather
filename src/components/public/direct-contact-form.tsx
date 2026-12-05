"use client";

import { useState, useTransition } from "react";
import { submitManufacturingEnquiry } from "@/actions/enquiry";
import { CheckCircle2, Loader2 } from "lucide-react";

export function DirectContactForm() {
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const res = await submitManufacturingEnquiry(formData);
      if (res.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(res.error ?? "Submission failed.");
      }
    });
  }

  if (submitted) {
    return (
      <div className="border border-border bg-card p-8 lg:p-12 space-y-5">
        <CheckCircle2 className="w-12 h-12 text-primary" />
        <h3 className="font-serif text-3xl">Enquiry Received. Thank You.</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Your manufacturing enquiry has been logged in our system. Our Kanpur
          production team will review your specifications and respond via
          business email or WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="border border-border px-6 py-2.5 text-xs uppercase tracking-widest font-semibold hover:border-primary hover:text-primary transition-colors"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-border bg-card p-6 lg:p-10 space-y-6"
    >
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
            Full Name *
          </label>
          <input
            name="fullName"
            required
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
            Company / Brand Name *
          </label>
          <input
            name="companyName"
            required
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
            Business Email *
          </label>
          <input
            name="email"
            type="email"
            required
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
            WhatsApp / Phone *
          </label>
          <input
            name="phoneWhatsapp"
            type="tel"
            placeholder="+ country code"
            required
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
            Country *
          </label>
          <input
            name="country"
            required
            placeholder="e.g. India, United Kingdom, Germany"
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
            Product Category *
          </label>
          <select
            name="category"
            required
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          >
            <option value="">Select a category</option>
            <option value="Men's Leather Accessories">
              Men’s Leather Accessories
            </option>
            <option value="Women's Leather Collection">
              Women’s Leather Collection
            </option>
            <option value="Bags & Travel Collection">
              Bags & Travel Collection
            </option>
            <option value="Lifestyle & Corporate Collection">
              Lifestyle & Corporate Collection
            </option>
            <option value="Multiple Categories">Multiple Categories</option>
          </select>
        </div>
      </div>

      {/* Interested In Radios */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider mb-2">
          Interested In *
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(
            [
              "Bulk Order",
              "Private Label",
              "Custom Manufacturing",
              "Product Development",
            ] as const
          ).map((item, idx) => (
            <label
              key={item}
              className="flex items-center gap-2 border border-border px-3 py-2.5 text-xs font-medium cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/10"
            >
              <input
                type="radio"
                name="interestType"
                value={item}
                defaultChecked={idx === 1}
                className="accent-primary"
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
            Estimated Quantity{" "}
            <span className="text-muted-foreground font-normal">
              (Optional)
            </span>
          </label>
          <input
            name="quantity"
            placeholder="e.g. 250 units per style"
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
            Leather Preference{" "}
            <span className="text-muted-foreground font-normal">
              (Optional)
            </span>
          </label>
          <select
            name="leatherPreference"
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          >
            <option value="Full-grain leather">Full-grain leather</option>
            <option value="Top-grain leather">Top-grain leather</option>
            <option value="Nubuck / suede">Nubuck / suede</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
          Additional Specifications{" "}
          <span className="text-muted-foreground font-normal">(Optional)</span>
        </label>
        <textarea
          name="requirements"
          rows={3}
          placeholder="Sizes, colours, hardware finish, custom packaging, target timeline..."
          className="w-full bg-background border border-border p-3.5 text-sm focus:outline-none focus:border-primary"
        />
      </div>

      {errorMsg && (
        <p className="text-xs text-red-500 font-medium">{errorMsg}</p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <span className="text-xs text-muted-foreground">
          We review every enquiry within 24 business hours.
        </span>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50"
        >
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          {isPending ? "Sending Enquiry..." : "Submit Manufacturing Enquiry"}
        </button>
      </div>
    </form>
  );
}
