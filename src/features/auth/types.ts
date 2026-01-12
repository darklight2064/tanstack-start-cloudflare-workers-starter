/**
 * Auth Feature Types
 * TypeScript types for authentication feature
 */

export interface AuthSession {
  user: {
    id: string;
    name?: string;
    email?: string;
    image?: string;
  };
  session: {
    id: string;
    timezone?: string;
    city?: string;
    country?: string;
    region?: string;
    regionCode?: string;
    colo?: string;
    latitude?: string;
    longitude?: string;
  };
}

export interface AuthCardProps {
  publicURL: string;
}

export interface LoginCardProps {
  publicURL: string;
}

export interface GoogleSignInButtonProps {
  publicURL: string;
  disabled?: boolean;
  isLoading?: boolean;
  onLoadingChange?: (loading: boolean) => void;
  onError?: (error: string) => void;
}

export interface AnonymousSignInButtonProps {
  publicURL: string;
  disabled?: boolean;
  isLoading?: boolean;
  onLoadingChange?: (loading: boolean) => void;
  onError?: (error: string) => void;
}
