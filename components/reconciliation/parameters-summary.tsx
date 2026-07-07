import { format, parseISO } from "date-fns"

import { truncateMiddle } from "@/lib/utils"
import type {
  FileInfo,
  ReconciliationParameters,
  ToleranceOverride,
} from "@/lib/reconciliation"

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
  value,
  unit,
}: {
  label: string
  value: ToleranceOverride
  unit?: string
}) {
  return (
    <span className="flex items-center gap-1">
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-medium">
        {value === null ? (
          <span className="font-normal text-muted-foreground italic">server default</span>
        ) : (
          `${value}${unit ?? ""}`
        )}
      </span>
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
          {format(parseISO(parameters.asOfDate), "MMM d, yyyy, h:mm:ss a")}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-muted-foreground">Rule-based:</span>
        <ToleranceValue label="Amt" value={parameters.tolerances.ruleBasedAmount} />
        <ToleranceValue label="Time" value={parameters.tolerances.ruleBasedTimeMs} unit="ms" />
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-muted-foreground">Fuzzy:</span>
        <ToleranceValue label="Amt" value={parameters.tolerances.fuzzyAmount} />
        <ToleranceValue label="Time" value={parameters.tolerances.fuzzyTimeMs} unit="ms" />
        <ToleranceValue label="Min score" value={parameters.tolerances.fuzzyMinScore} />
      </div>
    </div>
  )
}
