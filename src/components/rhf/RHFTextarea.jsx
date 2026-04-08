"use client"

/**
 * RHFTextarea — multiline text input integrated with React Hook Form.
 *
 * Features:
 *  - Live character counter with visual warning near limit
 *  - Auto-resize option
 *  - Helper text + error message
 *
 * Usage:
 *   <RHFTextarea name="bio" label="Bio" maxLength={300} showCount />
 */

import { useFormContext, Controller } from "react-hook-form"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFTextarea({
  name,
  label,
  placeholder,
  helperText,
  maxLength,
  showCount = false,
  rows = 4,
  disabled,
  className,
  required,
  ...rest
}) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const fieldId = `field-${name}`
        const charCount = (field.value || "").length
        const isNearLimit = maxLength && charCount >= maxLength * 0.85

        return (
          <div className={cn("space-y-1.5", className)}>
            <div className="flex items-center justify-between">
              {label && (
                <Label htmlFor={fieldId} className={cn(error && "text-destructive")}>
                  {label}
                  {required && <span className="ml-1 text-destructive">*</span>}
                </Label>
              )}
              {showCount && maxLength && (
                <span
                  className={cn(
                    "text-xs",
                    isNearLimit ? "text-amber-600 font-medium" : "text-muted-foreground",
                    charCount >= maxLength && "text-destructive"
                  )}
                >
                  {charCount}/{maxLength}
                </span>
              )}
            </div>

            <Textarea
              id={fieldId}
              placeholder={placeholder}
              rows={rows}
              disabled={disabled}
              maxLength={maxLength}
              aria-invalid={!!error}
              {...field}
              value={field.value ?? ""}
              className={cn(error && "border-destructive focus-visible:ring-destructive")}
              {...rest}
            />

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
