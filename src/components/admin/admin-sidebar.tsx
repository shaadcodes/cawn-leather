"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Package,
  Users,
  ClipboardList,
  Sliders,
  ExternalLink,
  LogOut,
} from "lucide-react";
import { ThemeToggle } from "@/components/public/theme-toggle";
import { logoutAction } from "@/actions/auth";

const ADMIN_NAV = [
  { href: "/admin/analytics", label: "Visual Analytics", icon: BarChart3 },
  { href: "/admin/products", label: "Products CRUD", icon: Package },
  { href: "/admin/orders", label: "Orders & RFQs", icon: ClipboardList },
  { href: "/admin/users", label: "Evaluate Users", icon: Users },
  { href: "/admin/cms", label: "Website CMS", icon: Sliders },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-border bg-card flex flex-col justify-between">
      <div>
        <div className="h-20 px-6 border-b border-border flex items-center justify-between">
          <Link href="/admin/analytics" className="leading-none">
            <span className="font-serif font-bold text-xl tracking-[0.2em] block">
              CAWN
            </span>
            <span className="text-[0.6rem] uppercase tracking-[0.25em] text-primary">
              Admin Controls
            </span>
          </Link>
          <ThemeToggle />
        </div>

        <nav className="p-4 flex lg:flex-col gap-1 overflow-x-auto">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium tracking-wider uppercase whitespace-nowrap transition-colors ${
                  active
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="hidden lg:block p-4 border-t border-border">
        <Link
          href="/"
          className="flex items-center justify-between px-3.5 py-2.5 text-xs text-muted-foreground hover:text-primary border border-border transition-colors"
        >
          <span>View Storefront</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <div className="hidden lg:block p-4 border-t border-border space-y-2">
          <Link
            href="/"
            className="flex items-center justify-between px-3.5 py-2.5 text-xs text-muted-foreground hover:text-primary border border-border transition-colors"
          >
            <span>View Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs text-muted-foreground hover:text-red-500 border border-border transition-colors"
            >
              <span>Sign Out</span>
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </aside>
  );
}
