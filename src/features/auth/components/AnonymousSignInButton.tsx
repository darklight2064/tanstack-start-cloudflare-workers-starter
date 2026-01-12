import authClient from "@/auth/authClient";
import { Button } from "@/components/ui/button";
import type { AnonymousSignInButtonProps } from "../types";

/**
 * Anonymous Sign In Button Component
 * Handles anonymous sign-in flow
 */
export function AnonymousSignInButton({
  publicURL,
  disabled = false,
  isLoading = false,
  onLoadingChange,
  onError,
}: AnonymousSignInButtonProps) {
  const handleAnonymousLogin = async () => {
    onLoadingChange?.(true);
    try {
      const result = await authClient(publicURL).signIn.anonymous();

      if (result.error) {
        onLoadingChange?.(false);
        onError?.(result.error.message || "Anonymous login failed");
      } else {
        // Login succeeded - force page refresh to trigger middleware redirect
        window.location.reload();
      }
    } catch (e: any) {
      onLoadingChange?.(false);
      onError?.(e.message || "An unexpected error occurred during login");
    }
  };

  return (
    <Button
      onClick={handleAnonymousLogin}
      variant="ghost"
      className="w-full text-gray-600"
      disabled={disabled || isLoading}
    >
      {isLoading ? "Logging In..." : "Continue Anonymously"}
    </Button>
  );
}
