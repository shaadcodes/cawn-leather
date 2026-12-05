"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function SeamStitch() {
  const containerRef = useRef<SVGSVGElement>(null);
  const clipRectRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        clipRectRef.current,
        { attr: { width: "0%" } },
        {
          attr: { width: "100%" },
          duration: 2.2,
          delay: 0.25,
          ease: "power3.inOut",
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={containerRef}
      className="block w-full max-w-[720px] h-4 my-8"
      viewBox="0 0 720 14"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="hero-sew-clip">
          <rect ref={clipRectRef} x="0" y="0" height="14" width="0%" />
        </clipPath>
      </defs>
      <g clipPath="url(#hero-sew-clip)">
        <line
          x1="4"
          y1="7"
          x2="716"
          y2="7"
          className="stroke-primary"
          strokeWidth="2"
          strokeDasharray="14 9"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
