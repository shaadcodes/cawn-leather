import Link from "next/link";
import { string } from "zod";

interface FooterConfig {
  quickLinks: Array<{ label: string; href: string }>;
  contact: { location: string; email: string; whatsapp: string };
}

const renderedDate = (): string => {
  return new Date().getFullYear().toString();
};

export function PublicFooter({ data }: { data: FooterConfig }) {
  return (
    <footer className="bg-card border-t border-border pt-20 pb-8">
      <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand Col */}
        <div>
          <h3 className="font-serif font-bold text-xl tracking-[0.15em] mb-4 text-foreground">
            CAWN LEATHER
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
            Premium Leather Manufacturing <br /> Kanpur, India
          </p>
        </div>

        {/* Links Col */}
        <div>
          <h4 className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-6">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            {data.quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Col */}
        <div>
          <h4 className="font-sans text-xs font-semibold tracking-widest uppercase text-primary mb-6">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>{data.contact.location}</li>
            <li>
              <a
                href={`mailto:${data.contact.email}`}
                className="hover:text-primary transition-colors"
              >
                {data.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Base */}
      <div className="container mx-auto px-4 lg:px-8 mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-[0.8rem] text-muted-foreground">
        <span>© 2026 Cawn Leather. All rights reserved.</span>
        <span className="mt-2 md:mt-0">
          Leather products manufactured in Kanpur, India
        </span>
      </div>
    </footer>
  );
}
