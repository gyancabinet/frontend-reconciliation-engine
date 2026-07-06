import { Card, CardContent } from "@/components/ui/shadcn/card"
import { EngineLogo } from "@/components/reconciliation/engine-logo"

export function EmptyResult() {
  return (
    <Card className="border-dashed bg-transparent shadow-none ring-0">
      <CardContent className="flex min-h-72 flex-col items-center justify-center gap-2 text-center text-muted-foreground">
        <EngineLogo className="size-8 opacity-40" />
        <p className="text-sm">Run a reconciliation to see results here.</p>
      </CardContent>
    </Card>
  )
}
