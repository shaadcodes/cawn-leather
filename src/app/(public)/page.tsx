import Link from "next/link";
import {
  ArrowRight,
  Check,
  Globe2,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getFilteredProducts } from "@/lib/queries/products";
import { SeamStitch } from "@/components/motion/seam-stitch";
import { EmbossStudio } from "@/components/motion/emboss-studio";
import { KanpurExportMap } from "@/components/motion/kanpur-export-map";
import { DirectContactForm } from "@/components/public/direct-contact-form";

const COLLECTION_META = [
  {
    id: "men",
    title: "Men’s Leather Accessories",
    subtitle: "Wallets, Card Holders, Belts & Passport Covers",
    hide: "#4A2E1B",
  },
  {
    id: "women",
    title: "Women’s Leather Collection",
    subtitle: "Handbags, Totes, Crossbody & Clutches",
    hide: "#5C2624",
  },
  {
    id: "bags",
    title: "Bags & Travel Collection",
    subtitle: "Laptop Bags, Briefcases, Duffles & Weekenders",
    hide: "#241E1C",
  },
  {
    id: "life",
    title: "Lifestyle & Corporate Gifts",
    subtitle: "Executive Organizers, Journals & Branded Sets",
    hide: "#6E4726",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Share Requirements",
    desc: "Send your tech pack, reference silhouettes, or material specs.",
  },
  {
    num: "02",
    title: "Product Discussion",
    desc: "Finalize hide grades, pantone dyes, linings, and hardware.",
  },
  {
    num: "03",
    title: "Sampling & Approval",
    desc: "Inspect physical prototype samples before bulk commitment.",
  },
  {
    num: "04",
    title: "Manufacturing",
    desc: "Precision cutting, skiving, and saddle-stitching in Kanpur.",
  },
  {
    num: "05",
    title: "Quality Check",
    desc: "Strict multi-point inspection against approved sample tolerances.",
  },
  {
    num: "06",
    title: "Global Dispatch",
    desc: "Export-grade packaging and door-to-door international logistics.",
  },
];

export default async function HomePage() {
  const allProducts = await getFilteredProducts({});

  return (
    <div className="space-y-0">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[88svh] flex items-end border-b border-border overflow-hidden py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="inline-flex items-center gap-2 border border-border bg-card/80 px-3.5 py-1.5 text-[0.7rem] uppercase tracking-[0.25em] text-primary mb-6">
            <span>Kanpur, India</span>
            <span>·</span>
            <span>B2B Private Label & Custom Manufacturing</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-[6.2rem] leading-[0.94] tracking-tight font-medium">
            <span className="block">CRAFTING LEATHER.</span>
            <span className="block text-primary lg:pl-24 mt-2 italic">
              CREATING YOUR BRAND.
            </span>
          </h1>

          <SeamStitch />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mt-8">
            <p className="lg:col-span-6 text-base lg:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              From timeless full-grain essentials to bespoke private-label
              collections, we manufacture export-grade leather goods in Kanpur
              that bring your brand’s vision to market.
            </p>
            <div className="lg:col-span-6 flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/products"
                className="bg-foreground text-background px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center gap-2"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/private-label"
                className="border border-border bg-card px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] hover:border-primary hover:text-primary transition-colors"
              >
                Private Label Service
              </Link>
              <a
                href="#enquire"
                className="border border-primary/50 text-primary px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Start Custom Order
              </a>
            </div>
          </div>

          {/* Key Metrics Strip */}
          <div className="mt-16 pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <div>
              <strong className="block font-serif text-2xl text-foreground normal-case tracking-normal mb-1">
                {allProducts.length}+ Silhouettes
              </strong>
              Ready for Private Label
            </div>
            <div>
              <strong className="block font-serif text-2xl text-foreground normal-case tracking-normal mb-1">
                100% Full-Grain
              </strong>
              Top-Grade Hide Selection
            </div>
            <div>
              <strong className="block font-serif text-2xl text-foreground normal-case tracking-normal mb-1">
                Low MOQ
              </strong>
              30–50 Units Per Style
            </div>
            <div>
              <strong className="block font-serif text-2xl text-foreground normal-case tracking-normal mb-1">
                Worldwide B2B
              </strong>
              Export-Ready Fulfillment
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICE SUMMARY & COLLECTIONS ================= */}
      <section className="py-24 lg:py-32 border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block mb-3">
                01 / Product Architecture
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl tracking-tight">
                Our Manufacturing Collections
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground hover:text-primary transition-colors"
            >
              Open Full B2B Catalog & Filters <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COLLECTION_META.map((coll) => {
              const items = allProducts.filter(
                (p) => p.collectionId === coll.id,
              );
              return (
                <article
                  key={coll.id}
                  className="group border border-border bg-card flex flex-col justify-between overflow-hidden hover:border-primary transition-colors"
                >
                  <div
                    style={{ backgroundColor: coll.hide }}
                    className="leather-texture stitched h-52 p-6 flex flex-col justify-between text-white relative"
                  >
                    <span className="text-[0.68rem] uppercase tracking-[0.2em] bg-black/40 backdrop-blur-sm self-start px-3 py-1">
                      {items.length} Customizable SKUs
                    </span>
                    <span className="font-serif text-3xl tracking-wider uppercase opacity-90">
                      {coll.title}
                    </span>
                  </div>

                  <div className="p-6 lg:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">
                        {coll.subtitle}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {items.slice(0, 6).map((prod) => (
                          <Link
                            key={prod.id}
                            href={`/products?collection=${coll.id}`}
                            className="text-xs border border-border px-2.5 py-1 text-muted-foreground hover:border-primary hover:text-foreground transition-colors"
                          >
                            {prod.name}
                          </Link>
                        ))}
                        {items.length > 6 && (
                          <span className="text-xs px-2 py-1 text-muted-foreground">
                            +{items.length - 6} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        MOQ: {coll.id === "bags" ? "30" : "50"} units / style
                      </span>
                      <Link
                        href={`/products?collection=${coll.id}`}
                        className="text-xs font-semibold uppercase tracking-widest inline-flex items-center gap-1.5 group-hover:text-primary transition-colors"
                      >
                        Explore Category <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE PRIVATE LABEL STUDIO ================= */}
      <section className="py-24 lg:py-32 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block mb-3">
                02 / Interactive Customization
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl tracking-tight">
                Your Brand. Your Design. Our Craft.
              </h2>
            </div>
            <div className="flex gap-4">
              <Link
                href="/leather-quality"
                className="text-xs font-semibold uppercase tracking-widest border border-border px-5 py-3 hover:border-primary transition-colors"
              >
                Inspect Leather Quality
              </Link>
              <Link
                href="/private-label"
                className="text-xs font-semibold uppercase tracking-widest bg-foreground text-background px-5 py-3 hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Private Label Specs
              </Link>
            </div>
          </div>

          <EmbossStudio />
        </div>
      </section>

      {/* ================= 6-STEP ORDER & FULFILLMENT PROCESS ================= */}
      <section className="py-24 lg:py-32 border-b border-border bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block mb-3">
                03 / Production Workflow
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl tracking-tight">
                From Tech Pack to Global Dispatch
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] hover:text-primary transition-colors"
            >
              View Live Order Fulfillment Visualization{" "}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.num}
                className="border border-border bg-card p-6 flex flex-col justify-between relative group hover:border-primary transition-colors"
              >
                <span className="font-serif text-3xl text-primary mb-6 block">
                  {step.num}
                </span>
                <div>
                  <h3 className="font-serif text-xl mb-2">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= GLOBAL KANPUR EXPORT ORIGIN ================= */}
      <section className="py-24 lg:py-32 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block">
              04 / Global Supply Hub
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl tracking-tight leading-tight">
              Rooted in Kanpur. Crafted for Global Buyers.
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Situated in Kanpur—India’s premier leather tanning and
              manufacturing capital—Cawn Leather partners with fashion houses,
              corporate gift distributors, and D2C labels across Europe, North
              America, the Middle East, and Asia-Pacific.
            </p>
            <ul className="space-y-2.5 text-xs font-medium text-foreground pt-2">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary" /> Direct
                tannery-to-workshop material traceability
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary" /> Custom hardware, YKK
                zippers, and branded dust bags
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-primary" /> Dedicated B2B sample
                development before bulk production
              </li>
            </ul>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest hover:text-primary transition-colors"
              >
                Read Our Kanpur Workshop Story{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <KanpurExportMap />
          </div>
        </div>
      </section>

      {/* ================= DIRECT B2B ENQUIRY SECTION ================= */}
      <section id="enquire" className="py-24 lg:py-32 bg-muted/40">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block">
              05 / Direct B2B Enquiry
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl tracking-tight leading-tight">
              Let’s Manufacture Your Next Collection.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tell us which silhouettes, leather grades, and order quantities
              you are planning. Our production leads will respond with a
              tailored quotation and sampling timeline.
            </p>
            <div className="border border-border bg-card p-6 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                Need to upload 10MB CAD / Tech Packs?
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Use our dedicated B2B RFQ portal to attach multi-item quote
                carts, AI/PSD files, or spec sheets.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:text-primary transition-colors pt-1"
              >
                Open Full Tech-Pack Contact Page{" "}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DirectContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
