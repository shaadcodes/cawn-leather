"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    num: "01",
    title: "Share Your Requirements",
    duration: "Day 1–2",
    desc: "Submit your target product categories, reference photos, tech packs, or CAD specifications via our RFQ cart or detailed contact portal.",
    deliverable: "Initial feasibility review & indicative unit pricing",
  },
  {
    num: "02",
    title: "Product & Material Discussion",
    duration: "Day 3–5",
    desc: "Align on leather grade (full-grain, top-grain, nubuck), thickness, colour swatches, lining fabrics, zipper hardware, and custom logo embossing method.",
    deliverable: "Confirmed specification sheet & brass die artwork proof",
  },
  {
    num: "03",
    title: "Sampling & Approval",
    duration: "7–14 Days",
    desc: "Our Kanpur master pattern-makers craft physical prototype samples shipped directly to your desk for tactile inspection and revision sign-off.",
    deliverable: "Approved Golden Sample locked as production benchmark",
  },
  {
    num: "04",
    title: "Bulk Manufacturing",
    duration: "3–5 Weeks",
    desc: "Hides are graded, die-cut, skived, assembled, stitched, and edge-finished in dedicated production runs strictly matching your Golden Sample.",
    deliverable: "Mid-line production photo & video milestones in your Portal",
  },
  {
    num: "05",
    title: "Multi-Point Quality Check",
    duration: "2–3 Days",
    desc: "Every finished piece is audited for stitch symmetry, logo emboss depth, zipper smoothness, colour consistency, and dimension tolerances.",
    deliverable: "Pre-shipment QC inspection summary & packing list",
  },
  {
    num: "06",
    title: "Export Packaging & Dispatch",
    duration: "Agreed Incoterms",
    desc: "Goods are individually wrapped in branded dust bags or rigid boxes, moisture-protected, and dispatched via air express or sea freight worldwide.",
    deliverable: "Commercial invoice, AWB / tracking & dispatch confirmation",
  },
];

export function ProcessTimeline() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: true,
          },
        },
      );

      gsap.from(".stage-card", {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top 75%",
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="relative pl-10 sm:pl-16 space-y-8">
      {/* Static Background Track */}
      <div
        className="absolute left-4.75 sm:left-6.75 top-3 bottom-3 w-0.5 border-l-2 border-dashed border-border"
        aria-hidden="true"
      />
      {/* Scroll-Driven Golden Stitch Track */}
      <div
        ref={lineRef}
        className="absolute left-4.75 sm:left-6.75 top-3 bottom-3 w-0.5 bg-primary origin-top"
        aria-hidden="true"
      />

      {STAGES.map((stage) => (
        <article
          key={stage.num}
          className="stage-card relative border border-border bg-card p-6 lg:p-8 hover:border-primary transition-colors"
        >
          {/* Number Node */}
          <span className="absolute -left-10 sm:-left-14 top-6 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-foreground text-primary font-serif text-lg sm:text-xl grid place-items-center border-2 border-background">
            {stage.num}
          </span>

          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="font-serif text-2xl lg:text-3xl">{stage.title}</h2>
            <span className="text-[0.68rem] uppercase tracking-[0.2em] border border-primary/40 text-primary px-3 py-1 font-semibold">
              Est. {stage.duration}
            </span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            {stage.desc}
          </p>

          <div className="text-xs border-t border-border pt-3.5 text-foreground">
            <strong className="uppercase tracking-wider text-primary mr-2">
              Deliverable:
            </strong>
            {stage.deliverable}
          </div>
        </article>
      ))}
    </div>
  );
}
