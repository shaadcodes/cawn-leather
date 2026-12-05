import { Suspense } from "react";
import { connection } from "next/server";
import { getAdminAnalytics } from "@/lib/queries/admin";
import { AnalyticsCharts } from "@/components/admin/analytics-chart";

async function AnalyticsData({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const days = [7, 30, 90].includes(Number(params.days))
    ? Number(params.days)
    : 30;
  const data = await getAdminAnalytics(days);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="border border-border bg-card p-5">
          <span className="text-[0.68rem] uppercase tracking-widest text-muted-foreground">
            Sample Revenue
          </span>
          <div className="font-serif text-3xl mt-1">
            ₹{data.kpis.totalSampleRevenueInr.toLocaleString("en-IN")}
          </div>
        </div>
        <div className="border border-border bg-card p-5">
          <span className="text-[0.68rem] uppercase tracking-widest text-muted-foreground">
            Total B2B Enquiries
          </span>
          <div className="font-serif text-3xl mt-1">
            {data.kpis.totalOrders}
          </div>
        </div>
        <div className="border border-border bg-card p-5">
          <span className="text-[0.68rem] uppercase tracking-widest text-muted-foreground">
            Fresh vs. Stale SKUs
          </span>
          <div className="font-serif text-3xl mt-1">
            <span className="text-primary">{data.kpis.freshSkuCount}</span> /{" "}
            <span className="text-muted-foreground">
              {data.kpis.staleSkuCount}
            </span>
          </div>
        </div>
        <div className="border border-border bg-card p-5">
          <span className="text-[0.68rem] uppercase tracking-widest text-muted-foreground">
            Verified Partners
          </span>
          <div className="font-serif text-3xl mt-1">
            {data.kpis.verifiedPartners} / {data.kpis.totalUsers}
          </div>
        </div>
      </div>

      <AnalyticsCharts
        rangeDays={days}
        dateSeries={data.dateSeries}
        freshVsStaleChart={data.freshVsStaleChart}
      />

      {/* Stale SKU Action Watchlist */}
      <div className="border border-border bg-card p-6 space-y-4">
        <h3 className="font-serif text-xl">
          Stale SKU Watchlist (&gt;30 Days Since Last Inquiry)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {data.staleSkuList.map((sku) => (
            <div
              key={sku.id}
              className="border border-border bg-background p-3.5 text-xs"
            >
              <div className="font-medium truncate">{sku.name}</div>
              <div className="text-muted-foreground uppercase mt-1">
                {sku.collectionId} · ₹
                {sku.samplePriceInr.toLocaleString("en-IN")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminAnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-5">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
          Screen 1 · Command Center
        </span>
        <h1 className="font-serif text-4xl mt-1">
          Visual Sales & Catalog Analytics
        </h1>
      </div>
      <Suspense
        fallback={
          <div className="h-96 border border-border bg-card animate-pulse" />
        }
      >
        <AnalyticsData searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
