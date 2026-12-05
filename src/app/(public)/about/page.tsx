import Link from "next/link";
import {
  ArrowRight,
  Globe2,
  Layers,
  MapPin,
  PenTool,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { PageIntro } from "@/components/public/page-intro";
import { KanpurExportMap } from "@/components/motion/kanpur-export-map";

export const metadata = {
  title: "About Cawn Leather | Kanpur Manufacturing Heritage",
  description:
    "Rooted in Kanpur, India—Cawn Leather manufactures private-label and custom leather goods for brands and wholesale buyers worldwide.",
};

const WHY_PILLARS = [
  {
    icon: MapPin,
    title: "Kanpur Manufacturing Advantage",
    desc: "Situated in one of India’s premier leather tanning and artisanal manufacturing hubs.",
  },
  {
    icon: PenTool,
    title: "Custom-Made Production",
    desc: "Every silhouette is engineered from your patterns, reference pieces, or technical specs.",
  },
  {
    icon: Tag,
    title: "Private Label Solutions",
    desc: "End-to-end production under your own brand identity, embossing dies, and packaging.",
  },
  {
    icon: Layers,
    title: "Product Diversity",
    desc: "Wallets, belts, handbags, laptop bags, travel duffles, and corporate gift collections.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Focused Craftsmanship",
    desc: "Controlled hide grading, reinforced skiving, edge painting, and consistent stitch tension.",
  },
  {
    icon: Globe2,
    title: "Pan-India & Global Enquiries",
    desc: "Structured B2B sampling and export dispatch for domestic and international partners.",
  },
];

const PARTNER_SEGMENTS = [
  "Leather Brands",
  "Fashion Labels",
  "Importers & Exporters",
  "Wholesalers",
  "Distributors",
  "Retail Businesses",
  "Corporate Gift Suppliers",
  "Startups & Entrepreneurs",
];

export default function AboutPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Kanpur, Uttar Pradesh · India"
        title="Rooted in Kanpur. Crafted for the World."
        description="Cawn Leather brings together generational leather craftsmanship, structured manufacturing capacity, and flexible private-label development for brands and B2B buyers."
      />

      {/* Workshop Story & Visual Grid */}
      <section className="py-20 lg:py-28 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-12 gap-3">
            <div
              style={{ backgroundColor: "#5C3A24" }}
              className="leather-texture stitched col-span-7 row-span-2 min-h-90 p-6 flex flex-col justify-between text-white"
            >
              <span className="text-[0.65rem] uppercase tracking-[0.2em] bg-black/45 px-2.5 py-1 self-start">
                Artisan Workshop
              </span>
              <span className="font-serif text-4xl uppercase tracking-[0.24em] text-white/30">
                Craft
              </span>
            </div>
            <div
              style={{ backgroundColor: "#7E5233" }}
              className="leather-texture col-span-5 min-h-43.5 p-5 flex items-end text-white"
            >
              <span className="text-[0.65rem] uppercase tracking-[0.18em] bg-black/45 px-2.5 py-1">
                Cutting the Hide
              </span>
            </div>
            <div
              style={{ backgroundColor: "#2C1E17" }}
              className="leather-texture col-span-5 min-h-43.5 p-5 flex items-end text-white"
            >
              <span className="text-[0.65rem] uppercase tracking-[0.18em] bg-black/45 px-2.5 py-1">
                Edge Finishing
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 text-sm text-muted-foreground leading-relaxed">
            <h2 className="font-serif text-3xl lg:text-4xl text-foreground">
              Turning Brand Concepts into Market-Ready Leather Goods.
            </h2>
            <p>
              Located in Kanpur—a globally recognized leather manufacturing
              hub—we partner with both established fashion labels expanding
              their accessories range and emerging brands launching their first
              signature collection.
            </p>
            <p>
              From raw hide selection and pattern engineering to logo embossing,
              sampling, and repeatable bulk production, our workshop focuses
              exclusively on leather accessories, bags, and corporate
              merchandise. We do not manufacture shoes or footwear.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6 mt-6 border-t border-border">
              <div>
                <strong className="font-serif text-2xl text-foreground block">
                  Made to Order
                </strong>
                <span className="text-xs">
                  Every unit built to your agreed spec sheet
                </span>
              </div>
              <div>
                <strong className="font-serif text-2xl text-foreground block">
                  Your Label
                </strong>
                <span className="text-xs">
                  Confidential private-label manufacturing
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Businesses Choose Us */}
      <section className="py-20 lg:py-28 border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              Manufacturing Pillars
            </span>
            <h2 className="font-serif text-3xl lg:text-5xl mt-2">
              Why Businesses Choose Cawn Leather
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
            {WHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="p-8 border-r border-b border-border bg-card space-y-4"
                >
                  <Icon className="w-6 h-6 text-primary" />
                  <h3 className="font-serif text-2xl">{pillar.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pillar.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Partner With + Export Map */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8 space-y-20">
          <div className="space-y-8">
            <h2 className="font-serif text-3xl lg:text-4xl">
              Built for Brands. Trusted by Businesses.
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {PARTNER_SEGMENTS.map((seg) => (
                <div
                  key={seg}
                  style={{ backgroundColor: "#38251D" }}
                  className="leather-texture stitched min-h-30 p-5 flex items-end text-[#F6F1E9]"
                >
                  <h3 className="font-serif text-xl">{seg}</h3>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-10 border-t border-border">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-serif text-3xl lg:text-4xl">
                Made in Kanpur. Open to the World.
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We welcome bulk manufacturing and private-label enquiries from
                businesses across India, Europe, North America, the Middle East,
                and Asia-Pacific.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-foreground text-background px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Become a Manufacturing Partner{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <KanpurExportMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
