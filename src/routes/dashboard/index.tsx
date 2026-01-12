/**
 * Dashboard Route - Starter Template
 * Uses SidebarLayout with user info and geolocation demonstration
 */

import { DashboardHeader, GeolocationTab, SidebarLayout, UserInfoTab } from "@/features/dashboard/components";
import type { CloudflareGeolocationData } from "@/features/dashboard/types";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/")({
  beforeLoad: ({ context }) => {
    if (!context.session) {
      throw redirect({ to: "/" });
    }
  },
  component: DashboardPage,
});

function DashboardPage() {
  const { session, publicURL } = Route.useRouteContext();

  if (!session) {
    throw redirect({ to: "/" });
  }

  // Extract geolocation data from session
  const sessionData = session.session as any;
  const cloudflareGeolocationData: CloudflareGeolocationData = {
    timezone: sessionData?.timezone,
    city: sessionData?.city,
    country: sessionData?.country,
    region: sessionData?.region,
    regionCode: sessionData?.regionCode,
    colo: sessionData?.colo,
    latitude: sessionData?.latitude,
    longitude: sessionData?.longitude,
  };

  return (
    <SidebarLayout session={session as any} publicURL={publicURL}>
      <div className="space-y-6 max-w-6xl mx-auto">
        <DashboardHeader />

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          <UserInfoTab
            session={session as any}
            publicURL={publicURL}
            onSignOut={() => {}}
          />
          <GeolocationTab geolocationData={cloudflareGeolocationData} />
        </div>
      </div>
    </SidebarLayout>
  );
}
