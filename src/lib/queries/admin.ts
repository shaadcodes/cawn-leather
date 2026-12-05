import { db } from "@/db";
import { ordersAndEnquiries, products, siteConfig, users } from "@/db/schema";
import { desc, eq, inArray } from "drizzle-orm";
import type { BannerConfig, FooterConfig } from "./site-config";

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const SEVENTY_TWO_HOURS_MS = 72 * 60 * 60 * 1000;

export async function getAdminAnalytics(rangeDays = 30) {
  const [allProducts, allOrders, allUsers] = await Promise.all([
    db.select().from(products).orderBy(desc(products.createdAt)),
    db
      .select()
      .from(ordersAndEnquiries)
      .orderBy(desc(ordersAndEnquiries.createdAt)),
    db.select().from(users).orderBy(desc(users.createdAt)),
  ]);

  const now = Date.now();
  const cutoffMs = now - rangeDays * 24 * 60 * 60 * 1000;

  // 1. Fresh vs. Stale SKUs (Inquired within last 30 days vs older/never)
  const freshSkus = allProducts.filter(
    (p) =>
      p.lastInquiredAt &&
      now - new Date(p.lastInquiredAt).getTime() <= THIRTY_DAYS_MS,
  );
  const staleSkus = allProducts.filter(
    (p) =>
      !p.lastInquiredAt ||
      now - new Date(p.lastInquiredAt).getTime() > THIRTY_DAYS_MS,
  );

  // 2. Fresh vs. Stale Leads (Followed up or < 72h old vs untouched > 72h)
  const freshLeads = allOrders.filter(
    (o) =>
      o.lastFollowedUpAt !== null ||
      now - new Date(o.createdAt).getTime() <= SEVENTY_TWO_HOURS_MS,
  );
  const staleLeads = allOrders.filter(
    (o) =>
      o.lastFollowedUpAt === null &&
      now - new Date(o.createdAt).getTime() > SEVENTY_TWO_HOURS_MS,
  );

  // 3. Date-wise Sales & Enquiry Aggregation
  const dateMap = new Map<
    string,
    { date: string; enquiries: number; sampleValueInr: number }
  >();
  for (let i = rangeDays - 1; i >= 0; i--) {
    const d = new Date(now - i * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    dateMap.set(key, { date: key.slice(5), enquiries: 0, sampleValueInr: 0 });
  }

  for (const order of allOrders) {
    const ts = new Date(order.createdAt).getTime();
    if (ts >= cutoffMs) {
      const key = new Date(order.createdAt).toISOString().slice(0, 10);
      const bucket = dateMap.get(key);
      if (bucket) {
        bucket.enquiries += 1;
        bucket.sampleValueInr += order.totalValueInr ?? 0;
      }
    }
  }

  const totalSampleRevenueInr = allOrders.reduce(
    (acc, o) => acc + (o.totalValueInr ?? 0),
    0,
  );

  return {
    kpis: {
      totalProducts: allProducts.length,
      totalUsers: allUsers.length,
      verifiedPartners: allUsers.filter((u) => u.role === "VERIFIED_PARTNER")
        .length,
      totalOrders: allOrders.length,
      totalSampleRevenueInr,
      freshSkuCount: freshSkus.length,
      staleSkuCount: staleSkus.length,
      staleLeadCount: staleLeads.length,
    },
    dateSeries: Array.from(dateMap.values()),
    freshVsStaleChart: [
      {
        category: "Catalog SKUs",
        fresh: freshSkus.length,
        stale: staleSkus.length,
      },
      {
        category: "B2B Enquiries",
        fresh: freshLeads.length,
        stale: staleLeads.length,
      },
    ],
    staleSkuList: staleSkus.slice(0, 8),
  };
}

export async function getAdminProducts() {
  return await db.select().from(products).orderBy(desc(products.createdAt));
}

export async function getAdminUsers() {
  return await db.select().from(users).orderBy(desc(users.createdAt));
}

export async function getAdminOrders() {
  return await db
    .select({
      id: ordersAndEnquiries.id,
      interestType: ordersAndEnquiries.interestType,
      stage: ordersAndEnquiries.stage,
      items: ordersAndEnquiries.items,
      requirements: ordersAndEnquiries.requirements,
      totalValueInr: ordersAndEnquiries.totalValueInr,
      lastFollowedUpAt: ordersAndEnquiries.lastFollowedUpAt,
      createdAt: ordersAndEnquiries.createdAt,
      buyerName: users.fullName,
      companyName: users.companyName,
      buyerEmail: users.email,
      country: users.country,
    })
    .from(ordersAndEnquiries)
    .leftJoin(users, eq(ordersAndEnquiries.userId, users.id))
    .orderBy(desc(ordersAndEnquiries.createdAt));
}

export async function getAdminCmsConfig() {
  const rows = await db
    .select()
    .from(siteConfig)
    .where(inArray(siteConfig.key, ["announcement_banner", "footer_links"]));

  return {
    banner: (rows.find((r) => r.key === "announcement_banner")
      ?.value as BannerConfig) ?? {
      isVisible: true,
      text: "",
      ctaLink: "/contact",
    },
    footer: (rows.find((r) => r.key === "footer_links")
      ?.value as FooterConfig) ?? {
      quickLinks: [],
      contact: {
        location: "Kanpur, Uttar Pradesh, India",
        email: "",
        whatsapp: "",
      },
    },
  };
}
