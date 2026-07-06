"use client"

import { format } from "date-fns"
import { CalendarIcon, Clock2Icon } from "lucide-react"

import { Button } from "@/components/ui/shadcn/button"
import { Calendar } from "@/components/ui/shadcn/calendar"
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/shadcn/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/shadcn/input-group"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/shadcn/popover"
import { RequiredMark } from "@/components/ui/required-mark"
import { cn } from "@/lib/utils"

function isAfterToday(date: Date) {
  const endOfToday = new Date()
  endOfToday.setHours(23, 59, 59, 999)
  return date > endOfToday
}

interface DateFieldProps {
  id: string
  label: string
  required?: boolean
  value: Date | undefined
  onValueChange: (date: Date | undefined) => void
  error?: string
  className?: string
}

export function DateField({
  id,
  label,
  required,
  value,
  onValueChange,
  error,
  className,
}: DateFieldProps) {
  function handleDateSelect(date: Date | undefined) {
    if (!date) {
      onValueChange(undefined)
      return
    }
    const next = new Date(date)
    if (value) {
      next.setHours(value.getHours(), value.getMinutes(), value.getSeconds(), 0)
    }
    onValueChange(next)
  }

  function handleTimeChange(event: React.ChangeEvent<HTMLInputElement>) {
    const [hours, minutes, seconds] = event.target.value.split(":").map(Number)
    if (Number.isNaN(hours)) return
    const next = value ? new Date(value) : new Date()
    next.setHours(hours, minutes || 0, seconds || 0, 0)
    onValueChange(next)
  }

  return (
    <Field data-invalid={error ? "true" : undefined} className={className}>
      <FieldLabel htmlFor={id}>
        {label}
        {required && <RequiredMark />}
      </FieldLabel>
      <FieldContent>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                id={id}
                variant="outline"
                aria-invalid={!!error}
                className={cn(
                  "w-full justify-start px-2.5 font-normal",
                  !value && "text-muted-foreground"
                )}
              />
            }
          >
            <CalendarIcon data-icon="inline-start" />
            {/* The initial value defaults to "now", so the exact second can differ
                between server render and client hydration — that mismatch is expected. */}
            <span suppressHydrationWarning>
              {value ? format(value, "MMM d, yyyy 'at' h:mm:ss a") : "Select a date & time"}
            </span>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={value}
              onSelect={handleDateSelect}
              defaultMonth={value}
              captionLayout="dropdown"
              disabled={isAfterToday}
              classNames={{
                disabled: "text-muted-foreground line-through opacity-50",
              }}
            />
            <div className="border-t p-3">
              <InputGroup>
                <InputGroupInput
                  type="time"
                  step="1"
                  value={value ? format(value, "HH:mm:ss") : ""}
                  onChange={handleTimeChange}
                  className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                />
                <InputGroupAddon>
                  <Clock2Icon className="text-muted-foreground" />
                </InputGroupAddon>
              </InputGroup>
            </div>
          </PopoverContent>
        </Popover>
        <FieldError>{error}</FieldError>
      </FieldContent>
    </Field>
  )
}
