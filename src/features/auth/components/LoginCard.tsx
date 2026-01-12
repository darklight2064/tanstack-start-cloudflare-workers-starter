import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { LoginCardProps } from "../types";
import { GoogleSignInButton } from "./GoogleSignInButton";

/**
 * Login Card Component
 * Login page specific card with Google sign-in and back link
 */
export function LoginCard({ publicURL }: LoginCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen p-8 font-[family-name:var(--font-geist-sans)]">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">
            <h2>Welcome</h2>
          </CardTitle>
          <CardDescription>
            Sign in to access your account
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
            isLoading={isLoading}
            onLoadingChange={setIsLoading}
            onError={setError}
          />
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-gray-600">
            <Link to="/" className="text-blue-600 hover:underline">
              Back to Home
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
