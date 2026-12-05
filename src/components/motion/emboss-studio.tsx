"use client";

import { useState } from "react";
import { Sparkles, Stamp } from "lucide-react";

const HIDE_SWATCHES = [
  { name: "Kanpur Espresso", hex: "#2C1D15" },
  { name: "Oxblood Burgundy", hex: "#5A2321" },
  { name: "Saddle Cognac", hex: "#7A4E2F" },
  { name: "Midnight Onyx", hex: "#18181A" },
];

type FinishType = "deboss" | "gold" | "silver";

export function EmbossStudio() {
  const [brandName, setBrandName] = useState("YOUR BRAND");
  const [selectedHide, setSelectedHide] = useState(HIDE_SWATCHES[0]);
  const [finish, setFinish] = useState<FinishType>("gold");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-border bg-card p-6 lg:p-12">
      {/* Left Controls */}
      <div className="lg:col-span-5 space-y-6">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary font-semibold">
          <Sparkles className="w-3.5 h-3.5" /> Interactive Private-Label Preview
        </div>
        <h3 className="font-serif text-3xl lg:text-4xl tracking-tight leading-tight">
          Test Your Brand Mark on Full-Grain Hide.
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Every private-label collection includes custom brass die-stamping.
          Enter your label name below to preview our blind debossing and
          metallic foil finishes.
        </p>

        {/* Brand Input */}
        <div className="space-y-2">
          <label
            htmlFor="brand-preview"
            className="text-xs font-semibold uppercase tracking-wider block"
          >
            Your Brand / Label Name
          </label>
          <input
            id="brand-preview"
            type="text"
            maxLength={18}
            value={brandName}
            onChange={(e) => setBrandName(e.target.value || "YOUR BRAND")}
            placeholder="Type your brand..."
            className="w-full bg-background border border-border px-4 py-3 text-sm tracking-widest uppercase focus:outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Hide Swatch Selector */}
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider block">
            1. Select Leather Hide Dye ({selectedHide.name})
          </span>
          <div className="flex items-center gap-3">
            {HIDE_SWATCHES.map((swatch) => (
              <button
                key={swatch.name}
                type="button"
                onClick={() => setSelectedHide(swatch)}
                style={{ backgroundColor: swatch.hex }}
                className={`w-10 h-10 rounded-full border-2 transition-transform ${
                  selectedHide.name === swatch.name
                    ? "border-primary scale-110 ring-2 ring-primary/30"
                    : "border-transparent opacity-75 hover:opacity-100"
                }`}
                title={swatch.name}
                aria-label={`Select ${swatch.name}`}
              />
            ))}
          </div>
        </div>

        {/* Stamping Method Selector */}
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider block">
            2. Select Brass Die Finish
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "deboss", label: "Blind Deboss" },
                { id: "gold", label: "Gold Foil" },
                { id: "silver", label: "Silver Foil" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFinish(opt.id)}
                className={`py-2.5 px-3 text-xs font-medium uppercase tracking-wider border transition-colors ${
                  finish === opt.id
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border text-muted-foreground hover:border-foreground/40"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Live Leather Swatch */}
      <div className="lg:col-span-7">
        <div
          style={{ backgroundColor: selectedHide.hex }}
          className="leather-texture stitched relative min-h-[340px] lg:min-h-[420px] flex flex-col items-center justify-center p-8 transition-colors duration-500 select-none overflow-hidden"
        >
          <span className="absolute top-6 left-6 bg-black/45 backdrop-blur-sm text-white/90 text-[0.68rem] uppercase tracking-[0.2em] px-3 py-1.5 flex items-center gap-1.5">
            <Stamp className="w-3.5 h-3.5 text-[#D4AF37]" />
            {finish === "deboss"
              ? "Heat Blind Embossing"
              : finish === "gold"
                ? "24K Gold Foil Stamp"
                : "Chrome Silver Foil"}
          </span>

          <div className="text-center px-4">
            <p
              className={`font-serif text-3xl sm:text-5xl lg:text-6xl tracking-[0.28em] uppercase transition-all duration-300 break-all ${
                finish === "deboss"
                  ? "text-black/45 [text-shadow:0_1px_0_rgba(255,255,255,0.16),0_-1px_1px_rgba(0,0,0,0.65)]"
                  : finish === "gold"
                    ? "bg-gradient-to-b from-[#F5E1A4] via-[#D4AF37] to-[#9A7B2C] bg-clip-text text-transparent drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]"
                    : "bg-gradient-to-b from-[#FFFFFF] via-[#D4D4D8] to-[#71717A] bg-clip-text text-transparent drop-shadow-[0_2px_2px_rgba(0,0,0,0.6)]"
              }`}
            >
              {brandName}
            </p>
            <span
              className={`block mt-3 text-[0.65rem] tracking-[0.4em] uppercase transition-all duration-300 ${
                finish === "deboss"
                  ? "text-black/40"
                  : finish === "gold"
                    ? "text-[#D4AF37]/80"
                    : "text-zinc-300/80"
              }`}
            >
              GENUINE FULL-GRAIN LEATHER
            </span>
          </div>

          <span className="absolute bottom-6 right-6 text-[0.68rem] uppercase tracking-[0.2em] text-white/60">
            Kanpur Craftsmanship · Custom Die
          </span>
        </div>
      </div>
    </div>
  );
}
