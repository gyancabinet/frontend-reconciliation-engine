"use client"

import { Field, FieldContent, FieldLabel } from "@/components/ui/shadcn/field"
import { Input } from "@/components/ui/shadcn/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/shadcn/input-group"

interface ToleranceFieldProps {
  id: string
  label: string
  value: string
  onValueChange: (value: string) => void
  unit?: string
  max?: number
  /** The server's configured default, shown as a placeholder when known. */
  defaultValue?: number
}

export function ToleranceField({
  id,
  label,
  value,
  onValueChange,
  unit,
  max,
  defaultValue,
}: ToleranceFieldProps) {
  const placeholder =
    defaultValue === undefined ? "Server default" : `Server default: ${defaultValue}`

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <FieldContent>
        {unit ? (
          <InputGroup>
            <InputGroupInput
              id={id}
              type="number"
              inputMode="decimal"
              min={0}
              max={max}
              step="0.01"
              placeholder={placeholder}
              value={value}
              onChange={(event) => onValueChange(event.target.value)}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupText>{unit}</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        ) : (
          <Input
            id={id}
            type="number"
            inputMode="decimal"
            min={0}
            max={max}
            step="0.01"
            placeholder={placeholder}
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
          />
        )}
      </FieldContent>
    </Field>
  )
}
