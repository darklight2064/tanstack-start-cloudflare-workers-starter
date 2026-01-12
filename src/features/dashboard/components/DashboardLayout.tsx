/**
 * Dashboard Layout Component
 * Main dashboard layout with tabs
 */

import authClient from "@/auth/authClient";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter } from "@tanstack/react-router";
import type { CloudflareGeolocationData, DashboardLayoutProps } from "../types";
import { DashboardFooter } from "./DashboardFooter";
import { DashboardHeader } from "./DashboardHeader";
import { GeolocationTab } from "./GeolocationTab";
import { UserInfoTab } from "./UserInfoTab";

export function DashboardLayout({ session, publicURL }: DashboardLayoutProps) {
  const router = useRouter();

  // Extract geolocation data from session
  // Type assertion needed as these fields are added by better-auth-cloudflare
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

  const handleSignOut = async () => {
    await authClient(publicURL).signOut();
    router.navigate({ to: "/login" });
  };

  return (
    <div className="flex flex-col min-h-screen font-(family-name:--font-geist-sans)">
      <main className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-3xl">
          <DashboardHeader />

          <Tabs defaultValue="user" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="user">User Info</TabsTrigger>
              <TabsTrigger value="geolocation">Geolocation</TabsTrigger>
            </TabsList>

            <TabsContent value="user" className="space-y-6">
              <UserInfoTab
                session={session}
                publicURL={publicURL}
                onSignOut={handleSignOut}
              />
            </TabsContent>

            <TabsContent value="geolocation" className="space-y-6">
              <GeolocationTab geolocationData={cloudflareGeolocationData} />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <DashboardFooter />
    </div>
  );
}
