"use server";

import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  clearSession,
  createSession,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";

const signupSchema = z.object({
  fullName: z.string().min(2, "Enter your full name."),
  companyName: z.string().min(2, "Enter your company or brand name."),
  email: z.email("Enter a valid business email.").toLowerCase(),
  phoneWhatsapp: z.string().min(8, "Enter a contact number with country code."),
  country: z.string().min(2, "Enter your country."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

const loginSchema = z.object({
  email: z.email("Enter a valid email address.").toLowerCase(),
  password: z.string().min(1, "Enter your password."),
});

export async function signupAction(formData: FormData) {
  const parsed = signupSchema.safeParse({
    fullName: formData.get("fullName"),
    companyName: formData.get("companyName"),
    email: formData.get("email"),
    phoneWhatsapp: formData.get("phoneWhatsapp"),
    country: formData.get("country"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues[0]?.message ||
        "Please check your registration details.",
    };
  }

  const data = parsed.data;
  const hashed = await hashPassword(data.password);

  let targetUser: {
    id: string;
    email: string;
    fullName: string;
    companyName: string;
    role: "ADMIN" | "UNVERIFIED_BUYER" | "VERIFIED_PARTNER";
  };

  const [existing] = await db
    .select()
    .from(users)
    .where(eq(users.email, data.email))
    .limit(1);

  if (existing) {
    if (existing.passwordHash) {
      return {
        success: false,
        error:
          "An account with this business email already exists. Please sign in.",
      };
    }

    // Claim existing guest enquiry profile so past RFQs appear in their portal
    const [updated] = await db
      .update(users)
      .set({
        fullName: data.fullName,
        companyName: data.companyName,
        phoneWhatsapp: data.phoneWhatsapp,
        country: data.country,
        passwordHash: hashed,
      })
      .where(eq(users.id, existing.id))
      .returning();

    targetUser = updated;
  } else {
    const [created] = await db
      .insert(users)
      .values({
        fullName: data.fullName,
        companyName: data.companyName,
        email: data.email,
        phoneWhatsapp: data.phoneWhatsapp,
        country: data.country,
        passwordHash: hashed,
        role: "UNVERIFIED_BUYER",
      })
      .returning();

    targetUser = created;
  }

  await createSession({
    userId: targetUser.id,
    email: targetUser.email,
    fullName: targetUser.fullName,
    companyName: targetUser.companyName,
    role: targetUser.role,
  });

  redirect(targetUser.role === "ADMIN" ? "/admin/analytics" : "/portal");
}

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Invalid credentials.",
    };
  }

  const { email, password } = parsed.data;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (!user || !user.passwordHash) {
    return {
      success: false,
      error:
        "Invalid email or password. If you submitted a guest enquiry earlier, sign up to claim your account.",
    };
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return { success: false, error: "Invalid email or password." };
  }

  await createSession({
    userId: user.id,
    email: user.email,
    fullName: user.fullName,
    companyName: user.companyName,
    role: user.role,
  });

  redirect(user.role === "ADMIN" ? "/admin/analytics" : "/portal");
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}
