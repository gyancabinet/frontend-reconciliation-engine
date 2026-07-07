"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"

import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/shadcn/field"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card"
import { DateField } from "@/components/reconciliation/date-field"
import { FileField } from "@/components/reconciliation/file-field"
import { ToleranceField } from "@/components/reconciliation/tolerance-field"
import {
  fetchToleranceDefaults,
  parseToleranceOverride,
  submitReconciliation,
  type ReconciliationSubmission,
  type ToleranceDefaults,
} from "@/lib/reconciliation"

interface FormErrors {
  ourFile?: string
  theirFile?: string
  asOfDate?: string
}

export function ReconciliationForm({
  formId,
  isSubmitting,
  onSubmittingChange,
  onResult,
}: {
  formId: string
  isSubmitting: boolean
  onSubmittingChange: (isSubmitting: boolean) => void
  onResult: (data: ReconciliationSubmission) => void
}) {
  const [ourFile, setOurFile] = useState<File | null>(null)
  const [theirFile, setTheirFile] = useState<File | null>(null)
  const [manualFile, setManualFile] = useState<File | null>(null)
  const [asOfDate, setAsOfDate] = useState<Date | undefined>(() => new Date())
  const [ruleBasedAmountTolerance, setRuleBasedAmountTolerance] = useState("")
  const [ruleBasedTimeToleranceMs, setRuleBasedTimeToleranceMs] = useState("")
  const [fuzzyAmountTolerance, setFuzzyAmountTolerance] = useState("")
  const [fuzzyTimeToleranceMs, setFuzzyTimeToleranceMs] = useState("")
  const [fuzzyMinScore, setFuzzyMinScore] = useState("")

  const [errors, setErrors] = useState<FormErrors>({})
  const [toleranceDefaults, setToleranceDefaults] = useState<ToleranceDefaults | null>(
    null
  )

  useEffect(() => {
    let cancelled = false
    fetchToleranceDefaults()
      .then((defaults) => {
        if (!cancelled) setToleranceDefaults(defaults)
      })
      .catch(() => {
        // Non-critical — fields just fall back to a generic placeholder.
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    const nextErrors: FormErrors = {}
    if (!ourFile) nextErrors.ourFile = "Your CSV file is required."
    if (!theirFile) nextErrors.theirFile = "Their CSV file is required."
    if (!asOfDate) nextErrors.asOfDate = "As Of date & time is required."
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSubmittingChange(true)

    try {
      // Field names must match the backend's multipart schema exactly.
      const formData = new FormData()
      formData.set("ours", ourFile as File)
      formData.set("theirs", theirFile as File)
      if (manualFile) formData.set("manual", manualFile)
      formData.set("asOf", (asOfDate as Date).toISOString())
      if (ruleBasedAmountTolerance.trim())
        formData.set("ruleBasedAmountTolerance", ruleBasedAmountTolerance)
      if (ruleBasedTimeToleranceMs.trim())
        formData.set("ruleBasedTimeToleranceMs", ruleBasedTimeToleranceMs)
      if (fuzzyAmountTolerance.trim())
        formData.set("fuzzyAmountTolerance", fuzzyAmountTolerance)
      if (fuzzyTimeToleranceMs.trim())
        formData.set("fuzzyTimeToleranceMs", fuzzyTimeToleranceMs)
      if (fuzzyMinScore.trim()) formData.set("fuzzyMinScore", fuzzyMinScore)

      const report = await submitReconciliation(formData)

      onResult({
        parameters: {
          ourFile: ourFile && { name: ourFile.name, size: ourFile.size },
          theirFile: theirFile && { name: theirFile.name, size: theirFile.size },
          manualFile: manualFile && { name: manualFile.name, size: manualFile.size },
          asOfDate: (asOfDate as Date).toISOString(),
          tolerances: {
            ruleBasedAmount: parseToleranceOverride(ruleBasedAmountTolerance),
            ruleBasedTimeMs: parseToleranceOverride(ruleBasedTimeToleranceMs),
            fuzzyAmount: parseToleranceOverride(fuzzyAmountTolerance),
            fuzzyTimeMs: parseToleranceOverride(fuzzyTimeToleranceMs),
            fuzzyMinScore: parseToleranceOverride(fuzzyMinScore),
          },
        },
        report,
      })
      toast.success("Reconciliation completed")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.")
    } finally {
      onSubmittingChange(false)
    }
  }

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>Run a Reconciliation</CardTitle>
      </CardHeader>
      <form id={formId} onSubmit={handleSubmit}>
        <CardContent>
          <FieldSet className="gap-4" disabled={isSubmitting}>
            <FieldLegend variant="label">Required</FieldLegend>
            <FieldGroup className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <FileField
                id="our-file"
                label="Our CSV file"
                required
                file={ourFile}
                onFileChange={setOurFile}
                error={errors.ourFile}
              />
              <FileField
                id="their-file"
                label="Their CSV file"
                required
                file={theirFile}
                onFileChange={setTheirFile}
                error={errors.theirFile}
              />
              <DateField
                id="as-of-date"
                label="As Of date & time"
                required
                value={asOfDate}
                onValueChange={setAsOfDate}
                error={errors.asOfDate}
                className="sm:col-span-2"
              />
            </FieldGroup>

            <FieldSeparator />

            <FieldLegend variant="label">Optional</FieldLegend>
            <FieldGroup className="gap-3">
              <FileField
                id="manual-file"
                label="Manual CSV file"
                description="Manual match pins for this run - these always take priority over algorithmic matches."
                file={manualFile}
                onFileChange={setManualFile}
              />

              <div className="flex flex-col gap-3">
                <FieldDescription>
                  Matching tolerance overrides - leave blank to use the server
                  defaults.
                </FieldDescription>

                <div className="flex flex-col gap-1.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Rule-based matching
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <ToleranceField
                      id="rule-based-amount-tolerance"
                      label="Amount tolerance"
                      value={ruleBasedAmountTolerance}
                      onValueChange={setRuleBasedAmountTolerance}
                      defaultValue={toleranceDefaults?.ruleBased.amountTolerance}
                    />
                    <ToleranceField
                      id="rule-based-time-tolerance-ms"
                      label="Time tolerance"
                      value={ruleBasedTimeToleranceMs}
                      onValueChange={setRuleBasedTimeToleranceMs}
                      unit="ms"
                      defaultValue={toleranceDefaults?.ruleBased.timeToleranceMs}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Fuzzy matching
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <ToleranceField
                      id="fuzzy-amount-tolerance"
                      label="Amount tolerance"
                      value={fuzzyAmountTolerance}
                      onValueChange={setFuzzyAmountTolerance}
                      defaultValue={toleranceDefaults?.fuzzy.amountTolerance}
                    />
                    <ToleranceField
                      id="fuzzy-time-tolerance-ms"
                      label="Time tolerance"
                      value={fuzzyTimeToleranceMs}
                      onValueChange={setFuzzyTimeToleranceMs}
                      unit="ms"
                      defaultValue={toleranceDefaults?.fuzzy.timeToleranceMs}
                    />
                    <ToleranceField
                      id="fuzzy-min-score"
                      label="Min score"
                      value={fuzzyMinScore}
                      onValueChange={setFuzzyMinScore}
                      max={1}
                      defaultValue={toleranceDefaults?.fuzzy.minScore}
                    />
                  </div>
                </div>
              </div>
            </FieldGroup>
          </FieldSet>
        </CardContent>
      </form>
    </Card>
  )
}
