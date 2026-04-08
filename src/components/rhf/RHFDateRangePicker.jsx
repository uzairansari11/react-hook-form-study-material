"use client"

/**
 * RHFDateRangePicker — date range picker (from→to) integrated with React Hook Form.
 *
 * The field value is: { from: Date | undefined, to: Date | undefined }
 *
 * Usage:
 *   <RHFDateRangePicker
 *     name="interviewDateRange"
 *     label="Interview Window"
 *     minDate={new Date()}
 *   />
 */

import { useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export function RHFDateRangePicker({
  name,
  label,
  placeholder = "Pick a date range",
  dateFormat = "LLL dd, y",
  minDate,
  maxDate,
  disabled,
  helperText,
  className,
  required,
}) {
  const { control } = useFormContext()
  const [open, setOpen] = useState(false)

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const range = field.value || {}
        const displayText =
          range.from
            ? range.to
              ? `${format(range.from, dateFormat)} – ${format(range.to, dateFormat)}`
              : format(range.from, dateFormat)
            : null

        return (
          <div className={cn("space-y-1.5", className)}>
            {label && (
              <Label className={cn(error && "text-destructive")}>
                {label}
                {required && <span className="ml-1 text-destructive">*</span>}
              </Label>
            )}

            <Popover open={open} onOpenChange={setOpen}>
              {/* Style PopoverTrigger directly — base-ui renders it as <button> */}
              <PopoverTrigger
                disabled={disabled}
                aria-invalid={!!error}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full justify-start text-left font-normal",
                  !displayText && "text-muted-foreground",
                  error && "border-destructive"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
                {displayText || <span>{placeholder}</span>}
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="range"
                  selected={range}
                  onSelect={(newRange) => {
                    field.onChange(newRange)
                    if (newRange?.from && newRange?.to) setOpen(false)
                  }}
                  disabled={
                    minDate || maxDate
                      ? (date) =>
                          (minDate && date < minDate) || (maxDate && date > maxDate)
                      : undefined
                  }
                  numberOfMonths={2}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {helperText && !error && (
              <p className="text-sm text-muted-foreground">{helperText}</p>
            )}
            {error && (
              <p role="alert" className="text-sm text-destructive font-medium">
                {error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}
