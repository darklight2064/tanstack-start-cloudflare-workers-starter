/**
 * User Info Tab Component
 * Minimal black and white user profile card
 */

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Mail, Shield, User } from "lucide-react";
import type { UserInfoTabProps } from "../types";

export function UserInfoTab({ session }: UserInfoTabProps) {
  const userName = session.user?.name || session.user?.email?.split("@")[0] || "User";
  const initials = userName.slice(0, 2).toUpperCase();

  return (
    <Card className="w-full overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm">
      <CardHeader className="pb-0">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16 ring-2 ring-slate-200 dark:ring-slate-800 shadow-sm">
            <AvatarImage src={session.user?.image || ""} alt={userName} />
            <AvatarFallback className="bg-black dark:bg-white text-white dark:text-black text-xl font-bold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {userName}
            </h3>
            <Badge variant="secondary" className="mt-1 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <span className="mr-1 h-2 w-2 rounded-full bg-slate-500 inline-block" />
              Online
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {session.user?.email && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <div className="rounded-full bg-slate-200 dark:bg-slate-800 p-2">
              <Mail className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                {session.user.email}
              </p>
            </div>
          </div>
        )}
        
        {session.user?.id && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <div className="rounded-full bg-slate-200 dark:bg-slate-800 p-2">
              <Shield className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">User ID</p>
              <p className="text-sm font-mono text-slate-900 dark:text-white truncate">
                {session.user.id.slice(0, 8)}...
              </p>
            </div>
          </div>
        )}

        {!session.user?.email && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="rounded-full bg-slate-200 dark:bg-slate-800 p-2">
              <User className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                Anonymous Account
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Sign in to access all features
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
