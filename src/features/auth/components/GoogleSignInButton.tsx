import authClient from "@/auth/authClient";
import { Button } from "@/components/ui/button";
import type { GoogleSignInButtonProps } from "../types";

/**
 * Google Sign In Button Component
 * Handles Google OAuth sign-in flow
 */
export function GoogleSignInButton({
  publicURL,
  disabled = false,
  isLoading = false,
  onLoadingChange,
  onError,
}: GoogleSignInButtonProps) {
  const handleGoogleLogin = async () => {
    onLoadingChange?.(true);
    try {
      await authClient(publicURL).signIn.social({
        provider: "google",
        callbackURL: "/dashboard/",
      });
    } catch (e: any) {
      onLoadingChange?.(false);
      onError?.(e.message || "Failed to sign in with Google");
    }
  };

  return (
    <Button
      onClick={handleGoogleLogin}
      className="w-full"
      disabled={disabled || isLoading}
    >
      {isLoading ? "Redirecting..." : "Sign in with Google"}
    </Button>
  );
}
