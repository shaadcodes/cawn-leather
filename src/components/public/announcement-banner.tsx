import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AnnouncementBanner({
  text,
  href,
}: {
  text: string;
  href: string;
}) {
  return (
    <div className="bg-foreground text-background px-4 py-2.5 text-center text-[0.7rem] font-medium tracking-[0.2em] uppercase flex items-center justify-center gap-2">
      <span>{text}</span>
      {href && (
        <Link
          href={href}
          className="inline-flex items-center hover:text-primary transition-colors"
        >
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Link>
      )}
    </div>
  );
}
