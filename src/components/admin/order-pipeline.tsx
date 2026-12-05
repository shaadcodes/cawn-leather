"use client";

import { useTransition } from "react";
import { updateOrderStageAction, type OrderStage } from "@/actions/admin";

const STAGES: Array<{ value: OrderStage; label: string }> = [
  { value: "01_REQUIREMENTS", label: "01 · Requirements" },
  { value: "02_DISCUSSION", label: "02 · Product Discussion" },
  { value: "03_SAMPLING", label: "03 · Sampling & Approval" },
  { value: "04_MANUFACTURING", label: "04 · Manufacturing" },
  { value: "05_QUALITY_CHECK", label: "05 · Quality Check" },
  { value: "06_DISPATCH", label: "06 · Dispatched" },
];

interface AdminOrderRow {
  id: string;
  interestType: string;
  stage: OrderStage;
  items: Array<{ productId: string; qty: number; leather?: string }>;
  requirements: string | null;
  totalValueInr: number | null;
  buyerName: string | null;
  companyName: string | null;
  country: string | null;
}

export function OrderPipeline({ orders }: { orders: AdminOrderRow[] }) {
  const [isPending, startTransition] = useTransition();

  if (orders.length === 0) {
    return (
      <div className="border border-border bg-card p-12 text-center text-sm text-muted-foreground">
        No orders or RFQs submitted yet. Test submitting one from the Landing
        Page or Cart Drawer.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div
          key={order.id}
          className="border border-border bg-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary border border-primary/40 px-2.5 py-0.5">
                {order.interestType}
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                #{order.id.slice(0, 8).toUpperCase()}
              </span>
              {order.totalValueInr ? (
                <span className="text-xs font-medium">
                  ₹{order.totalValueInr.toLocaleString("en-IN")}
                </span>
              ) : null}
            </div>
            <h3 className="font-serif text-xl">
              {order.companyName || "Direct Buyer"}{" "}
              <span className="text-sm font-sans text-muted-foreground">
                · {order.buyerName} ({order.country})
              </span>
            </h3>
            <p className="text-xs text-muted-foreground">
              {order.items.length} line item(s) · Total Qty:{" "}
              {order.items.reduce((s, i) => s + i.qty, 0)} units
              {order.requirements ? ` · "${order.requirements}"` : ""}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label className="text-[0.7rem] uppercase tracking-widest text-muted-foreground">
              Stage:
            </label>
            <select
              disabled={isPending}
              defaultValue={order.stage}
              onChange={(e) => {
                const nextStage = e.target.value as OrderStage;
                startTransition(async () => {
                  await updateOrderStageAction(order.id, nextStage);
                });
              }}
              className="bg-background border border-border px-3 py-2 text-xs font-medium focus:outline-none focus:border-primary"
            >
              {STAGES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}
