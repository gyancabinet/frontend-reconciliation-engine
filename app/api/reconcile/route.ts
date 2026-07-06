import { NextResponse } from "next/server"

import {
  DEFAULT_AMOUNT_TOLERANCE,
  DEFAULT_TIMESTAMP_TOLERANCE,
  DEFAULT_FUZZY_TOLERANCE,
  type FileInfo,
  type ReconcileResponse,
  type ToleranceInfo,
} from "@/lib/reconciliation"

function readFile(entry: FormDataEntryValue | null): FileInfo | null {
  if (!entry || typeof entry === "string" || entry.size === 0) return null
  return { name: entry.name, size: entry.size, type: entry.type || "text/csv" }
}

function readTolerance(
  entry: FormDataEntryValue | null,
  fallback: number
): ToleranceInfo {
  const parsed = typeof entry === "string" && entry.trim() !== "" ? Number(entry) : NaN
  const isDefault = Number.isNaN(parsed)
  return { value: isDefault ? fallback : parsed, isDefault }
}

export async function POST(request: Request) {
  const formData = await request.formData()

  const ourFile = readFile(formData.get("ourFile"))
  const theirFile = readFile(formData.get("theirFile"))
  const manualFile = readFile(formData.get("manualFile"))
  const asOfDate = formData.get("asOfDate")

  const amount = readTolerance(formData.get("amountTolerance"), DEFAULT_AMOUNT_TOLERANCE)
  const timestamp = readTolerance(
    formData.get("timestampTolerance"),
    DEFAULT_TIMESTAMP_TOLERANCE
  )
  const fuzzy = readTolerance(formData.get("fuzzyTolerance"), DEFAULT_FUZZY_TOLERANCE)

  // Simulate backend processing latency for a realistic stub.
  await new Promise((resolve) => setTimeout(resolve, 900))

  const totalOurRecords = ourFile ? 1240 : 0
  const totalTheirRecords = theirFile ? 1198 : 0
  const mismatched = totalOurRecords && totalTheirRecords ? 22 : 0
  const matched = Math.max(Math.min(totalOurRecords, totalTheirRecords) - 37, 0)
  const unmatched = Math.max(
    Math.max(totalOurRecords, totalTheirRecords) - matched - mismatched,
    0
  )

  const response: ReconcileResponse = {
    receivedAt: new Date().toISOString(),
    parameters: {
      ourFile,
      theirFile,
      manualFile,
      asOfDate: typeof asOfDate === "string" && asOfDate ? asOfDate : null,
      tolerances: { amount, timestamp, fuzzy },
    },
    result: {
      status: "completed",
      engine: "stub-reconciliation-engine v0.1.0",
      summary: {
        totalOurRecords,
        totalTheirRecords,
        matched,
        mismatched,
        unmatched,
        matchRatePercent: totalOurRecords
          ? Number(((matched / totalOurRecords) * 100).toFixed(2))
          : 0,
      },
      sampleDiscrepancies: [
        {
          recordId: "TXN-100482",
          field: "amount",
          ourValue: 1042.5,
          theirValue: 1041.9,
          difference: 0.6,
          withinAmountTolerance: 0.6 <= amount.value,
        },
        {
          recordId: "TXN-100617",
          field: "reference",
          ourValue: "INV-2291",
          theirValue: "INV-2291B",
          similarity: 0.82,
          withinFuzzyTolerance: 1 - 0.82 <= fuzzy.value,
        },
        {
          recordId: "TXN-100933",
          field: "postingDate",
          ourValue: "2026-07-01",
          theirValue: "2026-07-03",
          differenceSeconds: 172800,
          withinTimestampTolerance: 172800 <= timestamp.value,
          note: "Outside asOf window, flagged for manual review",
        },
      ],
    },
  }

  return NextResponse.json(response)
}
