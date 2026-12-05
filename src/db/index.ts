import { config } from "dotenv";
config({ path: ".env" });
config({ path: ".env.local", override: true });

import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const connectionString =
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  "postgres://cawn_admin:local_dev_password@127.0.0.1:5432/cawnleather";

const isProd = process.env.NODE_ENV === "production";
const isRemoteDb =
  !connectionString.includes("127.0.0.1") &&
  !connectionString.includes("localhost");

const globalForDb = globalThis as unknown as {
  pool: Pool | undefined;
};

export const pool =
  globalForDb.pool ??
  new Pool({
    connectionString,
    max: isProd ? 1 : 10,
    idleTimeoutMillis: 30000,
    ssl: isRemoteDb ? { rejectUnauthorized: false } : false,
  });

if (!isProd) globalForDb.pool = pool;

export const db = drizzle(pool, { schema });
