import { Skeleton } from "@/components/ui/skeleton"

export function DefaultPendingComponent() {
  return (
    <div className="container mx-auto p-4 space-y-4">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  )
}
