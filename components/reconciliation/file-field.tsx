"use client"

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/shadcn/field"
import { Input } from "@/components/ui/shadcn/input"
import { RequiredMark } from "@/components/ui/required-mark"
import { formatBytes, truncateFileName } from "@/lib/utils"

interface FileFieldProps {
  id: string
  label: string
  required?: boolean
  description?: string
  file: File | null
  onFileChange: (file: File | null) => void
  error?: string
}

export function FileField({
  id,
  label,
  required,
  description,
  file,
  onFileChange,
  error,
}: FileFieldProps) {
  return (
    <Field data-invalid={error ? "true" : undefined}>
      <FieldLabel htmlFor={id}>
        {label}
        {required && <RequiredMark />}
      </FieldLabel>
      <FieldContent>
        <Input
          id={id}
          type="file"
          accept=".csv,text/csv"
          aria-invalid={!!error}
          onChange={(event) =>
            onFileChange(event.target.files?.[0] ?? null)
          }
        />
        {description && !error && (
          <FieldDescription>{description}</FieldDescription>
        )}
        {file && !error && (
          <FieldDescription className="text-foreground/80" title={file.name}>
            Selected:{" "}
            <span className="font-medium">{truncateFileName(file.name)}</span>{" "}
            ({formatBytes(file.size)})
          </FieldDescription>
        )}
        <FieldError>{error}</FieldError>
      </FieldContent>
    </Field>
  )
}
