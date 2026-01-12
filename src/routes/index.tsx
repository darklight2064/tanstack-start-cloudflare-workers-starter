/**
 * Home Route - Hollow Route
 * Only handles data prefetch and component assembly
 */

import { AuthCard } from "@/features/auth/components";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: ({ context }) => {
    if (context?.session) {
      throw redirect({ to: "/dashboard" });
    }
  },
  component: HomePage,
});

function HomePage() {
  const { publicURL } = Route.useRouteContext();

  return <AuthCard publicURL={publicURL} />;
}
