import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  companyName: z.string().min(2, "Enter your company or brand name."),
  email: z.email("Enter a valid business email, like name@company.com."),
  phoneWhatsapp: z
    .string()
    .regex(/^\+?[\d\s-]{8,16}$/, "Enter a contact number with country code."),
  country: z.string().min(2, "Enter your country."),
  interestType: z.enum([
    "Bulk Order",
    "Private Label",
    "Custom Manufacturing",
    "Product Development",
    "Prototype Sample",
  ]),
  leatherPreference: z.string().optional(),
  requirements: z.string().max(2000).optional(),
  attachmentUrl: z.url().optional(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        name: z.string(),
        qty: z.number().min(1),
        leather: z.string().optional(),
      }),
    )
    .min(1, "Select at least one product or category for your enquiry."),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
