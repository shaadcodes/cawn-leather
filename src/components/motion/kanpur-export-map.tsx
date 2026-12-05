"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function KanpurExportMap() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".export-arc",
        { strokeDashoffset: 400 },
        {
          strokeDashoffset: 0,
          duration: 2.2,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: svgRef.current,
            start: "top 80%",
          },
        },
      );
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <figure className="m-0 border border-border bg-card p-6 lg:p-8">
      <svg
        ref={svgRef}
        className="w-full h-auto text-foreground"
        viewBox="0 0 600 340"
        role="img"
        aria-label="World grid with Kanpur, India marked as the manufacturing origin"
      >
        <defs>
          <radialGradient id="kanpur-glow">
            <stop offset="0" stopColor="#D4AF37" stopOpacity=".55" />
            <stop offset="1" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g fill="none" stroke="currentColor" strokeOpacity=".14">
          <ellipse cx="300" cy="170" rx="290" ry="160" />
          <ellipse cx="300" cy="170" rx="217" ry="160" />
          <ellipse cx="300" cy="170" rx="145" ry="160" />
          <ellipse cx="300" cy="170" rx="72" ry="160" />
          <line x1="300" y1="10" x2="300" y2="330" />
          <path d="M18 120h564 M10 170h580 M18 220h564 M52 80h496 M52 260h496 M110 45h380 M110 295h380" />
        </g>

        {/* Kanpur ~26.45°N 80.33°E Origin Node */}
        <g transform="translate(434 124)">
          <circle r="60" fill="url(#kanpur-glow)" />
          <circle
            r="28"
            fill="none"
            className="stroke-primary"
            strokeOpacity=".6"
            strokeDasharray="3 4"
          />
          <circle r="7" className="fill-primary" />
          <circle r="3" className="fill-background" />
        </g>

        {/* Animated Export Arcs */}
        <g
          fill="none"
          className="stroke-primary"
          strokeWidth="1.6"
          strokeDasharray="6 6"
          strokeOpacity=".85"
        >
          <path className="export-arc" d="M434 124 Q 360 40 250 92" />
          <path className="export-arc" d="M434 124 Q 300 120 130 118" />
          <path className="export-arc" d="M434 124 Q 500 60 540 96" />
          <path className="export-arc" d="M434 124 Q 480 210 510 252" />
          <path className="export-arc" d="M434 124 Q 360 220 300 210" />
        </g>

        <text x="448" y="104" className="font-serif text-[20px] fill-current">
          Kanpur, India
        </text>
      </svg>
      <figcaption className="text-xs text-muted-foreground tracking-wider uppercase mt-4 pt-4 border-t border-border flex justify-between flex-wrap gap-2">
        <span>Manufacturing Origin: Kanpur, Uttar Pradesh, India</span>
        <span className="text-primary font-medium">26.45° N, 80.33° E</span>
      </figcaption>
    </figure>
  );
}
