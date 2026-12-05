import { Suspense } from "react";
import { connection } from "next/server";
import { getAdminProducts } from "@/lib/queries/admin";
import { ProductManager } from "@/components/admin/product-manager";

async function ProductsLoader() {
  await connection();
  const rows = await getAdminProducts();
  return <ProductManager products={rows} />;
}

export default function AdminProductsPage() {
  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-5">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
          Catalog Management
        </span>
        <h1 className="font-serif text-4xl mt-1">CRUD for Products</h1>
      </div>
      <Suspense
        fallback={
          <div className="h-96 border border-border bg-card animate-pulse" />
        }
      >
        <ProductsLoader />
      </Suspense>
    </div>
  );
}
