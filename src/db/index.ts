import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import { RedactingLogger } from "../lib/logger";
import * as schema from "./schema";

export async function getDb() {
  // Initialize Drizzle with your D1 binding (e.g., "DB" or "DATABASE" from wrangler.toml)
  return drizzle(env.DATABASE, {
    // Ensure "DATABASE" matches your D1 binding name in wrangler.toml
    schema,
    logger: new RedactingLogger(
      (env as any).DEBUG === "true" || (env as any).DEBUG === true
    ),
  });
}

// Re-export the drizzle-orm types and utilities from here for convenience
export * from "drizzle-orm";

// Re-export all schema tables
export * from "./schema";
