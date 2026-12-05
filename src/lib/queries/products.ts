import { db } from "@/db";
import { products } from "@/db/schema";
import { and, asc, desc, eq, gte, lte } from "drizzle-orm";
import { unstable_cache } from "next/cache";

export interface ProductFilterParams {
  collection?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: "price_asc" | "price_desc" | "newest";
}

export const getFilteredProducts = unstable_cache(
  async (filters: ProductFilterParams) => {
    const conditions = [eq(products.isActive, true)];

    if (filters.collection && filters.collection !== "all") {
      conditions.push(eq(products.collectionId, filters.collection));
    }
    if (filters.minPrice !== undefined) {
      conditions.push(gte(products.samplePriceInr, filters.minPrice));
    }
    if (filters.maxPrice !== undefined) {
      conditions.push(lte(products.samplePriceInr, filters.maxPrice));
    }

    const orderByClause =
      filters.sort === "price_asc"
        ? asc(products.samplePriceInr)
        : filters.sort === "price_desc"
          ? desc(products.samplePriceInr)
          : desc(products.createdAt);

    return await db
      .select()
      .from(products)
      .where(and(...conditions))
      .orderBy(orderByClause);
  },
  ["catalog-products"],
  { tags: ["products"] }, // Revalidated whenever Admin runs CRUD in /admin/products
);
