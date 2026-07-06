import { format } from "date-fns"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card"
import { CopyButton } from "@/components/ui/copy-button"
import { JsonViewer } from "@/components/ui/json-viewer"
import { ParametersSummary } from "@/components/reconciliation/parameters-summary"
import type { ReconcileResponse } from "@/lib/reconciliation"

export function ResultPanel({ data }: { data: ReconcileResponse }) {
  return (
    <div className="flex flex-col gap-4">
      <ParametersSummary parameters={data.parameters} />

      <Card size="sm" className="overflow-hidden">
        <CardHeader className="flex flex-row items-baseline gap-2">
          <CardTitle>Result</CardTitle>
          <span className="text-[11px] text-muted-foreground">
            Returned {format(new Date(data.receivedAt), "MMM d, yyyy 'at' h:mm a")}
          </span>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <CopyButton
              value={JSON.stringify(data.result, null, 2)}
              className="absolute top-2 right-2 z-10 text-zinc-400 hover:bg-white/10 hover:text-zinc-50"
            />
            <JsonViewer data={data.result} className="max-h-[min(28rem,55dvh)] pt-10" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
