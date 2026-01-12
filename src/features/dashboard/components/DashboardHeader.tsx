/**
 * Dashboard Header Component
 * Minimal black and white header section for the dashboard
 */

import { Activity, Calendar } from "lucide-react";
import type { DashboardHeaderProps } from "../types";

export function DashboardHeader({
  title = "Dashboard",
  subtitle = "Welcome back! Here's what's happening today.",
}: DashboardHeaderProps) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="relative overflow-hidden rounded-xl bg-black dark:bg-white p-8 text-white dark:text-black shadow-lg">
      {/* Background decoration */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 dark:bg-black/5 blur-2xl" />
      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-white/5 dark:bg-black/5 blur-2xl" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="rounded-lg bg-white/10 dark:bg-black/10 p-2 backdrop-blur-sm">
            <Activity className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        </div>
        <p className="text-white/70 dark:text-black/70 text-lg">{subtitle}</p>
        
        <div className="mt-4 flex items-center gap-2 text-white/60 dark:text-black/60">
          <Calendar className="h-4 w-4" />
          <span className="text-sm">{today}</span>
        </div>
      </div>
    </div>
  );
}
