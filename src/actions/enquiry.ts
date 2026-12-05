"use server";

import { db } from "@/db";
import { ordersAndEnquiries, users } from "@/db/schema";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const quickEnquirySchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  companyName: z.string().min(2, "Enter your company or brand name."),
  email: z.email("Enter a valid business email."),
  phoneWhatsapp: z.string().min(8, "Enter a contact number with country code."),
  country: z.string().min(2, "Enter your country."),
  category: z.string().min(1, "Select a product category."),
  interestType: z.enum([
    "Bulk Order",
    "Private Label",
    "Custom Manufacturing",
    "Product Development",
  ]),
  quantity: z.string().optional(),
  leatherPreference: z.string().optional(),
  requirements: z.string().optional(),
  attachmentUrl: z.string().optional(),
});

export async function submitManufacturingEnquiry(formData: FormData) {
  // Honeypot spam check
  if (formData.get("_gotcha")) {
    return { success: true };
  }

  const parsed = quickEnquirySchema.safeParse({
    fullName: formData.get("fullName"),
    companyName: formData.get("companyName"),
    email: formData.get("email"),
    phoneWhatsapp: formData.get("phoneWhatsapp"),
    country: formData.get("country"),
    category: formData.get("category"),
    interestType: formData.get("interestType"),
    quantity: formData.get("quantity") || undefined,
    leatherPreference: formData.get("leatherPreference") || undefined,
    requirements: formData.get("requirements") || undefined,
    attachmentUrl: (formData.get("attachmentUrl") as string) || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues[0]?.message || "Please check your form inputs.",
    };
  }

  const data = parsed.data;

  try {
    // Upsert B2B Buyer into Users table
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
        },
      })
      .returning({ id: users.id });

    // Create Order/Enquiry in Stage 01
    await db.insert(ordersAndEnquiries).values({
      userId: buyer.id,
      interestType: data.interestType,
      stage: "01_REQUIREMENTS",
      items: [
        {
          productId: data.category,
          qty: parseInt(data.quantity || "50", 10) || 50,
          leather: data.leatherPreference || "Full-grain leather",
        },
      ],
      requirements: data.requirements,
      attachmentUrl: data.attachmentUrl,
    });

    revalidatePath("/admin/analytics");
    revalidatePath("/admin/orders");
    return { success: true };
  } catch (err) {
    console.error("Enquiry submission error:", err);
    return {
      success: false,
      error:
        "Unable to submit enquiry right now. Please try again or message us on WhatsApp.",
    };
  }
}
