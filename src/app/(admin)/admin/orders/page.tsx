import { Suspense } from "react";
import { connection } from "next/server";
import { getAdminOrders } from "@/lib/queries/admin";
import { OrderPipeline } from "@/components/admin/order-pipeline";

async function OrdersLoader() {
  await connection();
  const rows = await getAdminOrders();
  return <OrderPipeline orders={rows} />;
}

export default function AdminOrdersPage() {
  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-5">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
          Production Pipeline
        </span>
        <h1 className="font-serif text-4xl mt-1">
          Orders & RFQ Fulfillment Stages
        </h1>
      </div>
      <Suspense
        fallback={
          <div className="h-80 border border-border bg-card animate-pulse" />
        }
      >
        <OrdersLoader />
      </Suspense>
    </div>
  );
}
