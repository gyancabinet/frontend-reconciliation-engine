"use client"

import { useState } from "react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/shadcn/alert"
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
  DEFAULT_AMOUNT_TOLERANCE,
  DEFAULT_TIMESTAMP_TOLERANCE,
  DEFAULT_FUZZY_TOLERANCE,
  type ReconcileResponse,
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
  onResult: (data: ReconcileResponse) => void
}) {
  const [ourFile, setOurFile] = useState<File | null>(null)
  const [theirFile, setTheirFile] = useState<File | null>(null)
  const [manualFile, setManualFile] = useState<File | null>(null)
  const [asOfDate, setAsOfDate] = useState<Date | undefined>(() => new Date())
  const [amountTolerance, setAmountTolerance] = useState("")
  const [timestampTolerance, setTimestampTolerance] = useState("")
  const [fuzzyTolerance, setFuzzyTolerance] = useState("")

  const [errors, setErrors] = useState<FormErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault()

    const nextErrors: FormErrors = {}
    if (!ourFile) nextErrors.ourFile = "Your CSV file is required."
    if (!theirFile) nextErrors.theirFile = "Their CSV file is required."
    if (!asOfDate) nextErrors.asOfDate = "As Of date & time is required."
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onSubmittingChange(true)
    setSubmitError(null)

    try {
      const formData = new FormData()
      formData.set("ourFile", ourFile as File)
      formData.set("theirFile", theirFile as File)
      if (manualFile) formData.set("manualFile", manualFile)
      formData.set("asOfDate", (asOfDate as Date).toISOString())
      if (amountTolerance.trim()) formData.set("amountTolerance", amountTolerance)
      if (timestampTolerance.trim())
        formData.set("timestampTolerance", timestampTolerance)
      if (fuzzyTolerance.trim()) formData.set("fuzzyTolerance", fuzzyTolerance)

      const response = await fetch("/api/reconcile", {
        method: "POST",
        body: formData,
      })
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }
      const data: ReconcileResponse = await response.json()
      onResult(data)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong."
      )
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
                description="Manual match pins for this run — these always take priority over automatic matches."
                file={manualFile}
                onFileChange={setManualFile}
              />
              <div className="flex flex-col gap-2">
                <FieldDescription>
                  Matching tolerances — leave blank to use the defaults below.
                </FieldDescription>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <ToleranceField
                    id="amount-tolerance"
                    label="Amount tolerance"
                    value={amountTolerance}
                    onValueChange={setAmountTolerance}
                    defaultValue={DEFAULT_AMOUNT_TOLERANCE}
                  />
                  <ToleranceField
                    id="timestamp-tolerance"
                    label="Timestamp tolerance"
                    value={timestampTolerance}
                    onValueChange={setTimestampTolerance}
                    defaultValue={DEFAULT_TIMESTAMP_TOLERANCE}
                    unit="sec"
                  />
                  <ToleranceField
                    id="fuzzy-tolerance"
                    label="Fuzzy tolerance"
                    value={fuzzyTolerance}
                    onValueChange={setFuzzyTolerance}
                    defaultValue={DEFAULT_FUZZY_TOLERANCE}
                  />
                </div>
              </div>
            </FieldGroup>
          </FieldSet>

          {submitError && (
            <Alert variant="destructive" className="mt-4">
              <AlertTitle>Request failed</AlertTitle>
              <AlertDescription>{submitError}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </form>
    </Card>
  )
}
