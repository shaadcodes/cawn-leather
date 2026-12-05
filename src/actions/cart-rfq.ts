"use server";

import { db } from "@/db";
import { ordersAndEnquiries, products, users } from "@/db/schema";
import { inArray } from "drizzle-orm";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";

const cartCheckoutSchema = z.object({
  mode: z.enum(["sample", "bulk"]),
  fullName: z.string().min(2, "Enter your full name."),
  companyName: z.string().min(2, "Enter your company or brand name."),
  email: z.string().email("Enter a valid business email."),
  phoneWhatsapp: z
    .string()
    .min(8, "Enter a WhatsApp or phone number with country code."),
  country: z.string().min(2, "Enter your country."),
  requirements: z.string().max(2000).optional(),
  items: z
    .array(
      z.object({
        productId: z.string().uuid(),
        name: z.string(),
        qty: z.number().int().min(1),
        leather: z.string(),
        branding: z.string(),
        samplePriceInr: z.number().int().nonnegative(),
      }),
    )
    .min(1, "Your cart is empty."),
});

export type CartCheckoutInput = z.infer<typeof cartCheckoutSchema>;

export async function submitCartOrderOrRfq(payload: CartCheckoutInput) {
  const parsed = cartCheckoutSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Invalid cart submission.",
    };
  }

  const data = parsed.data;
  const totalSampleValue =
    data.mode === "sample"
      ? data.items.reduce(
          (sum, item) => sum + item.samplePriceInr * item.qty,
          0,
        )
      : 0;

  try {
    // 1. Upsert Buyer
    const [buyer] = await db
      .insert(users)
      .values({
        fullName: data.fullName,
        companyName: data.companyName,
        email: data.email,
        phoneWhatsapp: data.phoneWhatsapp,
        country: data.country,
        role: "UNVERIFIED_BUYER",
      })
      .onConflictDoUpdate({
        target: users.email,
        set: {
          fullName: data.fullName,
          companyName: data.companyName,
          phoneWhatsapp: data.phoneWhatsapp,
          country: data.country,
        },
      })
      .returning({ id: users.id });

    // 2. Insert Consolidated Order / RFQ in Stage 01
    const [createdOrder] = await db
      .insert(ordersAndEnquiries)
      .values({
        userId: buyer.id,
        interestType: data.mode === "sample" ? "Prototype Sample" : "Bulk RFQ",
        stage: "01_REQUIREMENTS",
        items: data.items.map((item) => ({
          productId: item.productId,
          qty: item.qty,
          leather: `${item.leather} · ${item.branding}`,
        })),
        requirements: data.requirements,
        totalValueInr: totalSampleValue,
      })
      .returning({ id: ordersAndEnquiries.id });

    // 3. Touch lastInquiredAt on all requested SKUs for Admin "Fresh vs. Stale" analytics
    const productIds = Array.from(new Set(data.items.map((i) => i.productId)));
    await db
      .update(products)
      .set({ lastInquiredAt: new Date() })
      .where(inArray(products.id, productIds));

    revalidateTag("products", "max");
    revalidatePath("/admin/analytics");
    revalidatePath("/admin/orders");

    return { success: true, orderId: createdOrder.id };
  } catch (error) {
    console.error("Cart submission error:", error);
    return {
      success: false,
      error:
        "Could not submit your request. Please try again or reach out via WhatsApp.",
    };
  }
}
