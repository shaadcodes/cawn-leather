import { Suspense } from "react";
import { connection } from "next/server";
import { getAdminUsers } from "@/lib/queries/admin";
import { UserEvaluator } from "@/components/admin/user-evaluator";

async function UsersLoader() {
  await connection();
  const rows = await getAdminUsers();
  return <UserEvaluator users={rows} />;
}

export default function AdminUsersPage() {
  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-5">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
          B2B Member Directory
        </span>
        <h1 className="font-serif text-4xl mt-1">Evaluate Signed-Up Members</h1>
      </div>
      <Suspense
        fallback={
          <div className="h-80 border border-border bg-card animate-pulse" />
        }
      >
        <UsersLoader />
      </Suspense>
    </div>
  );
}
