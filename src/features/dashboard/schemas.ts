/**
 * Dashboard Feature Schemas
 * Zod validation schemas for dashboard
 */

import { z } from "zod";

/**
 * Schema for Cloudflare geolocation data
 * These fields are added by better-auth-cloudflare plugin
 */
export const cloudflareGeolocationSchema = z.object({
  timezone: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  region: z.string().optional(),
  regionCode: z.string().optional(),
  colo: z.string().optional(),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
});

export type CloudflareGeolocation = z.infer<typeof cloudflareGeolocationSchema>;
