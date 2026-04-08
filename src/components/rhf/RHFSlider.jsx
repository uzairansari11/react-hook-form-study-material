"use client"

/**
 * RHFSlider — range slider integrated with React Hook Form.
 *
 * Supports single-thumb and dual-thumb (range) modes.
 * The field value is: number (single) or [number, number] (range)
 *
 * Usage:
 *   <RHFSlider name="age" label="Age" min={18} max={65} step={1} />
 *   <RHFSlider name="salaryRange" label="Salary Range" min={0} max={200000} step={5000} range />
 */

import { useFormContext, Controller } from "react-hook-form"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

function formatValue(value, prefix = "", suffix = "") {
  if (typeof value === "number") {
    return `${prefix}${value.toLocaleString()}${suffix}`
  }
  return value
}

export function RHFSlider({
  name,
  label,
  min = 0,
  max = 100,
  step = 1,
  range = false,
  prefix = "",
  suffix = "",
  helperText,
  disabled,
  className,
  showValue = true,
}) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        // Normalise field value to array for shadcn Slider
        const value = range
          ? Array.isArray(field.value) && field.value.length === 2
            ? field.value
            : [min, max]
          : [field.value ?? min]

        const displayValue = range
          ? `${formatValue(value[0], prefix, suffix)} – ${formatValue(value[1], prefix, suffix)}`
          : formatValue(value[0], prefix, suffix)

        return (
          <div className={cn("space-y-3", className)}>
            <div className="flex items-center justify-between">
              {label && (
                <Label className={cn(error && "text-destructive")}>{label}</Label>
              )}
              {showValue && (
                <span className="text-sm font-medium tabular-nums">{displayValue}</span>
              )}
            </div>

            <Slider
              value={value}
              onValueChange={(newValue) => {
                field.onChange(range ? newValue : newValue[0])
              }}
              min={min}
              max={max}
              step={step}
              disabled={disabled}
              aria-invalid={!!error}
              className={cn(error && "[&>[role=slider]]:border-destructive")}
            />

            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatValue(min, prefix, suffix)}</span>
              <span>{formatValue(max, prefix, suffix)}</span>
            </div>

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
