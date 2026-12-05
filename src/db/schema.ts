import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";

// ROLE VALIDATION
export const roleEnum = pgEnum("role", [
  "ADMIN",
  "UNVERIFIED_BUYER",
  "VERIFIED_PARTNER",
]);

// ORDER PROCESSING STAGE
export const orderStageEnum = pgEnum("order_stage", [
  "01_REQUIREMENTS",
  "02_DISCUSSION",
  "03_SAMPLING",
  "04_MANUFACTURING",
  "05_QUALITY_CHECK",
  "06_DISPATCH",
]);

// USERS TABLE
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  fullName: text("full_name").notNull(),
  companyName: text("company_name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash"), // Nullable for guest enquiries until account claim
  phoneWhatsapp: text("phone_whatsapp"),
  country: text("country").notNull(),
  role: roleEnum("role").default("UNVERIFIED_BUYER").notNull(),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// PRODUCTS TABLE
export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(), // Product Name such as: Men's Bifold Wallet
  collectionId: text("collection_id").notNull(), // Collection distribution such as: Men | Women | Bags | Wallets
  description: text("description").notNull(),
  samplePriceInr: integer("sample_price_inr").notNull(),
  moqUnits: integer("moq_units").default(50).notNull(),
  leatherOptions: jsonb("leather_options").$type<string[]>().notNull(),
  hideHex: text("hide_hex").default("#5e3b24").notNull(),
  images: jsonb("images").$type<string[]>().default([]).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  lastInquiredAt: timestamp("last_inquired_at"), // Fresh vs. Stale comparative study
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ORDERS & ENQUIRIES
export const ordersAndEnquiries = pgTable("orders_and_enquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id),
  interestType: text("interest_type").notNull(), // Service type such as: Bulk Order, Private Lable, Sample
  stage: orderStageEnum("stage").default("01_REQUIREMENTS").notNull(),
  items: jsonb("items")
    .$type<
      Array<{
        productId: string;
        qty: number;
        leather?: string;
      }>
    >()
    .notNull(),
  attachmentUrl: text("attachment_url"),
  requirements: text("requirements"),
  totalValueInr: integer("total_value_inr").default(0),
  lastFollowedUpAt: timestamp("last_followed_up_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ADMIN CONTROLS
export const siteConfig = pgTable("site_config", {
  key: text("key").primaryKey(), // Manipulation type: announcement_banner, hero, footer_links
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

