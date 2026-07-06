"use client"

import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/shadcn/field"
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
  defaultValue: number
  unit?: string
}

export function ToleranceField({
  id,
  label,
  value,
  onValueChange,
  defaultValue,
  unit,
}: ToleranceFieldProps) {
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
              step="0.01"
              placeholder={String(defaultValue)}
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
            step="0.01"
            placeholder={String(defaultValue)}
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
          />
        )}
        <FieldDescription>
          Optional — if not supplied,{" "}
          <span className="font-medium text-foreground">
            {defaultValue}
            {unit ? ` ${unit}` : ""}
          </span>{" "}
          will be used.
        </FieldDescription>
      </FieldContent>
    </Field>
  )
}
