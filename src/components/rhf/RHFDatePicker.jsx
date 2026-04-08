"use client"

import { useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { format } from "date-fns"
import { CalendarIcon, X } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export function RHFDatePicker({
  name,
  label,
  placeholder = "Pick a date",
  dateFormat = "d MMM yyyy",
  minDate,
  maxDate,
  disabled,
  helperText,
  className,
  required,
  disabledDays,
}) {
  const { control } = useFormContext()
  const [open, setOpen] = useState(false)

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className={cn("space-y-1.5", className)}>
          {label && (
            <Label
              className={cn(
                "text-sm font-medium",
                error ? "text-destructive" : "text-foreground"
              )}
            >
              {label}
              {required && (
                <span className="ml-1 text-destructive" aria-hidden="true">*</span>
              )}
            </Label>
          )}

          <Popover open={open} onOpenChange={setOpen}>
            {/* Trigger — buttonVariants applied directly, no nested <Button> */}
            <PopoverTrigger
              ref={field.ref}
              disabled={disabled}
              aria-invalid={!!error}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-full justify-start gap-2 text-left font-normal h-10 px-3",
                !field.value && "text-muted-foreground",
                error && "border-destructive focus-visible:ring-destructive/30",
                "transition-colors"
              )}
            >
              <CalendarIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="flex-1 truncate">
                {field.value
                  ? format(field.value, dateFormat)
                  : placeholder}
              </span>
              {/* Clear button — only shown when a date is selected */}
              {field.value && !disabled && (
                <span
                  role="button"
                  aria-label="Clear date"
                  onClick={(e) => {
                    e.stopPropagation()
                    field.onChange(null)
                  }}
                  className="ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full hover:bg-muted-foreground/20 transition-colors"
                >
                  <X className="h-3 w-3" />
                </span>
              )}
            </PopoverTrigger>

            {/* Calendar popover */}
            <PopoverContent
              className="w-auto p-0 overflow-hidden"
              align="start"
              sideOffset={6}
            >
              {/* Popover header bar */}
              <div className="flex items-center justify-between border-b border-border px-3 py-2">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Select date
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>

              <Calendar
                mode="single"
                selected={field.value ?? undefined}
                onSelect={(date) => {
                  field.onChange(date ?? null)
                  if (date) setOpen(false)
                }}
                disabled={
                  disabledDays ||
                  ((minDate || maxDate)
                    ? (date) =>
                        (minDate && date < minDate) ||
                        (maxDate && date > maxDate)
                    : undefined)
                }
                defaultMonth={field.value ?? undefined}
                initialFocus
              />

              {/* Footer showing selected date */}
              {field.value && (
                <div className="border-t border-border px-3 py-2 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Selected</span>
                  <span className="text-xs font-medium text-primary">
                    {format(field.value, "EEEE, d MMMM yyyy")}
                  </span>
                </div>
              )}
            </PopoverContent>
          </Popover>

          {helperText && !error && (
            <p className="text-xs text-muted-foreground">{helperText}</p>
          )}
          {error && (
            <p role="alert" className="text-xs text-destructive font-medium">
              {error.message}
            </p>
          )}
        </div>
      )}
    />
  )
}
