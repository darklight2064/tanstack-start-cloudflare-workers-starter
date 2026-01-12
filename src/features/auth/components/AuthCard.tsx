import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import type { AuthCardProps } from "../types";
import { AnonymousSignInButton } from "./AnonymousSignInButton";
import { GoogleSignInButton } from "./GoogleSignInButton";

/**
 * Auth Card Component
 * Main authentication card for homepage with Google and Anonymous sign-in options
 */
export function AuthCard({ publicURL }: AuthCardProps) {
  const [isAuthActionInProgress, setIsAuthActionInProgress] = useState(false);
  const [error, setError] = useState("");

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    alert(errorMessage);
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-8 font-[family-name:var(--font-geist-sans)]">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome</CardTitle>
          <CardDescription>
            Powered by better-auth-cloudflare.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {error && (
            <div className="text-red-600 text-sm text-center" data-testid="error-message">
              {error}
            </div>
          )}
          <GoogleSignInButton
            publicURL={publicURL}
            disabled={isAuthActionInProgress}
            isLoading={isAuthActionInProgress}
            onLoadingChange={setIsAuthActionInProgress}
            onError={handleError}
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-2">
          <div className="relative w-full">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">Or</span>
            </div>
          </div>
          <AnonymousSignInButton
            publicURL={publicURL}
            disabled={isAuthActionInProgress}
            isLoading={isAuthActionInProgress}
            onLoadingChange={setIsAuthActionInProgress}
            onError={handleError}
          />
        </CardFooter>
      </Card>
    </div>
  );
}
