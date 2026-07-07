"use client"

import { useState } from "react"

import { EmptyResult } from "@/components/reconciliation/empty-result"
import { Header } from "@/components/reconciliation/header"
import { ReconcileButton } from "@/components/reconciliation/reconcile-button"
import { ReconciliationForm } from "@/components/reconciliation/reconciliation-form"
import { ResultPanel } from "@/components/reconciliation/result-panel"
import type { ReconciliationSubmission } from "@/lib/reconciliation"

const FORM_ID = "reconciliation-form"

export default function Home() {
  const [result, setResult] = useState<ReconciliationSubmission | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  return (
    <div className="relative min-h-screen flex-1 bg-gradient-to-br from-background via-muted/40 to-primary/10 dark:via-muted/20 dark:to-primary/15">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pb-10 sm:px-6">
        <Header />
        <div className="grid gap-3 lg:grid-cols-[3fr_auto_2fr] lg:items-stretch">
          <ReconciliationForm
            formId={FORM_ID}
            isSubmitting={isSubmitting}
            onSubmittingChange={setIsSubmitting}
            onResult={setResult}
          />
          <div className="flex items-center justify-center py-1 lg:py-0">
            <ReconcileButton formId={FORM_ID} isSubmitting={isSubmitting} />
          </div>
          <div className="lg:sticky lg:top-4">
            {result ? <ResultPanel data={result} /> : <EmptyResult />}
          </div>
        </div>
      </div>
    </div>
  )
}
