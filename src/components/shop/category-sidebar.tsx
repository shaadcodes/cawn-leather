"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All Collections" },
  { id: "men", label: "Men’s Accessories" },
  { id: "women", label: "Women’s Collection" },
  { id: "bags", label: "Bags & Travel" },
  { id: "life", label: "Lifestyle & Corporate" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Date: Newest Added" },
  { value: "price_asc", label: "Sample Price: Low to High" },
  { value: "price_desc", label: "Sample Price: High to Low" },
];

export function CategorySidebar({ totalCount }: { totalCount: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const activeCollection = searchParams.get("collection") || "all";
  const activeSort = searchParams.get("sort") || "newest";
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");

  function updateParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === "all") params.delete(key);
      else params.set(key, value);
    });

    startTransition(() => {
      const qs = params.toString();
      router.push(qs ? `/products?${qs}` : "/products", { scroll: false });
    });
  }

  function applyPriceFilter(e: React.FormEvent) {
    e.preventDefault();
    updateParams({
      minPrice: minPrice.trim() || null,
      maxPrice: maxPrice.trim() || null,
    });
  }

  function resetAll() {
    setMinPrice("");
    setMaxPrice("");
    startTransition(() => {
      router.push("/products", { scroll: false });
    });
  }

  const hasFilters =
    activeCollection !== "all" ||
    activeSort !== "newest" ||
    !!searchParams.get("minPrice") ||
    !!searchParams.get("maxPrice");

  return (
    <aside className="space-y-8 border border-border bg-card p-6 lg:sticky lg:top-28">
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filter Catalog
        </div>
        {hasFilters && (
          <button
            type="button"
            onClick={resetAll}
            className="text-[0.7rem] uppercase tracking-wider text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        )}
      </div>

      {/* Category Panel */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
          Product Category
        </h3>
        <ul className="space-y-1">
          {CATEGORIES.map((cat) => {
            const isActive = activeCollection === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() => updateParams({ collection: cat.id })}
                  className={`w-full text-left px-3 py-2 text-sm transition-colors flex items-center justify-between ${
                    isActive
                      ? "bg-foreground text-background font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span>{cat.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Sort By Date / Price */}
      <div className="space-y-2.5 pt-4 border-t border-border">
        <label
          htmlFor="catalog-sort"
          className="block text-xs font-semibold uppercase tracking-widest text-foreground"
        >
          Sort By
        </label>
        <select
          id="catalog-sort"
          value={activeSort}
          disabled={isPending}
          onChange={(e) => updateParams({ sort: e.target.value })}
          className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Filter by Sample Price (INR) */}
      <form
        onSubmit={applyPriceFilter}
        className="space-y-3 pt-4 border-t border-border"
      >
        <span className="block text-xs font-semibold uppercase tracking-widest text-foreground">
          Sample Price Range (₹)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            placeholder="Min ₹"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full bg-background border border-border px-2.5 py-2 text-xs focus:outline-none focus:border-primary"
          />
          <input
            type="number"
            min={0}
            placeholder="Max ₹"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full bg-background border border-border px-2.5 py-2 text-xs focus:outline-none focus:border-primary"
          />
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="w-full border border-border py-2 text-xs font-semibold uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
        >
          {isPending ? "Updating..." : "Apply Price Filter"}
        </button>
      </form>

      <div className="pt-4 border-t border-border text-[0.72rem] text-muted-foreground flex justify-between">
        <span>Showing matching SKUs</span>
        <strong className="text-foreground">{totalCount}</strong>
      </div>
    </aside>
  );
}
