import { db, pool } from "./index";
import { users } from "./schema";
import { hashPassword } from "../lib/auth";

async function main() {
  const passwordHash = await hashPassword("Admin@Cawn2026");

  await db
    .insert(users)
    .values({
      fullName: "Cawn Admin",
      companyName: "Cawn Leather",
      email: "admin@cawnleather.com",
      passwordHash,
      phoneWhatsapp: "919876543210",
      country: "India",
      role: "ADMIN",
    })
    .onConflictDoUpdate({
      target: users.email,
      set: { role: "ADMIN", passwordHash },
    });

  console.log("Admin ready: admin@cawnleather.com / Admin@Cawn2026");
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
