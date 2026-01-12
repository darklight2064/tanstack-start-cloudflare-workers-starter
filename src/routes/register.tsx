import { createFileRoute, redirect } from "@tanstack/react-router";

// Google OAuth handles both login and signup automatically
// Redirect to login page
export const Route = createFileRoute("/register")({
  beforeLoad: () => {
    throw redirect({ to: "/login" });
  },
  component: () => null,
});
