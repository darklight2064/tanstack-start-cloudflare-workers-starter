/**
 * Sidebar Layout Component
 * Wrapper for authenticated pages with sidebar navigation
 */

import authClient from "@/auth/authClient";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useRouteContext, useRouter } from "@tanstack/react-router";
import type { Session } from "../types";
import { AppSidebar } from "./AppSidebar";

interface SidebarLayoutProps {
  session: Session;
  publicURL: string;
  children: React.ReactNode;
}

export function SidebarLayout({ session, publicURL, children }: SidebarLayoutProps) {
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient(publicURL).signOut();
    router.navigate({ to: "/login" });
  };

  // Get sidebar state from root route context
  // Use strict: false to access context from parent routes without manual prop passing
  const { sidebarState } = useRouteContext({ strict: false }) as any;

  return (
    <SidebarProvider defaultOpen={sidebarState}>
      <AppSidebar
        userName={session.user?.name || session.user?.email || "User"}
        onSignOut={handleSignOut}
      />
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-2" />
        </header>
        <main className="flex-1 p-4">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
