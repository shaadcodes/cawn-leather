"use client";

import { useState } from "react";
import { Plus, Sparkles, ArrowUpRight } from "lucide-react";
import { useCartStore } from "@/store/use-cart-store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  collectionId: string;
  description: string;
  samplePriceInr: number;
  moqUnits: number;
  leatherOptions: string[];
  hideHex: string;
}

const COLLECTION_LABELS: Record<string, string> = {
  men: "Men’s Accessories",
  women: "Women’s Collection",
  bags: "Bags & Travel",
  life: "Lifestyle & Corporate",
};

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { addItem, mode } = useCartStore();
  const [open, setOpen] = useState(false);
  const [selectedLeather, setSelectedLeather] = useState(
    product.leatherOptions[0] || "Full-grain leather",
  );
  const [selectedBranding, setSelectedBranding] = useState<
    "Blind Deboss" | "Gold Foil" | "No Branding"
  >("Blind Deboss");

  function handleQuickAdd() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      collectionId: product.collectionId,
      hideHex: product.hideHex,
      samplePriceInr: product.samplePriceInr,
      moqUnits: product.moqUnits,
      leather: selectedLeather,
      branding: selectedBranding,
    });
    setOpen(false);
  }

  return (
    <>
      <article className="group border border-border bg-card flex flex-col justify-between overflow-hidden hover:border-primary transition-colors">
        {/* Tactile Leather Visual Header */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          style={{ backgroundColor: product.hideHex }}
          className="leather-texture relative h-52 w-full p-5 text-left flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-center justify-between w-full">
            <span className="bg-black/45 backdrop-blur-sm text-white/90 text-[0.65rem] uppercase tracking-[0.18em] px-2.5 py-1">
              {COLLECTION_LABELS[product.collectionId] ?? product.collectionId}
            </span>
            <span className="w-8 h-8 rounded-full bg-black/40 text-white grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          <span className="font-serif text-2xl tracking-[0.16em] uppercase text-white/25 select-none self-center">
            {product.name.split(" ").slice(-1)[0]}
          </span>

          <div className="flex items-center justify-between w-full text-[0.68rem] text-white/80 uppercase tracking-wider">
            <span>MOQ {product.moqUnits} units</span>
            <span>
              Sample ₹{product.samplePriceInr.toLocaleString("en-IN")}
            </span>
          </div>
        </button>

        {/* Body */}
        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="w-3 h-3" /> Private Label Ready
            </div>
            <h3 className="font-serif text-xl leading-snug group-hover:text-primary transition-colors">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="text-left"
              >
                {product.name}
              </button>
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="pt-4 border-t border-border flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex-1 border border-border py-2.5 text-[0.7rem] font-semibold uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
            >
              Specs
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex-[1.4] bg-foreground text-background py-2.5 px-3 text-[0.7rem] font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              {mode === "sample" ? "Add Sample" : "Add to RFQ"}
            </button>
          </div>
        </div>
      </article>

      {/* Customization Quick-View Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl p-0 overflow-hidden bg-card border-border gap-0">
          <div className="grid grid-cols-1 sm:grid-cols-12">
            <div
              style={{ backgroundColor: product.hideHex }}
              className="leather-texture sm:col-span-5 min-h-50 p-6 flex flex-col justify-between text-white"
            >
              <span className="text-[0.65rem] uppercase tracking-[0.2em] bg-black/45 px-2.5 py-1 self-start">
                {COLLECTION_LABELS[product.collectionId]}
              </span>
              <div className="font-serif text-3xl uppercase tracking-[0.2em] text-white/30 text-center my-6">
                {product.name.split(" ").slice(-1)[0]}
              </div>
              <div className="text-xs space-y-1 text-white/85 border-t border-white/20 pt-3">
                <div>
                  Sample Price: ₹
                  {product.samplePriceInr.toLocaleString("en-IN")}
                </div>
                <div>Bulk MOQ: {product.moqUnits} units / colourway</div>
              </div>
            </div>

            <div className="sm:col-span-7 p-6 space-y-5">
              <DialogHeader className="text-left space-y-1.5">
                <DialogTitle className="font-serif text-2xl font-medium">
                  {product.name}
                </DialogTitle>
                <DialogDescription className="text-xs leading-relaxed">
                  {product.description}
                </DialogDescription>
              </DialogHeader>

              {/* Leather Grade */}
              <div className="space-y-2">
                <label className="block text-[0.7rem] font-semibold uppercase tracking-widest">
                  1. Select Leather Grade
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.leatherOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedLeather(opt)}
                      className={`px-3 py-1.5 text-xs border transition-colors ${
                        selectedLeather === opt
                          ? "border-primary bg-primary/10 text-foreground font-medium"
                          : "border-border text-muted-foreground hover:border-foreground/40"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Branding Finish */}
              <div className="space-y-2">
                <label className="block text-[0.7rem] font-semibold uppercase tracking-widest">
                  2. Logo Branding Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Blind Deboss", "Gold Foil", "No Branding"] as const).map(
                    (b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setSelectedBranding(b)}
                        className={`py-2 px-2 text-[0.7rem] border transition-colors ${
                          selectedBranding === b
                            ? "border-primary bg-primary/10 text-foreground font-medium"
                            : "border-border text-muted-foreground hover:border-foreground/40"
                        }`}
                      >
                        {b}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleQuickAdd}
                className="w-full bg-foreground text-background py-3 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {mode === "sample"
                  ? `Add Prototype Sample (₹${product.samplePriceInr.toLocaleString("en-IN")})`
                  : `Add to Bulk RFQ (${product.moqUnits} Units MOQ)`}
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
