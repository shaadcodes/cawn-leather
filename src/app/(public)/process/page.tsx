import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PageIntro } from "@/components/public/page-intro";
import { ProcessTimeline } from "@/components/motion/process-timeline";

export const metadata = {
  title: "Order & Fulfillment Process | Cawn Leather",
  description:
    "Visualize our 6-stage leather manufacturing workflow from initial enquiry and prototype sampling to quality check and worldwide dispatch.",
};

export default function ProcessPage() {
  return (
    <div>
      <PageIntro
        eyebrow="6-Stage Production Transparency"
        title="From Your Idea to the Finished Product."
        description="Every wholesale and private-label order follows a six-stage manufacturing pipeline tracked live in your B2B Partner Portal."
      />

      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8">
            <ProcessTimeline />
          </div>

          {/* Sticky Live Portal Callout */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="border border-border bg-card p-6 lg:p-8 space-y-4">
              <ShieldCheck className="w-7 h-7 text-primary" />
              <h3 className="font-serif text-2xl">
                Already Have an Active Order?
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Sign in to your Cawn Leather Buyer Portal to inspect which of
                the 6 fulfillment stages your current sample or bulk production
                batch has reached.
              </p>
              <Link
                href="/portal"
                className="w-full inline-flex items-center justify-center gap-2 bg-foreground text-background py-3 text-xs font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Open Live Order Tracker <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="border border-border bg-muted/40 p-6 space-y-3">
              <span className="text-[0.68rem] uppercase tracking-[0.2em] text-primary font-semibold">
                Start Stage 01 Today
              </span>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Have reference photos or a tech pack ready? Send them over to
                receive an indicative unit quote within 24 hours.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider hover:text-primary transition-colors"
              >
                Submit Manufacturing Brief{" "}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
