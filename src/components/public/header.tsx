"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, User } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { CartDrawer } from "@/components/shop/cart-drawer";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/private-label", label: "Private Label" },
  { href: "/leather-quality", label: "Leather Quality" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex flex-col items-start leading-none group">
          <span className="font-serif font-bold text-2xl tracking-[0.2em] text-foreground group-hover:text-primary transition-colors">
            CAWN
          </span>
          <span className="font-sans text-[0.65rem] tracking-[0.3em] text-primary uppercase mt-1">
            Leather · Kanpur
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 font-sans text-sm font-medium tracking-wide">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />
          <CartDrawer />
          <Link
            href="/login"
            className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Partner Sign In"
          >
            <User className="w-5 h-5" />
          </Link>
          <Link
            href="/contact"
            className="hidden md:inline-flex bg-foreground text-background px-5 py-2.5 text-xs font-semibold tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Enquire Now
          </Link>

          {/* Mobile Navigation Drawer */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className="lg:hidden p-2 text-foreground"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 bg-card border-l border-border"
            >
              <SheetHeader className="text-left pb-4 border-b border-border">
                <SheetTitle className="font-serif text-xl tracking-[0.2em]">
                  CAWN LEATHER
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 mt-6">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 px-2 text-sm border-b border-border/60 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/portal"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-2 text-sm border-b border-border/60 text-primary font-medium"
                >
                  Partner Portal / Track Order
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-5 bg-foreground text-background py-3 text-center text-xs font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Enquire Now
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
