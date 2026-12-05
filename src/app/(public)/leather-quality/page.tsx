import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageIntro } from "@/components/public/page-intro";

export const metadata = {
  title: "Leather Quality & Hide Specifications | Cawn Leather",
  description:
    "Explore our full-grain, top-grain, and nubuck leather selections, stitching standards, and edge finishing tolerances from Kanpur.",
};

const LEATHER_GRADES = [
  {
    grade: "Full-Grain Leather",
    surface: "Unaltered outer hide layer with natural pores and markings",
    patina: "Develops deep, rich patina over years of use",
    bestFor:
      "Flagship wallets, heirloom briefcases, travel duffles, luxury belts",
    durability: "Highest — tightest natural fibre structure",
  },
  {
    grade: "Top-Grain Leather",
    surface:
      "Lightly buffed and finished for uniform colour and stain resistance",
    patina: "Consistent sleek appearance with minimal colour shift",
    bestFor: "Structured women’s handbags, laptop bags, corporate gift sets",
    durability: "High — lightweight and uniform across large batches",
  },
  {
    grade: "Nubuck & Suede",
    surface: "Velvety brushed outer (nubuck) or inner split (suede) finish",
    patina: "Soft matte texture with tactile luxury feel",
    bestFor: "Evening clutches, fashion totes, interior linings, casual belts",
    durability: "Medium-High — ideal with protective spray treatment",
  },
];

const QUALITY_CHECKLIST = [
  "Full-grain & top-grain leather options confirmed per batch",
  "Carefully graded hides inspected prior to pattern cutting",
  "Precision skiving at fold points for slim wallet profiles",
  "Multi-coat edge painting and hand burnishing",
  "Reinforced bar-tack stitching at bag stress anchors",
  "YKK zippers & solid brass/zinc-alloy hardware options",
];

export default function LeatherQualityPage() {
  return (
    <div>
      <PageIntro
        eyebrow="Material Architecture"
        title="The Beauty of Authentic Leather."
        description="Exceptional leather goods begin with hide selection. We confirm leather grade, thickness (in mm), drum-dyed colour, and surface finish with you during sampling."
      />

      {/* Macro Visuals + Quality Pillars */}
      <section className="py-20 lg:py-28 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl lg:text-4xl">
              Full-Grain Integrity, Verified Before Production.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Full-grain leather retains the complete outer layer of the hide
              along with its dense fibre matrix. This grants superior tensile
              strength and a tactile surface that matures gracefully with daily
              carry.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {QUALITY_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs text-foreground border-t border-border pt-3"
                >
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground italic pt-2">
              * Exact leather grade, thickness, and lining swatches are approved
              in writing before bulk manufacturing commences.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            <div
              style={{ backgroundColor: "#7B4C2C" }}
              className="leather-texture col-span-2 min-h-60 p-6 flex items-end text-white"
            >
              <span className="text-[0.68rem] uppercase tracking-[0.2em] bg-black/45 px-3 py-1.5">
                Full-Grain Natural Texture
              </span>
            </div>
            <div
              style={{ backgroundColor: "#3A261C" }}
              className="leather-texture stitched min-h-47.5 p-6 flex items-end text-white"
            >
              <span className="text-[0.68rem] uppercase tracking-[0.2em] bg-black/45 px-3 py-1.5">
                Saddle & Lock Stitching
              </span>
            </div>
            <div
              style={{ backgroundColor: "#A06A3E" }}
              className="leather-texture min-h-47.5 p-6 flex items-end text-white"
            >
              <span className="text-[0.68rem] uppercase tracking-[0.2em] bg-black/45 px-3 py-1.5">
                Burnished Edge Finishing
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Leather Grade Comparison Table */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                Buyer Specification Guide
              </span>
              <h2 className="font-serif text-3xl lg:text-4xl mt-2">
                Comparing Available Hide Grades
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-foreground hover:text-primary transition-colors"
            >
              Order Physical Quality Samples <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="border border-border bg-card overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  <th className="p-5">Leather Grade</th>
                  <th className="p-5">Surface Character</th>
                  <th className="p-5">Aging & Patina</th>
                  <th className="p-5">Recommended Categories</th>
                  <th className="p-5">Durability</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-xs">
                {LEATHER_GRADES.map((row) => (
                  <tr key={row.grade} className="hover:bg-muted/30">
                    <td className="p-5 font-serif text-lg text-foreground whitespace-nowrap">
                      {row.grade}
                    </td>
                    <td className="p-5 text-muted-foreground">{row.surface}</td>
                    <td className="p-5 text-muted-foreground">{row.patina}</td>
                    <td className="p-5 text-foreground font-medium">
                      {row.bestFor}
                    </td>
                    <td className="p-5 text-primary font-medium">
                      {row.durability}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
