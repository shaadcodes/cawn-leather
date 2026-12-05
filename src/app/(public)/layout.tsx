import { Suspense } from "react";
import { getPublicSiteConfig } from "@/lib/queries/site-config";
import { PublicHeader } from "@/components/public/header";
import { PublicFooter } from "@/components/public/footer";
import { AnnouncementBanner } from "@/components/public/announcement-banner";
import { WhatsAppFloat } from "@/components/public/whatsapp-float";

async function PublicChrome({ children }: { children: React.ReactNode }) {
  const { bannerData, footerData } = await getPublicSiteConfig();

  return (
    <div className="relative flex min-h-screen flex-col">
      {bannerData?.isVisible && (
        <AnnouncementBanner text={bannerData.text} href={bannerData.ctaLink} />
      )}
      <PublicHeader />
      <main className="flex-1">{children}</main>
      {footerData && <PublicFooter data={footerData} />}
      {footerData?.contact.whatsapp && (
        <WhatsAppFloat phoneNumber={footerData.contact.whatsapp} />
      )}
    </div>
  );
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <PublicChrome>{children}</PublicChrome>
    </Suspense>
  );
}
