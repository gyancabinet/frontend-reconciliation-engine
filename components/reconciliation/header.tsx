import { EngineLogo } from "@/components/reconciliation/engine-logo"

export function Header() {
  return (
    <header className="flex items-center gap-3 pt-6 pb-2">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <EngineLogo className="size-6" />
      </span>
      <div className="flex flex-col gap-0.5">
        <h1 className="font-heading text-xl font-semibold tracking-tight">
          Reconciliation Engine
        </h1>
        <p className="text-sm text-muted-foreground">
          Upload your ledger and the counterparty&apos;s ledger, set your
          matching tolerances, and run a reconciliation pass.
        </p>
      </div>
    </header>
  )
}
