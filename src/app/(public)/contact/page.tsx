import { Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { PageIntro } from "@/components/public/page-intro";
import { DetailedContactForm } from "@/components/public/detailed-contact-form";

export const metadata = {
  title: "Contact & Manufacturing Enquiry | Cawn Leather",
  description:
    "Send your private-label tech packs, reference images, or bulk leather manufacturing requirements directly to our Kanpur workshop.",
};

export default function ContactPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Direct Factory Desk"
        title="Let’s Manufacture Something Great."
        description="Share your product requirements, upload reference sketches or CAD files (up to 10 MB), and receive a structured B2B quotation from Kanpur."
      />

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-border bg-card p-6 space-y-5 text-sm">
              <h2 className="font-serif text-2xl">Kanpur Production Office</h2>
              <div className="space-y-4 text-xs text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Kanpur, Uttar Pradesh, India (26.45° N, 80.33° E)</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <a
                    href="mailto:info@cawnleather.com"
                    className="hover:text-primary transition-colors"
                  >
                    info@cawnleather.com
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Mon – Sat · 10:00 AM – 7:00 PM IST</span>
                </div>
              </div>
            </div>

            <div className="border border-border bg-muted/40 p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                <MessageCircle className="w-4 h-4" /> Direct WhatsApp Desk
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Prefer sending reference videos or large folders directly? Message our merchandising team on WhatsApp with your company name.
              </p>
              <a
                href="https://wa.me/919876543210?text=Hello%20Cawn%20Leather%2C%20I%20would%20like%20to%20discuss%20a%20manufacturing%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#1f7a4d] text-white py-3 text-xs font-semibold uppercase tracking-widest hover:bg-[#258c59] transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <DetailedContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}