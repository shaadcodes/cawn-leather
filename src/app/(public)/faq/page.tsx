import Link from "next/link";
import { PageIntro } from "@/components/public/page-intro";
import { FaqSearch, type FaqEntry } from "@/components/public/faq-search";

export const metadata = {
  title: "Frequently Asked Questions | Cawn Leather",
  description:
    "Answers to common B2B questions on private-label leather manufacturing, MOQs, full-grain hides, sampling, and worldwide shipping from Kanpur.",
};

const FAQ_DATA: FaqEntry[] = [
  {
    topic: "Private Label",
    q: "Does Cawn Leather manufacture products for other brands?",
    a: "Yes. We manufacture leather products on order for businesses, including brands that sell exclusively under their own name.",
  },
  {
    topic: "Private Label",
    q: "Do you offer private-label manufacturing?",
    a: "Yes. We manufacture products under your brand name based on the designs, materials, hardware, and specifications agreed with you.",
  },
  {
    topic: "Private Label",
    q: "Can products be customized with our brand logo?",
    a: "Yes. Blind debossing, gold/silver foil stamping, and custom metal logo plates are available depending on the product and hide finish.",
  },
  {
    topic: "Products & Leather",
    q: "What types of leather products do you manufacture?",
    a: "Men’s accessories (wallets, card holders, belts), women’s wallets, handbags and clutches, bags and travel goods (laptop bags, briefcases, backpacks, duffles), and lifestyle/corporate gift sets. Shoes and footwear are not part of our range.",
  },
  {
    topic: "Products & Leather",
    q: "Do you offer full-grain leather products?",
    a: "Yes. Full-grain leather is available for suitable silhouettes and specifications. We confirm hide type, grade, and finish for each order and craft prototype samples where applicable.",
  },
  {
    topic: "Private Label",
    q: "Can I share my own product design or tech pack?",
    a: "Yes. You can share sketches, technical drawings (PDF, AI, PSD), reference photos, or a physical sample. Use the 10 MB upload dropzone on our Contact page or send files via WhatsApp.",
  },
  {
    topic: "Orders & Shipping",
    q: "Do you accept bulk manufacturing and repeat orders?",
    a: "Yes. We specialize in bulk and recurring production runs. Minimum order quantities typically start at 30–50 units per style, with pricing and timelines confirmed after reviewing your specs.",
  },
  {
    topic: "Orders & Shipping",
    q: "Do you supply products across India?",
    a: "Yes. We work with retail brands, corporate gift suppliers, and distributors across India, arranging dispatch according to agreed delivery terms.",
  },
  {
    topic: "Orders & Shipping",
    q: "Can international buyers contact you?",
    a: "Yes. International brands, importers, and wholesalers are welcome to contact us via the RFQ cart, Contact page, email, or WhatsApp.",
  },
  {
    topic: "Orders & Shipping",
    q: "How can I request a quotation or physical sample?",
    a: "Add styles to your Sample/RFQ Cart on our Products page or submit the Detailed Contact form with your quantities and reference files. We reply within 24 business hours.",
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_DATA.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageIntro
        eyebrow="Buyer Knowledge Base"
        title="Frequently Asked Questions"
        description="Key details on our private-label workflow, leather hide grades, sampling timelines, and international B2B shipping."
      />

      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl space-y-14">
          <FaqSearch items={FAQ_DATA} />

          <div className="border border-border bg-card p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl">
                Still have a specific requirement?
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                Speak directly with our Kanpur production leads about custom
                tooling or MOQs.
              </p>
            </div>
            <Link
              href="/contact"
              className="bg-foreground text-background px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors self-start sm:self-auto"
            >
              Contact Production Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
