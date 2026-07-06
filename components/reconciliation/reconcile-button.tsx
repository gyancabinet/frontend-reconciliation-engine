import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/shadcn/button"
import { Spinner } from "@/components/ui/shadcn/spinner"

export function ReconcileButton({
  formId,
  isSubmitting,
}: {
  formId: string
  isSubmitting: boolean
}) {
  return (
    <div className="flex flex-row items-center gap-2 lg:flex-col">
      <Button
        type="submit"
        form={formId}
        size="icon-lg"
        disabled={isSubmitting}
        aria-label="Run reconciliation"
        className="rounded-full shadow-lg shadow-primary/25"
      >
        {isSubmitting ? (
          <Spinner className="size-5" />
        ) : (
          <ArrowRightIcon className="size-5 rotate-90 lg:rotate-0" />
        )}
      </Button>
      <span className="text-xs font-medium text-muted-foreground">
        {isSubmitting ? "Running" : "Run"}
      </span>
    </div>
  )
}
