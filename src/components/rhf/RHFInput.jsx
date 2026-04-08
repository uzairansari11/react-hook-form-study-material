"use client"

/**
 * RHFInput — controlled <input> integrated with React Hook Form.
 *
 * Supports:
 *  - All native input types: text, email, password, number, url, tel, search
 *  - Start/end adornments (icons or text)
 *  - Helper text below the field
 *  - Accessible error messages tied to the field via aria-describedby
 *  - Disabled & read-only states
 *
 * Usage:
 *   <RHFInput name="email" label="Email" type="email" placeholder="you@example.com" />
 *   <RHFInput name="price" label="Price" type="number" startAdornment={<DollarSign />} />
 */

import { useFormContext, Controller } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFInput({
  name,
  label,
  type = "text",
  placeholder,
  helperText,
  startAdornment,
  endAdornment,
  disabled,
  readOnly,
  className,
  inputClassName,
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
        const errorId = `${fieldId}-error`
        const helperId = `${fieldId}-helper`
        const describedBy = [error ? errorId : null, helperText ? helperId : null]
          .filter(Boolean)
          .join(" ")

        return (
          <div className={cn("space-y-1.5", className)}>
            {label && (
              <Label
                htmlFor={fieldId}
                className={cn(error && "text-destructive")}
              >
                {label}
                {required && <span className="ml-1 text-destructive">*</span>}
              </Label>
            )}

            <div className="relative flex items-center">
              {startAdornment && (
                <div className="pointer-events-none absolute left-3 flex items-center text-muted-foreground">
                  {startAdornment}
                </div>
              )}

              <Input
                id={fieldId}
                type={type}
                placeholder={placeholder}
                disabled={disabled}
                readOnly={readOnly}
                aria-describedby={describedBy || undefined}
                aria-invalid={!!error}
                {...field}
                value={field.value ?? ""}
                onChange={(e) => {
                  const val = type === "number" ? e.target.valueAsNumber : e.target.value
                  field.onChange(val)
                }}
                className={cn(
                  startAdornment && "pl-9",
                  endAdornment && "pr-9",
                  error && "border-destructive focus-visible:ring-destructive",
                  inputClassName
                )}
                {...rest}
              />

              {endAdornment && (
                <div className="absolute right-3 flex items-center text-muted-foreground">
                  {endAdornment}
                </div>
              )}
            </div>

            {helperText && !error && (
              <p id={helperId} className="text-sm text-muted-foreground">
                {helperText}
              </p>
            )}

            {error && (
              <p id={errorId} role="alert" className="text-sm text-destructive font-medium">
                {error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}
