import { Suspense } from "react";
import { connection } from "next/server";
import { getAdminCmsConfig } from "@/lib/queries/admin";
import { CmsEditor } from "@/components/admin/cms-editor";

async function CmsLoader() {
  await connection();
  const { banner, footer } = await getAdminCmsConfig();
  return <CmsEditor initialBanner={banner} initialFooter={footer} />;
}

export default function AdminCmsPage() {
  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-5">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
          Live Site Control
        </span>
        <h1 className="font-serif text-4xl mt-1">Website Manipulation & CMS</h1>
      </div>
      <Suspense
        fallback={
          <div className="h-80 border border-border bg-card animate-pulse" />
        }
      >
        <CmsLoader />
      </Suspense>
    </div>
  );
}
