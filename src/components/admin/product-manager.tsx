"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2, Eye, EyeOff, Loader2 } from "lucide-react";
import {
  createProductAction,
  deleteProductAction,
  toggleProductActiveAction,
} from "@/actions/admin";

interface AdminProductRow {
  id: string;
  name: string;
  collectionId: string;
  samplePriceInr: number;
  moqUnits: number;
  hideHex: string;
  isActive: boolean;
  lastInquiredAt: Date | null;
}

export function ProductManager({ products }: { products: AdminProductRow[] }) {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    const form = e.currentTarget;
    const fd = new FormData(form);

    startTransition(async () => {
      const res = await createProductAction(fd);
      if (res.success) {
        form.reset();
      } else {
        setErrorMsg(res.error ?? "Failed to create product.");
      }
    });
  }

  return (
    <div className="space-y-8">
      {/* Create Product Form */}
      <form
        onSubmit={handleCreate}
        className="border border-border bg-card p-6 space-y-5"
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <Plus className="w-4 h-4" /> Create New Product Entry
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="name"
            required
            placeholder="Product Name (e.g. Executive Folio)"
            className="bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
          <select
            name="collectionId"
            required
            className="bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          >
            <option value="men">Men’s Accessories</option>
            <option value="women">Women’s Collection</option>
            <option value="bags">Bags & Travel</option>
            <option value="life">Lifestyle & Corporate</option>
          </select>
          <input
            name="leatherOptions"
            defaultValue="Full-grain leather, Top-grain leather, Nubuck / suede"
            placeholder="Comma-separated leather grades"
            className="bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
          <input
            name="samplePriceInr"
            type="number"
            min={100}
            required
            placeholder="Sample Price (₹ INR)"
            className="bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
          <input
            name="moqUnits"
            type="number"
            min={1}
            defaultValue={50}
            required
            placeholder="Bulk MOQ Units"
            className="bg-background border border-border px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
          />
          <div className="flex items-center gap-3 border border-border bg-background px-3 py-1.5">
            <label className="text-xs text-muted-foreground">
              Hide Swatch:
            </label>
            <input
              name="hideHex"
              type="color"
              defaultValue="#5e3b24"
              className="h-7 w-12 cursor-pointer bg-transparent border-0"
            />
          </div>
        </div>

        <textarea
          name="description"
          required
          rows={2}
          placeholder="Manufacturing specs, dimensions, stitching notes..."
          className="w-full bg-background border border-border p-3 text-sm focus:outline-none focus:border-primary"
        />

        {errorMsg && <p className="text-xs text-red-500">{errorMsg}</p>}

        <button
          type="submit"
          disabled={isPending}
          className="bg-foreground text-background px-6 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center gap-2 disabled:opacity-50"
        >
          {isPending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          Publish to Catalog
        </button>
      </form>

      {/* Catalog Table */}
      <div className="border border-border bg-card overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-[0.7rem] uppercase tracking-widest text-muted-foreground">
              <th className="p-4">Product</th>
              <th className="p-4">Collection</th>
              <th className="p-4">Sample ₹</th>
              <th className="p-4">MOQ</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.map((item) => (
              <tr key={item.id} className="hover:bg-muted/40 transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <span
                    style={{ backgroundColor: item.hideHex }}
                    className="w-6 h-6 shrink-0 border border-border"
                  />
                  <span className="font-medium">{item.name}</span>
                </td>
                <td className="p-4 uppercase text-xs text-muted-foreground">
                  {item.collectionId}
                </td>
                <td className="p-4">
                  ₹{item.samplePriceInr.toLocaleString("en-IN")}
                </td>
                <td className="p-4">{item.moqUnits}</td>
                <td className="p-4">
                  <span
                    className={`text-[0.68rem] uppercase tracking-wider px-2 py-1 border ${
                      item.isActive
                        ? "border-primary text-primary"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {item.isActive ? "Live" : "Hidden"}
                  </span>
                </td>
                <td className="p-4 text-right space-x-2 whitespace-nowrap">
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() =>
                      startTransition(async () => {
                        await toggleProductActiveAction(
                          item.id,
                          !item.isActive,
                        );
                      })
                    }
                    className="p-2 border border-border hover:border-primary transition-colors"
                    title={
                      item.isActive ? "Hide from catalog" : "Show in catalog"
                    }
                  >
                    {item.isActive ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() =>
                      startTransition(async () => {
                        await deleteProductAction(item.id);
                      })
                    }
                    className="p-2 border border-border hover:border-red-500 hover:text-red-500 transition-colors"
                    title="Delete product"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
