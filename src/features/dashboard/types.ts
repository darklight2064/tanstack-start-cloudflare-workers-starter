/**
 * Dashboard Feature Types
 * TypeScript types for dashboard feature
 */

import type { AuthSession } from "@/features/auth/types";

export type Session = AuthSession;

export interface CloudflareGeolocationData {
  timezone?: string;
  city?: string;
  country?: string;
  region?: string;
  regionCode?: string;
  colo?: string;
  latitude?: string;
  longitude?: string;
}

export interface DashboardLayoutProps {
  session: AuthSession;
  publicURL: string;
}

export interface DashboardHeaderProps {
  title?: string;
  subtitle?: string;
}

export interface DashboardFooterProps {}

export interface UserInfoTabProps {
  session: AuthSession;
  publicURL: string;
  onSignOut: () => void;
}

export interface GeolocationTabProps {
  geolocationData: CloudflareGeolocationData;
}

