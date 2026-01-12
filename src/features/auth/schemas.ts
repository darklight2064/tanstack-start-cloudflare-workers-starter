/**
 * Auth Feature Schemas
 * Zod validation schemas for authentication
 */

import { z } from "zod";

/**
 * Schema for anonymous sign-in request
 * Better Auth anonymous plugin expects an empty JSON body
 */
export const anonymousSignInSchema = z.object({}).strict();

export type AnonymousSignInInput = z.infer<typeof anonymousSignInSchema>;

/**
 * Schema for session user data
 */
export const sessionUserSchema = z.object({
  id: z.string(),
  name: z.string().optional(),
  email: z.string().email().optional(),
  image: z.string().url().optional(),
});

export type SessionUser = z.infer<typeof sessionUserSchema>;

/**
 * Schema for session metadata (geolocation from Cloudflare)
 */
export const sessionMetadataSchema = z.object({
  id: z.string(),
  timezone: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  region: z.string().optional(),
  regionCode: z.string().optional(),
  colo: z.string().optional(),
  latitude: z.string().optional(),
  longitude: z.string().optional(),
});

export type SessionMetadata = z.infer<typeof sessionMetadataSchema>;

/**
 * Schema for complete auth session response
 */
export const authSessionSchema = z.object({
  user: sessionUserSchema,
  session: sessionMetadataSchema,
});

export type AuthSessionResponse = z.infer<typeof authSessionSchema>;
