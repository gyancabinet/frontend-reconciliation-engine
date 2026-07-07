export interface FileInfo {
  name: string
  size: number
}

// A tolerance override the user typed in, or null if left blank. There's no
// client-known fallback number here — unset tolerances fall back to whatever
// the server has configured (RECONCILIATION_*_TOLERANCE env vars), which
// this app has no visibility into.
export type ToleranceOverride = number | null

export function parseToleranceOverride(raw: string): ToleranceOverride {
  const trimmed = raw.trim()
  if (trimmed === "") return null
  const parsed = Number(trimmed)
  return Number.isNaN(parsed) ? null : parsed
}

// What the user submitted, kept client-side since the backend doesn't echo it
// back.
export interface ReconciliationParameters {
  ourFile: FileInfo | null
  theirFile: FileInfo | null
  manualFile: FileInfo | null
  asOfDate: string
  tolerances: {
    ruleBasedAmount: ToleranceOverride
    ruleBasedTimeMs: ToleranceOverride
    fuzzyAmount: ToleranceOverride
    fuzzyTimeMs: ToleranceOverride
    fuzzyMinScore: ToleranceOverride
  }
}

export type MatchKind = "manual" | "exact" | "rule_based" | "fuzzy"

export interface ReconciliationMatch {
  kind: MatchKind
  ours_id: string
  theirs_id: string
  /** Signed decimal, `ours - theirs`. */
  amount_diff: string
  /** Signed decimal seconds, `ours - theirs`. */
  timestamp_diff_seconds: string
}

export interface ReconciliationSummary {
  matched_manual: number
  matched_exact: number
  matched_rule_based: number
  matched_fuzzy: number
  unmatched_ours: number
  unmatched_theirs: number
}

export interface UnmatchedRecord {
  id: string
  [key: string]: unknown
}

export interface ReconciliationReport {
  as_of: string
  summary: ReconciliationSummary
  matches: ReconciliationMatch[]
  unmatched_ours: UnmatchedRecord[]
  unmatched_theirs: UnmatchedRecord[]
}

export interface ReconciliationSubmission {
  parameters: ReconciliationParameters
  report: ReconciliationReport
}

export interface ToleranceDefaults {
  ruleBased: {
    amountTolerance: number
    timeToleranceMs: number
  }
  fuzzy: {
    amountTolerance: number
    timeToleranceMs: number
    minScore: number
  }
}

interface ApiErrorResponse {
  statusCode: number
  error: string
  message: string
}

const configuredApiUrl = process.env.NEXT_PUBLIC_RECONCILIATION_API_URL

if (!configuredApiUrl) {
  console.warn(
    "NEXT_PUBLIC_RECONCILIATION_API_URL is not set — falling back to " +
      "http://localhost:3000. Set this for any non-local environment."
  )
}

// Strip any trailing slash so `${RECONCILIATION_API_URL}/reconciliations/`
// can't end up with a double slash.
const RECONCILIATION_API_URL = (configuredApiUrl ?? "http://localhost:3000").replace(
  /\/+$/,
  ""
)

export async function submitReconciliation(
  formData: FormData
): Promise<ReconciliationReport> {
  const response = await fetch(`${RECONCILIATION_API_URL}/reconciliations/`, {
    method: "POST",
    body: formData,
  })

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ApiErrorResponse | null
    throw new Error(body?.message ?? `Request failed with status ${response.status}`)
  }

  return (await response.json()) as ReconciliationReport
}

export async function fetchToleranceDefaults(): Promise<ToleranceDefaults> {
  const response = await fetch(`${RECONCILIATION_API_URL}/reconciliations/tolerance-defaults`)

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return (await response.json()) as ToleranceDefaults
}
