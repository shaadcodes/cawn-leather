"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

interface AnalyticsChartsProps {
  rangeDays: number;
  dateSeries: Array<{
    date: string;
    enquiries: number;
    sampleValueInr: number;
  }>;
  freshVsStaleChart: Array<{ category: string; fresh: number; stale: number }>;
}

export function AnalyticsCharts({
  rangeDays,
  dateSeries,
  freshVsStaleChart,
}: AnalyticsChartsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function setRange(days: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("days", String(days));
    router.push(`/admin/analytics?${params.toString()}`);
  }

  return (
    <div className="space-y-6">
      {/* Date-Range Switcher */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="font-serif text-2xl">Date-Wise Velocity & Health</h2>
        <div className="inline-flex border border-border bg-card p-1">
          {[7, 30, 90].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setRange(d)}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-wider font-medium transition-colors ${
                rangeDays === d
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Last {d}D
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Date-wise Sales & Enquiry Trend */}
        <div className="lg:col-span-7 border border-border bg-card p-6 space-y-4">
          <div>
            <h3 className="font-serif text-xl">
              Date-Wise Enquiries & Sample Volume
            </h3>
            <p className="text-xs text-muted-foreground">
              Daily incoming B2B RFQs and prototype sample orders across the
              selected window.
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dateSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="enquiries"
                  name="Enquiries"
                  stroke="var(--primary)"
                  fill="var(--primary)"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fresh vs. Stale Comparison */}
        <div className="lg:col-span-5 border border-border bg-card p-6 space-y-4">
          <div>
            <h3 className="font-serif text-xl">Fresh vs. Stale Comparison</h3>
            <p className="text-xs text-muted-foreground">
              Fresh SKUs (&le;30d activity) &amp; Fresh Leads (&le;72h or
              followed up) vs. Stale.
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={freshVsStaleChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderColor: "var(--border)",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar
                  dataKey="fresh"
                  name="Fresh"
                  fill="var(--primary)"
                  radius={[2, 2, 0, 0]}
                />
                <Bar
                  dataKey="stale"
                  name="Stale"
                  fill="var(--muted-foreground)"
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
