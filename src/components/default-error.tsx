import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export function DefaultErrorComponent({ error }: { error: Error }) {
  return (
    <div className="container mx-auto p-4">
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>出错了</AlertTitle>
        <AlertDescription>
          {error.message || "发生了未知错误，请稍后重试。"}
        </AlertDescription>
      </Alert>
    </div>
  )
}
