"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, FileUp, Loader2, X } from "lucide-react";
import { submitManufacturingEnquiry } from "@/actions/enquiry";

const MAX_MB = 10;

export function DetailedContactForm() {
  const [isPending, startTransition] = useTransition();
  const [uploading, setUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{
    url: string;
    name: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_MB * 1024 * 1024) {
      setErrorMsg(
        `File exceeds ${MAX_MB} MB. Compress it or send via WhatsApp.`,
      );
      return;
    }

    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      setUploadedFile({ url: data.url, name: data.fileName });
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not upload file.",
      );
    } finally {
      setUploading(false);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    const fd = new FormData(e.currentTarget);
    if (uploadedFile?.url) {
      fd.set("attachmentUrl", uploadedFile.url);
    }

    startTransition(async () => {
      const res = await submitManufacturingEnquiry(fd);
      if (res.success) {
        setSubmitted(true);
        setUploadedFile(null);
      } else {
        setErrorMsg(res.error ?? "Submission failed.");
      }
    });
  }

  if (submitted) {
    return (
      <div className="border border-border bg-card p-8 lg:p-12 space-y-5">
        <CheckCircle2 className="w-12 h-12 text-primary" />
        <h2 className="font-serif text-3xl">Manufacturing Brief Received</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Your enquiry and any attached reference files have been stored for our
          Kanpur production engineers. Expect a response by email or WhatsApp
          within 24 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="border border-border px-6 py-2.5 text-xs font-semibold uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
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
            list="cawn-countries"
            required
            className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
          <datalist id="cawn-countries">
            <option value="India" />
            <option value="United States" />
            <option value="United Kingdom" />
            <option value="Germany" />
            <option value="France" />
            <option value="Italy" />
            <option value="United Arab Emirates" />
            <option value="Australia" />
            <option value="Canada" />
            <option value="Japan" />
            <option value="Singapore" />
          </datalist>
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

      {/* Interest Type */}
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
          ).map((opt, i) => (
            <label
              key={opt}
              className="flex items-center gap-2 border border-border px-3 py-2.5 text-xs font-medium cursor-pointer hover:border-primary has-checked:border-primary has-checked:bg-primary/10"
            >
              <input
                type="radio"
                name="interestType"
                value={opt}
                defaultChecked={i === 1}
                className="accent-primary"
              />
              {opt}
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
            placeholder="e.g. 500 units per style"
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

      {/* 10 MB Tech Pack Upload Dropzone */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider mb-2">
          Reference Image, Logo Vector or Tech Pack{" "}
          <span className="text-muted-foreground font-normal">
            (Optional · Max 10 MB)
          </span>
        </span>
        {uploadedFile ? (
          <div className="flex items-center justify-between border border-primary bg-primary/10 px-4 py-3 text-xs">
            <span className="font-medium truncate">{uploadedFile.name}</span>
            <button
              type="button"
              onClick={() => setUploadedFile(null)}
              className="text-muted-foreground hover:text-foreground ml-3"
              aria-label="Remove attachment"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <label className="flex items-center gap-4 border border-dashed border-primary/60 bg-background p-4 cursor-pointer hover:bg-muted/30 transition-colors">
            <input
              type="file"
              accept=".jpg,.jpeg,.png,.webp,.pdf,.ai,.psd,.zip"
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
            {uploading ? (
              <Loader2 className="w-5 h-5 text-primary animate-spin shrink-0" />
            ) : (
              <FileUp className="w-5 h-5 text-primary shrink-0" />
            )}
            <span className="text-xs text-muted-foreground">
              <strong className="text-foreground">
                {uploading ? "Uploading file..." : "Choose a file"}
              </strong>{" "}
              — JPG, PNG, PDF, AI, PSD, or ZIP up to 10 MB
            </span>
          </label>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-2">
          Detailed Requirements
        </label>
        <textarea
          name="requirements"
          rows={4}
          placeholder="Dimensions, colourways, logo embossing placement, packaging, and target delivery window..."
          className="w-full bg-background border border-border p-3.5 text-sm focus:outline-none focus:border-primary"
        />
      </div>

      {errorMsg && (
        <p className="text-xs text-red-500 font-medium">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={isPending || uploading}
        className="w-full sm:w-auto bg-foreground text-background px-9 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
        {isPending ? "Submitting Brief..." : "Submit Manufacturing Enquiry"}
      </button>
    </form>
  );
}
