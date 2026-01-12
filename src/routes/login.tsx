/**
 * Login Route - Hollow Route
 * Only handles data prefetch and component assembly
 */

import { LoginCard } from "@/features/auth/components";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/login")({
  beforeLoad: ({ context }) => {
    if (context?.session) {
      throw redirect({ to: "/dashboard" });
    }
  },
  component: LoginPage,
});

function LoginPage() {
  const { publicURL } = Route.useRouteContext();

  return <LoginCard publicURL={publicURL} />;
}
