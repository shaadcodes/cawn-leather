import { db, pool } from "./index";
import { products, siteConfig } from "./schema";

const COLLECTIONS_RAW = [
  {
    id: "men",
    title: "Men’s Leather Accessories",
    hide: "#5e3b24",
    desc: "Everyday essentials built to last: wallets, card holders, belts and travel pieces made to your sizes, leather and branding.",
    items: [
      "Men's Leather Wallets",
      "Bifold Wallets",
      "Trifold Wallets",
      "Slim Wallets",
      "Card Holders",
      "Money Clips",
      "Passport Holders",
      "Leather Belts",
      "Keychains",
      "Travel Accessories",
    ],
  },
  {
    id: "women",
    title: "Women’s Leather Collection",
    hide: "#7a2f2b",
    desc: "Handbags, wallets and small leather goods developed around your designs, colours and hardware, for fashion labels and retail ranges.",
    items: [
      "Women's Leather Wallets",
      "Ladies' Handbags",
      "Tote Bags",
      "Shoulder Bags",
      "Crossbody Bags",
      "Sling Bags",
      "Clutches",
      "Evening Bags",
      "Mini Bags",
      "Leather Purses",
      "Cosmetic Pouches",
    ],
  },
  {
    id: "bags",
    title: "Bags & Travel Collection",
    hide: "#2e2420",
    desc: "Work, everyday and travel bags with structure and durability in mind, from laptop bags and briefcases to duffles and weekenders.",
    items: [
      "Leather Tote Bags",
      "Laptop Bags",
      "Office Bags",
      "Messenger Bags",
      "Briefcases",
      "Backpacks",
      "Duffle Bags",
      "Travel Bags",
      "Weekender Bags",
      "Document Holders",
      "Laptop Sleeves",
      "Utility Bags",
    ],
  },
  {
    id: "life",
    title: "Lifestyle & Corporate Collection",
    hide: "#8d5c35",
    desc: "Organizers, desk pieces, journals and gift sets for corporate gifting and promotions, branded with your logo.",
    items: [
      "Leather Organizers",
      "Desk Accessories",
      "Leather Journals",
      "Gift Sets",
      "Corporate Gift Products",
      "Customized Leather Accessories",
      "Promotional Leather Merchandise",
    ],
  },
];

const slugify = (str: string) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

async function main() {
  console.log("Seeding Cawn Leather PostgreSQL database...");

  // 1. Seed Products from the 4 Collections
  const productRows = COLLECTIONS_RAW.flatMap((coll) =>
    coll.items.map((itemName, idx) => ({
      slug: slugify(itemName),
      name: itemName,
      collectionId: coll.id,
      description: `We manufacture ${itemName.toLowerCase()} on order for brands and business buyers. ${coll.desc}`,
      samplePriceInr: 1800 + idx * 350, // Baseline prototype sample price
      moqUnits: coll.id === "bags" ? 30 : 50,
      leatherOptions: [
        "Full-grain leather",
        "Top-grain leather",
        "Nubuck / suede",
      ],
      hideHex: coll.hide,
      images: [],
      isActive: true,
      // Simulate fresh vs stale SKU timestamps for Admin Analytics testing
      lastInquiredAt:
        idx % 3 === 0
          ? new Date()
          : new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
    })),
  );

  await db
    .insert(products)
    .values(productRows)
    .onConflictDoNothing({ target: products.slug });

  // 2. Seed Website Manipulation CMS Config (Banner, Footer Links, Contact)
  await db
    .insert(siteConfig)
    .values([
      {
        key: "announcement_banner",
        value: {
          isVisible: true,
          text: "KANPUR, INDIA · CUSTOM B2B MANUFACTURING · WORLDWIDE PRIVATE LABEL SUPPLY",
          ctaLink: "/contact",
        },
      },
      {
        key: "footer_links",
        value: {
          quickLinks: [
            { label: "Home", href: "/" },
            { label: "About us", href: "/about" },
            { label: "Our products", href: "/products" },
            { label: "Leather quality", href: "/leather-quality" },
            { label: "Private label", href: "/private-label" },
            { label: "Order Process", href: "/process" },
            { label: "FAQs", href: "/faq" },
          ],
          contact: {
            location: "Kanpur, Uttar Pradesh, India",
            coordinates: "26.45° N, 80.33° E",
            email: "info@cawnleather.com",
            whatsapp: "919876543210",
          },
        },
      },
    ])
    .onConflictDoNothing({ target: siteConfig.key });

  console.log(
    `Seeded ${productRows.length} leather products and initial CMS configuration.`,
  );
  await pool.end();
}

main().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
