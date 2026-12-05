"use client";

import { useEffect, useState, useTransition } from "react";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Loader2,
  CheckCircle2,
  Package,
} from "lucide-react";
import { useCartStore } from "@/store/use-cart-store";
import { submitCartOrderOrRfq } from "@/actions/cart-rfq";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function CartDrawer() {
  const {
    mode,
    items,
    isOpen,
    setMode,
    setOpen,
    updateQty,
    removeItem,
    clearCart,
  } = useCartStore();

  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  const totalSkus = mounted ? items.length : 0;
  const totalUnits = items.reduce((sum, i) => sum + i.qty, 0);
  const sampleSubtotal = items.reduce(
    (sum, i) => sum + i.samplePriceInr * i.qty,
    0,
  );

  function handleCheckoutSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    const fd = new FormData(e.currentTarget);

    startTransition(async () => {
      const res = await submitCartOrderOrRfq({
        mode,
        fullName: String(fd.get("fullName") || ""),
        companyName: String(fd.get("companyName") || ""),
        email: String(fd.get("email") || ""),
        phoneWhatsapp: String(fd.get("phoneWhatsapp") || ""),
        country: String(fd.get("country") || ""),
        requirements: String(fd.get("requirements") || ""),
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          qty: i.qty,
          leather: i.leather,
          branding: i.branding,
          samplePriceInr: i.samplePriceInr,
        })),
      });

      if (res.success) {
        setOrderRef(res.orderId?.slice(0, 8).toUpperCase() ?? null);
        clearCart();
        setStep("done");
      } else {
        setErrorMsg(res.error ?? "Submission failed.");
      }
    });
  }

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        setOpen(open);
        if (!open && step === "done") setStep("cart");
      }}
    >
      <SheetTrigger
        className="relative p-2 rounded-full hover:bg-muted text-foreground transition-colors"
        aria-label="Open B2B Sample & RFQ Cart"
      >
        <ShoppingBag className="w-5 h-5" />
        {totalSkus > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 rounded-full bg-primary text-primary-foreground text-[0.65rem] font-bold flex items-center justify-center">
            {totalSkus}
          </span>
        )}
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-md bg-card border-l border-border flex flex-col p-0">
        <SheetHeader className="p-6 border-b border-border text-left">
          <SheetTitle className="font-serif text-2xl font-medium">
            {mode === "sample"
              ? "Prototype Sample Cart"
              : "Bulk Quotation (RFQ)"}
          </SheetTitle>
          <SheetDescription className="text-xs">
            Switch between ordering physical quality samples or requesting
            tiered bulk pricing.
          </SheetDescription>

          {/* Dual-Mode Toggle */}
          {step !== "done" && (
            <div className="grid grid-cols-2 gap-1.5 pt-3">
              <button
                type="button"
                onClick={() => setMode("bulk")}
                className={`py-2 text-[0.7rem] font-semibold uppercase tracking-widest border transition-colors ${
                  mode === "bulk"
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                Bulk RFQ
              </button>
              <button
                type="button"
                onClick={() => setMode("sample")}
                className={`py-2 text-[0.7rem] font-semibold uppercase tracking-widest border transition-colors ${
                  mode === "sample"
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                Order Samples
              </button>
            </div>
          )}
        </SheetHeader>

        {/* STEP 1: CART ITEMS */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <Package className="w-10 h-10 text-muted-foreground/50" />
                  <p className="font-serif text-xl">Your selection is empty</p>
                  <p className="text-xs text-muted-foreground max-w-60">
                    Explore our leather collections and add styles to build a
                    sample kit or bulk manufacturing quote.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.productId}-${item.leather}-${item.branding}`}
                    className="border border-border bg-background p-4 flex gap-3.5"
                  >
                    <div
                      style={{ backgroundColor: item.hideHex }}
                      className="leather-texture w-14 h-16 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-base leading-tight truncate">
                          {item.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(
                              item.productId,
                              item.leather,
                              item.branding,
                            )
                          }
                          className="text-muted-foreground hover:text-red-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[0.7rem] text-muted-foreground">
                        {item.leather} · {item.branding}
                      </p>

                      <div className="pt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-border">
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(
                                item.productId,
                                item.leather,
                                item.branding,
                                -1,
                              )
                            }
                            className="px-2 py-1 hover:bg-muted"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-medium">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQty(
                                item.productId,
                                item.leather,
                                item.branding,
                                1,
                              )
                            }
                            className="px-2 py-1 hover:bg-muted"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-medium">
                          {mode === "sample"
                            ? `₹${(item.samplePriceInr * item.qty).toLocaleString("en-IN")}`
                            : `${item.qty} units`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-border bg-background space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {mode === "sample"
                      ? "Estimated Sample Total"
                      : "Total Requested Volume"}
                  </span>
                  <strong className="font-serif text-lg">
                    {mode === "sample"
                      ? `₹${sampleSubtotal.toLocaleString("en-IN")}`
                      : `${totalUnits} units (${items.length} SKUs)`}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("checkout")}
                  className="w-full bg-foreground text-background py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {mode === "sample"
                    ? "Proceed to Sample Dispatch Details"
                    : "Continue to B2B Quote Details"}
                </button>
              </div>
            )}
          </>
        )}

        {/* STEP 2: BUYER DETAILS */}
        {step === "checkout" && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col overflow-y-auto p-6 space-y-4"
          >
            <button
              type="button"
              onClick={() => setStep("cart")}
              className="text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground self-start"
            >
              ← Back to Items ({items.length})
            </button>

            <div className="space-y-3">
              <input
                name="fullName"
                required
                placeholder="Full Name *"
                className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
              <input
                name="companyName"
                required
                placeholder="Company / Brand Name *"
                className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Business Email *"
                className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
              <input
                name="phoneWhatsapp"
                type="tel"
                required
                placeholder="WhatsApp / Contact Number (+code) *"
                className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
              <input
                name="country"
                required
                placeholder="Destination Country *"
                className="w-full bg-background border border-border px-3 py-2.5 text-sm focus:outline-none focus:border-primary"
              />
              <textarea
                name="requirements"
                rows={3}
                placeholder="Pantone shades, custom lining, hardware finish, or target delivery date..."
                className="w-full bg-background border border-border p-3 text-sm focus:outline-none focus:border-primary"
              />
            </div>

            {errorMsg && <p className="text-xs text-red-500">{errorMsg}</p>}

            <div className="mt-auto pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-foreground text-background py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-primary hover:text-primary-foreground transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                {mode === "sample"
                  ? "Confirm Sample Request"
                  : "Submit Bulk RFQ"}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: CONFIRMATION */}
        {step === "done" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-primary" />
            <h3 className="font-serif text-3xl">Request Logged</h3>
            {orderRef && (
              <span className="text-xs uppercase tracking-[0.2em] border border-border px-3 py-1 text-primary">
                Reference #{orderRef}
              </span>
            )}
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              Our Kanpur production desk has received your specification sheet
              and will reach out via business email or WhatsApp within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => {
                setStep("cart");
                setOpen(false);
              }}
              className="mt-4 border border-border px-6 py-2.5 text-xs uppercase tracking-widest hover:border-primary hover:text-primary transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
