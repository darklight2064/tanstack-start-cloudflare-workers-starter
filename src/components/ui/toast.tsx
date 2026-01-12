"use client"

import { toast as sonnerToast } from "sonner"
import type { ToastT } from "sonner"

type ToastProps = {
  title?: string
  message: string
  variant?: "default" | "destructive"
}

export function toast({ title, message, variant = "default" }: ToastProps) {
  if (variant === "destructive") {
    return sonnerToast.error(message)
  }
  return sonnerToast.success(message)
}
