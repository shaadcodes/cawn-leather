import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/db";
import { ordersAndEnquiries, users } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth";
import { logoutAction } from "@/actions/auth";
import { Check, Clock, ShieldCheck, ArrowRight, LogOut } from "lucide-react";

const PIPELINE_STAGES = [
  { key: "01_REQUIREMENTS", num: "01", label: "Requirements" },
  { key: "02_DISCUSSION", num: "02", label: "Discussion" },
  { key: "03_SAMPLING", num: "03", label: "Sampling" },
  { key: "04_MANUFACTURING", num: "04", label: "Manufacturing" },
  { key: "05_QUALITY_CHECK", num: "05", label: "Quality Check" },
  { key: "06_DISPATCH", num: "06", label: "Dispatch" },
] as const;

async function BuyerPortalContent() {
  await connection();
  const session = await requireUser();

  const [[profile], orders] = await Promise.all([
    db.select().from(users).where(eq(users.id, session.userId)).limit(1),
    db
      .select()
      .from(ordersAndEnquiries)
      .where(eq(ordersAndEnquiries.userId, session.userId))
      .orderBy(desc(ordersAndEnquiries.createdAt)),
  ]);

  const isVerified =
    profile?.role === "VERIFIED_PARTNER" || profile?.role === "ADMIN";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Bar */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="leading-none">
            <span className="font-serif font-bold text-xl tracking-[0.2em] block">
              CAWN
            </span>
            <span className="text-[0.6rem] uppercase tracking-[0.25em] text-primary">
              Buyer Portal
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {profile?.role === "ADMIN" && (
              <Link
                href="/admin/analytics"
                className="text-xs uppercase tracking-widest text-primary hover:underline"
              >
                Admin Console
              </Link>
            )}
            <Link
              href="/products"
              className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground"
            >
              Browse Catalog
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 border border-border px-3.5 py-2 text-xs uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 lg:px-8 py-12 space-y-10">
        {/* Partner Status Header */}
        <div className="border border-border bg-card p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
              {profile?.companyName}
            </span>
            <h1 className="font-serif text-3xl lg:text-4xl">
              Welcome, {profile?.fullName}
            </h1>
            <p className="text-xs text-muted-foreground">
              {profile?.email} · {profile?.country}
            </p>
          </div>

          <div className="flex items-center gap-3 border border-border bg-background px-4 py-3">
            {isVerified ? (
              <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
            ) : (
              <Clock className="w-5 h-5 text-muted-foreground shrink-0" />
            )}
            <div className="text-xs">
              <div className="font-semibold uppercase tracking-wider">
                {isVerified ? "Verified B2B Partner" : "Account Under Review"}
              </div>
              <div className="text-muted-foreground">
                {isVerified
                  ? "Wholesale pricing & priority sampling active"
                  : "Our Kanpur desk is reviewing your business profile"}
              </div>
            </div>
          </div>
        </div>

        {/* Active Orders & 6-Stage Visualization */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl lg:text-3xl">
              Live Order &amp; Fulfillment Pipeline ({orders.length})
            </h2>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-primary hover:underline"
            >
              Start New RFQ <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="border border-border bg-card p-12 text-center space-y-4">
              <h3 className="font-serif text-2xl">
                No active manufacturing orders
              </h3>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Build a prototype sample kit or bulk RFQ in our catalog to begin
                tracking production milestones here.
              </p>
              <Link
                href="/products"
                className="inline-flex bg-foreground text-background px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => {
                const currentIdx = PIPELINE_STAGES.findIndex(
                  (s) => s.key === order.stage,
                );
                const totalQty = order.items.reduce((s, i) => s + i.qty, 0);

                return (
                  <article
                    key={order.id}
                    className="border border-border bg-card p-6 lg:p-8 space-y-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary border border-primary/40 px-2.5 py-0.5">
                            {order.interestType}
                          </span>
                          <span className="text-xs font-mono text-muted-foreground">
                            REF #{order.id.slice(0, 8).toUpperCase()}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {order.items.length} silhouette(s) · {totalQty} total
                          units
                          {order.totalValueInr
                            ? ` · Sample Total ₹${order.totalValueInr.toLocaleString("en-IN")}`
                            : ""}
                        </p>
                      </div>
                      <span className="text-xs uppercase tracking-widest font-semibold text-foreground">
                        Current Stage: {PIPELINE_STAGES[currentIdx]?.label}
                      </span>
                    </div>

                    {/* Visual 6-Step Progress Bar */}
                    <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                      {PIPELINE_STAGES.map((step, idx) => {
                        const completed = idx < currentIdx;
                        const active = idx === currentIdx;
                        return (
                          <li
                            key={step.key}
                            className={`border p-3.5 transition-colors ${
                              active
                                ? "border-primary bg-primary/10"
                                : completed
                                  ? "border-foreground/30 bg-muted/40"
                                  : "border-border opacity-50"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span
                                className={`font-serif text-lg ${
                                  active || completed
                                    ? "text-primary"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {step.num}
                              </span>
                              {completed && (
                                <Check className="w-3.5 h-3.5 text-primary" />
                              )}
                              {active && (
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                              )}
                            </div>
                            <div className="text-xs font-medium tracking-wide">
                              {step.label}
                            </div>
                          </li>
                        );
                      })}
                    </ol>

                    {order.requirements && (
                      <p className="text-xs text-muted-foreground bg-background border border-border p-3.5">
                        <strong className="text-foreground uppercase tracking-wider mr-2">
                          Specs:
                        </strong>
                        {order.requirements}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default function BuyerPortalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <BuyerPortalContent />
    </Suspense>
  );
}
