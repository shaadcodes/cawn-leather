"use server";

import { db } from "@/db";
import { ordersAndEnquiries, products, siteConfig, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";

const slugify = (str: string) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/* ---------------- PRODUCT CRUD ---------------- */
const createProductSchema = z.object({
  name: z.string().min(2, "Product name is required."),
  collectionId: z.enum(["men", "women", "bags", "life"]),
  description: z.string().min(10, "Add a concise manufacturing description."),
  samplePriceInr: z.coerce.number().int().min(100),
  moqUnits: z.coerce.number().int().min(1),
  hideHex: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Use a valid 6-digit hex color."),
  leatherOptions: z.string().min(2),
});

export async function createProductAction(formData: FormData) {
  await requireAdmin();
  const parsed = createProductSchema.safeParse({
    name: formData.get("name"),
    collectionId: formData.get("collectionId"),
    description: formData.get("description"),
    samplePriceInr: formData.get("samplePriceInr"),
    moqUnits: formData.get("moqUnits"),
    hideHex: formData.get("hideHex") || "#5e3b24",
    leatherOptions:
      formData.get("leatherOptions") || "Full-grain leather, Top-grain leather",
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid product data.",
    };
  }

  const d = parsed.data;
  const slug = `${slugify(d.name)}-${Date.now().toString().slice(-4)}`;

  try {
    await db.insert(products).values({
      slug,
      name: d.name,
      collectionId: d.collectionId,
      description: d.description,
      samplePriceInr: d.samplePriceInr,
      moqUnits: d.moqUnits,
      hideHex: d.hideHex,
      leatherOptions: d.leatherOptions
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      images: [],
      isActive: true,
      lastInquiredAt: new Date(),
    });

    revalidateTag("products", "max");
    revalidatePath("/admin/products");
    revalidatePath("/admin/analytics");
    revalidatePath("/products");
    return { success: true };
  } catch (err) {
    console.error("Create product error:", err);
    return { success: false, error: "Could not create product entry." };
  }
}

export async function toggleProductActiveAction(id: string, isActive: boolean) {
  await requireAdmin();
  await db.update(products).set({ isActive }).where(eq(products.id, id));
  revalidateTag("products", "max");
  revalidatePath("/admin/products");
  revalidatePath("/products");
  return { success: true };
}

export async function deleteProductAction(id: string) {
  await requireAdmin();
  await db.delete(products).where(eq(products.id, id));
  revalidateTag("products", "max");
  revalidatePath("/admin/products");
  revalidatePath("/admin/analytics");
  revalidatePath("/products");
  return { success: true };
}

/* ---------------- USER EVALUATION ---------------- */
export async function updateUserEvaluationAction(
  userId: string,
  role: "ADMIN" | "UNVERIFIED_BUYER" | "VERIFIED_PARTNER",
  adminNotes: string,
) {
  await requireAdmin();
  await db.update(users).set({ role, adminNotes }).where(eq(users.id, userId));

  revalidatePath("/admin/users");
  revalidatePath("/admin/analytics");
  return { success: true };
}

/* ---------------- ORDER STAGE PIPELINE ---------------- */
export type OrderStage =
  | "01_REQUIREMENTS"
  | "02_DISCUSSION"
  | "03_SAMPLING"
  | "04_MANUFACTURING"
  | "05_QUALITY_CHECK"
  | "06_DISPATCH";

export async function updateOrderStageAction(
  orderId: string,
  stage: OrderStage,
) {
  await requireAdmin();
  await db
    .update(ordersAndEnquiries)
    .set({ stage, lastFollowedUpAt: new Date() })
    .where(eq(ordersAndEnquiries.id, orderId));

  revalidatePath("/admin/orders");
  revalidatePath("/admin/analytics");
  return { success: true };
}

/* ---------------- WEBSITE MANIPULATION (CMS) ---------------- */
export async function updateBannerAction(payload: {
  isVisible: boolean;
  text: string;
  ctaLink: string;
}) {
  await requireAdmin();
  await db
    .insert(siteConfig)
    .values({
      key: "announcement_banner",
      value: payload,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: siteConfig.key,
      set: { value: payload, updatedAt: new Date() },
    });

  revalidateTag("site-cms", "max");
  revalidatePath("/admin/cms");
  revalidatePath("/", "layout");
  return { success: true };
}

export async function updateFooterConfigAction(payload: {
  quickLinks: Array<{ label: string; href: string }>;
  contact: { location: string; email: string; whatsapp: string };
}) {
  await requireAdmin();
  await db
    .insert(siteConfig)
    .values({ key: "footer_links", value: payload, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: siteConfig.key,
      set: { value: payload, updatedAt: new Date() },
    });

  revalidateTag("site-cms", "max");
  revalidatePath("/admin/cms");
  revalidatePath("/", "layout");
  return { success: true };
}
