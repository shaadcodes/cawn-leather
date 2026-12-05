import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-background text-foreground">
      {/* Left Brand Panel */}
      <div
        style={{ backgroundColor: "#241812" }}
        className="leather-texture hidden lg:flex lg:col-span-5 flex-col justify-between p-12 text-[#F6F1E9] border-r border-border"
      >
        <Link href="/" className="leading-none">
          <span className="font-serif font-bold text-2xl tracking-[0.22em] block">
            CAWN
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.3em] text-[#D4AF37] mt-1 block">
            Leather · Kanpur
          </span>
        </Link>

        <div className="space-y-4 max-w-sm">
          <span className="text-[0.68rem] uppercase tracking-[0.25em] text-[#D4AF37]">
            B2B Partner Portal
          </span>
          <h2 className="font-serif text-4xl leading-tight">
            Track sampling, production milestones, and dispatch in real time.
          </h2>
          <p className="text-xs text-white/70 leading-relaxed">
            Verified brands and importers gain direct access to stage-by-stage
            manufacturing updates from our Kanpur workshop.
          </p>
        </div>

        <div className="text-[0.7rem] uppercase tracking-[0.2em] text-white/50">
          26.45° N, 80.33° E · Kanpur, India
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-20">
        <div className="w-full max-w-md mx-auto space-y-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Cawn Leather
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
