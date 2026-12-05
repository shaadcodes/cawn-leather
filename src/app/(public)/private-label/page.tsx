import Link from "next/link";
import {
  ArrowRight,
  Box,
  Layers,
  Palette,
  PenTool,
  Repeat,
  Ruler,
  Sparkles,
  Stamp,
} from "lucide-react";
import { PageIntro } from "@/components/public/page-intro";
import { EmbossStudio } from "@/components/motion/emboss-studio";

export const metadata = {
  title: "Private Label Leather Manufacturing | Cawn Leather",
  description:
    "Launch or scale your own leather brand with custom product development, logo embossing, brass die-stamping, and bespoke packaging.",
};

const CAPABILITIES = [
  {
    icon: Sparkles,
    title: "Private Label Manufacturing",
    desc: "Complete leather collections produced exclusively under your brand name and NDA.",
  },
  {
    icon: PenTool,
    title: "Custom Product Development",
    desc: "Convert sketches, CAD drawings, or reference samples into production-ready patterns.",
  },
  {
    icon: Stamp,
    title: "Logo Embossing & Foil",
    desc: "Precision custom brass dies for blind debossing, 24K gold foil, or silver foil stamping.",
  },
  {
    icon: Palette,
    title: "Custom Colours & Linings",
    desc: "Choose hide tannage, custom dyed colours, suede/twill linings, and contrast threads.",
  },
  {
    icon: Ruler,
    title: "Custom Dimensions & Layouts",
    desc: "Tailor card slot counts, RFID shielding, laptop compartments, and strap drops.",
  },
  {
    icon: Layers,
    title: "Tech-Pack Manufacturing",
    desc: "Direct production from your bill of materials (BOM) and technical spec sheets.",
  },
  {
    icon: Repeat,
    title: "Bulk & Repeat Production",
    desc: "Archived patterns and dies guarantee identical consistency on every reorder.",
  },
  {
    icon: Box,
    title: "Brand-Specific Packaging",
    desc: "Custom rigid gift boxes, cotton dust bags, hang tags, and care cards on request.",
  },
];

export default function PrivateLabelPage() {
  return (
    <div>
      <PageIntro
        eyebrow="OEM / ODM & White-Label Solutions"
        title="Your Brand. Your Design. Our Manufacturing."
        description="Whether you are launching an independent D2C label or expanding an established retail line, we handle pattern development, custom embossing dies, sampling, and bulk fulfillment."
      />

      {/* 8 Capabilities Grid */}
      <section className="py-20 lg:py-28 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="p-7 border-r border-b border-border bg-card space-y-4 hover:bg-muted/30 transition-colors"
                >
                  <Icon className="w-6 h-6 text-primary" />
                  <h2 className="font-serif text-xl">{cap.title}</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Brand Stamp Simulator */}
      <section className="py-20 lg:py-28 border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Live Branding Preview
            </span>
            <h2 className="font-serif text-3xl lg:text-4xl">
              Preview Your Brass Die on Leather
            </h2>
          </div>

          <EmbossStudio />
        </div>
      </section>

      {/* Private Label CTA Band */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="border border-border bg-card p-8 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-serif text-3xl lg:text-4xl">
                Ready to Develop Your First Sample?
              </h2>
              <p className="text-sm text-muted-foreground">
                Upload your logo vector (`AI`, `PDF`, `PSD`) or reference
                sketches on our contact page, or shortlist base silhouettes from
                our B2B catalog.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="bg-foreground text-background px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center gap-2"
              >
                Upload Tech Pack <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/products"
                className="border border-border px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:border-primary hover:text-primary transition-colors"
              >
                Browse Base Styles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
