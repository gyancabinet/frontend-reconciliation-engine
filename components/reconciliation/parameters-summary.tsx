import { format, parseISO } from "date-fns"

import { Badge } from "@/components/ui/shadcn/badge"
import { truncateMiddle } from "@/lib/utils"
import type { FileInfo, ReconciliationParameters, ToleranceInfo } from "@/lib/reconciliation"

function FileValue({ label, file }: { label: string; file: FileInfo | null }) {
  return (
    <span className="flex items-center gap-1">
      <span className="text-muted-foreground">{label}:</span>
      {file ? (
        <span className="font-medium" title={file.name}>
          {truncateMiddle(file.name)}
        </span>
      ) : (
        <span className="text-muted-foreground">—</span>
      )}
    </span>
  )
}

function ToleranceValue({
  label,
  tolerance,
  unit,
}: {
  label: string
  tolerance: ToleranceInfo
  unit?: string
}) {
  return (
    <span className="flex items-center gap-1">
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-medium">
        {tolerance.value}
        {unit ? unit : ""}
      </span>
      {tolerance.isDefault && (
        <Badge variant="outline" className="h-4 px-1 text-[9px] leading-none">
          default
        </Badge>
      )}
    </span>
  )
}

export function ParametersSummary({
  parameters,
}: {
  parameters: ReconciliationParameters
}) {
  return (
    <div className="flex flex-col gap-1.5 rounded-lg border border-border/60 px-3 py-2.5 text-sm">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <FileValue label="Ours" file={parameters.ourFile} />
        <FileValue label="Theirs" file={parameters.theirFile} />
        <FileValue label="Manual" file={parameters.manualFile} />
      </div>
      <div className="flex items-center gap-1">
        <span className="text-muted-foreground">As Of:</span>
        <span className="font-medium">
          {parameters.asOfDate
            ? format(parseISO(parameters.asOfDate), "MMM d, yyyy, h:mm:ss a")
            : "—"}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-muted-foreground">Tolerances:</span>
        <ToleranceValue label="Amt" tolerance={parameters.tolerances.amount} />
        <ToleranceValue
          label="Timestamp"
          tolerance={parameters.tolerances.timestamp}
          unit="s"
        />
        <ToleranceValue label="Fuzzy" tolerance={parameters.tolerances.fuzzy} />
      </div>
    </div>
  )
}
