import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export const metadata = {
  title: "Admin Controls | Cawn Leather",
};

async function AdminGuard({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background text-foreground">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-10 max-w-7xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}
