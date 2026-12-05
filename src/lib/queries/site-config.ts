import { db } from "@/db";
import { siteConfig } from "@/db/schema";
import { inArray } from "drizzle-orm";
import { unstable_cache } from "next/cache";

export interface BannerConfig {
  isVisible: boolean;
  text: string;
  ctaLink: string;
}

export interface FooterConfig {
  quickLinks: Array<{ label: string; href: string }>;
  contact: { location: string; email: string; whatsapp: string };
}

export const getPublicSiteConfig = unstable_cache(
  async () => {
    const configRows = await db
      .select()
      .from(siteConfig)
      .where(inArray(siteConfig.key, ["announcement_banner", "footer_links"]));

    return {
      bannerData: configRows.find((r) => r.key === "announcement_banner")
        ?.value as BannerConfig | undefined,
      footerData: configRows.find((r) => r.key === "footer_links")?.value as
        | FooterConfig
        | undefined,
    };
  },
  ["public-site-config"],
  { tags: ["site-cms"] },
);
