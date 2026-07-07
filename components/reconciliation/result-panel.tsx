import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card"
import { CopyButton } from "@/components/ui/copy-button"
import { JsonViewer } from "@/components/ui/json-viewer"
import { ParametersSummary } from "@/components/reconciliation/parameters-summary"
import type { ReconciliationSubmission } from "@/lib/reconciliation"

export function ResultPanel({ data }: { data: ReconciliationSubmission }) {
  return (
    <div className="flex flex-col gap-4">
      <ParametersSummary parameters={data.parameters} />

      <Card size="sm" className="overflow-hidden">
        <CardHeader>
          <CardTitle>Result</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <CopyButton
              value={JSON.stringify(data.report, null, 2)}
              className="absolute top-2 right-2 z-10 text-zinc-400 hover:bg-white/10 hover:text-zinc-50"
            />
            <JsonViewer data={data.report} className="max-h-[min(28rem,55dvh)] pt-10" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
