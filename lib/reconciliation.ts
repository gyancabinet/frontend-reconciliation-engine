export const DEFAULT_AMOUNT_TOLERANCE = 0.5
export const DEFAULT_TIMESTAMP_TOLERANCE = 0.5
export const DEFAULT_FUZZY_TOLERANCE = 0.2

export interface ToleranceInfo {
  value: number
  isDefault: boolean
}

export interface FileInfo {
  name: string
  size: number
  type: string
}

export interface ReconciliationParameters {
  ourFile: FileInfo | null
  theirFile: FileInfo | null
  manualFile: FileInfo | null
  asOfDate: string | null
  tolerances: {
    amount: ToleranceInfo
    timestamp: ToleranceInfo
    fuzzy: ToleranceInfo
  }
}

export interface ReconciliationDiscrepancy {
  recordId: string
  field: string
  ourValue: string | number
  theirValue: string | number
  [key: string]: unknown
}

export interface ReconciliationResult {
  status: string
  engine: string
  summary: {
    totalOurRecords: number
    totalTheirRecords: number
    matched: number
    mismatched: number
    unmatched: number
    matchRatePercent: number
  }
  sampleDiscrepancies: ReconciliationDiscrepancy[]
}

export interface ReconcileResponse {
  receivedAt: string
  parameters: ReconciliationParameters
  result: ReconciliationResult
}
