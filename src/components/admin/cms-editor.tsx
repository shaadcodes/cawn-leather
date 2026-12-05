"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2, Check, Loader2 } from "lucide-react";
import { updateBannerAction, updateFooterConfigAction } from "@/actions/admin";
import type { BannerConfig, FooterConfig } from "@/lib/queries/site-config";

export function CmsEditor({
  initialBanner,
  initialFooter,
}: {
  initialBanner: BannerConfig;
  initialFooter: FooterConfig;
}) {
  const [banner, setBanner] = useState(initialBanner);
  const [links, setLinks] = useState(initialFooter.quickLinks);
  const [contact, setContact] = useState(initialFooter.contact);
  const [newLabel, setNewLabel] = useState("");
  const [newHref, setNewHref] = useState("");
  const [savedTag, setSavedTag] = useState<"banner" | "footer" | null>(null);
  const [isPending, startTransition] = useTransition();

  function saveBanner(e: React.FormEvent) {
    e.preventDefault();
    setSavedTag(null);
    startTransition(async () => {
      await updateBannerAction(banner);
      setSavedTag("banner");
    });
  }

  function addLink() {
    if (!newLabel.trim() || !newHref.trim()) return;
    setLinks([...links, { label: newLabel.trim(), href: newHref.trim() }]);
    setNewLabel("");
    setNewHref("");
  }

  function removeLink(idx: number) {
    setLinks(links.filter((_, i) => i !== idx));
  }

  function saveFooter(e: React.FormEvent) {
    e.preventDefault();
    setSavedTag(null);
    startTransition(async () => {
      await updateFooterConfigAction({ quickLinks: links, contact });
      setSavedTag("footer");
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Announcement Banner Manipulation */}
      <form
        onSubmit={saveBanner}
        className="border border-border bg-card p-6 space-y-5"
      >
        <div className="flex items-center justify-between border-b border-border pb-4">
          <h2 className="font-serif text-2xl">Announcements Banner</h2>
          <label className="flex items-center gap-2 text-xs uppercase tracking-wider cursor-pointer">
            <input
              type="checkbox"
              checked={banner.isVisible}
              onChange={(e) =>
                setBanner({ ...banner, isVisible: e.target.checked })
              }
              className="accent-primary w-4 h-4"
            />
            Visible
          </label>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">
              Banner Copy
            </label>
            <input
              value={banner.text}
              onChange={(e) => setBanner({ ...banner, text: e.target.value })}
              className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold mb-1.5">
              CTA Target Link
            </label>
            <input
              value={banner.ctaLink}
              onChange={(e) =>
                setBanner({ ...banner, ctaLink: e.target.value })
              }
              placeholder="/contact"
              className="w-full bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="bg-foreground text-background px-6 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center gap-2"
        >
          {isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : savedTag === "banner" ? (
            <Check className="w-3.5 h-3.5" />
          ) : null}
          {savedTag === "banner" ? "Banner Revalidated" : "Save Banner"}
        </button>
      </form>

      {/* Footer Links & Contact Manipulation */}
      <form
        onSubmit={saveFooter}
        className="border border-border bg-card p-6 space-y-5"
      >
        <div className="border-b border-border pb-4">
          <h2 className="font-serif text-2xl">Footer Links & Contact</h2>
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider font-semibold block">
            Active Footer Links
          </span>
          {links.map((link, idx) => (
            <div
              key={`${link.href}-${idx}`}
              className="flex items-center justify-between border border-border bg-background px-3 py-2 text-xs"
            >
              <span>
                <strong>{link.label}</strong>{" "}
                <span className="text-muted-foreground">({link.href})</span>
              </span>
              <button
                type="button"
                onClick={() => removeLink(idx)}
                className="text-muted-foreground hover:text-red-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          <div className="grid grid-cols-12 gap-2 pt-2">
            <input
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Label (e.g. Sizing)"
              className="col-span-5 bg-background border border-border px-2.5 py-2 text-xs focus:outline-none focus:border-primary"
            />
            <input
              value={newHref}
              onChange={(e) => setNewHref(e.target.value)}
              placeholder="/path"
              className="col-span-5 bg-background border border-border px-2.5 py-2 text-xs focus:outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={addLink}
              className="col-span-2 border border-border hover:border-primary flex items-center justify-center"
              title="Add footer link"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-border">
          <input
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
            placeholder="Business Email"
            className="bg-background border border-border px-3 py-2 text-xs focus:outline-none focus:border-primary"
          />
          <input
            value={contact.whatsapp}
            onChange={(e) =>
              setContact({ ...contact, whatsapp: e.target.value })
            }
            placeholder="WhatsApp (digits only)"
            className="bg-background border border-border px-3 py-2 text-xs focus:outline-none focus:border-primary"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="bg-foreground text-background px-6 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center gap-2"
        >
          {isPending ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : savedTag === "footer" ? (
            <Check className="w-3.5 h-3.5" />
          ) : null}
          {savedTag === "footer" ? "Footer Revalidated" : "Save Footer Changes"}
        </button>
      </form>
    </div>
  );
}
