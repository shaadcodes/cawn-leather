import { Suspense } from "react";
import {
  getFilteredProducts,
  type ProductFilterParams,
} from "@/lib/queries/products";
import { CategorySidebar } from "@/components/shop/category-sidebar";
import { ProductCard } from "@/components/shop/product-card";

interface ProductsPageProps {
  searchParams: Promise<{
    collection?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  }>;
}

export const metadata = {
  title: "Explore Leather Collections | Cawn Leather",
  description:
    "Filter our customizable B2B catalog of full-grain leather wallets, belts, handbags, laptop bags, and corporate gifts manufactured in Kanpur.",
};

async function CatalogContent({
  searchParams,
}: {
  searchParams: ProductsPageProps["searchParams"];
}) {
  const params = await searchParams;

  const filters: ProductFilterParams = {
    collection: params.collection || "all",
    minPrice: params.minPrice ? Number(params.minPrice) : undefined,
    maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
    sort:
      params.sort === "price_asc" || params.sort === "price_desc"
        ? params.sort
        : "newest",
  };

  const catalog = await getFilteredProducts(filters);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-3">
        <CategorySidebar totalCount={catalog.length} />
      </div>

      <div className="lg:col-span-9">
        {catalog.length === 0 ? (
          <div className="border border-border bg-card p-14 text-center space-y-3">
            <h2 className="font-serif text-2xl">
              No matching leather goods found
            </h2>
            <p className="text-xs text-muted-foreground">
              Try broadening your price range or resetting the category filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {catalog.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CatalogSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-3 h-96 border border-border bg-card animate-pulse" />
      <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-80 border border-border bg-card animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div className="container mx-auto px-4 lg:px-8 py-14 lg:py-20">
      {/* Static Shell Header — renders instantaneously */}
      <div className="max-w-3xl space-y-4 mb-12 pb-8 border-b border-border">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block">
          B2B Manufacturing Catalog
        </span>
        <h1 className="font-serif text-4xl lg:text-6xl tracking-tight">
          Explore Leather Collections
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Every silhouette below is manufactured to order in Kanpur with custom
          leather grades, hardware finishes, and private-label embossing. Add
          items to build a physical sample kit or consolidated bulk RFQ.
        </p>
      </div>

      {/* Dynamic URL-dependent Catalog — streams cleanly inside Suspense */}
      <Suspense fallback={<CatalogSkeleton />}>
        <CatalogContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
