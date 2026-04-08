"use client"

/**
 * RHFRadioGroup — radio buttons integrated with React Hook Form.
 *
 * Usage:
 *   <RHFRadioGroup
 *     name="gender"
 *     label="Gender"
 *     options={[
 *       { value: "male", label: "Male" },
 *       { value: "female", label: "Female" },
 *     ]}
 *   />
 */

import { useFormContext, Controller } from "react-hook-form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFRadioGroup({
  name,
  label,
  options = [],
  helperText,
  disabled,
  className,
  orientation = "vertical",
}) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className={cn("space-y-2", className)}>
          {label && (
            <Label className={cn("text-sm font-medium", error && "text-destructive")}>
              {label}
            </Label>
          )}

          <RadioGroup
            value={field.value ?? ""}
            onValueChange={field.onChange}
            disabled={disabled}
            aria-invalid={!!error}
            className={cn(
              orientation === "horizontal" ? "flex flex-wrap gap-x-6 gap-y-2" : "space-y-2"
            )}
          >
            {options.map((opt) => (
              <div key={opt.value} className="flex items-center gap-2">
                <RadioGroupItem
                  id={`${name}-${opt.value}`}
                  value={opt.value}
                  disabled={opt.disabled}
                />
                <Label
                  htmlFor={`${name}-${opt.value}`}
                  className={cn(
                    "cursor-pointer font-normal",
                    opt.disabled && "cursor-not-allowed opacity-50"
                  )}
                >
                  <span>{opt.label}</span>
                  {opt.description && (
                    <span className="block text-xs text-muted-foreground">{opt.description}</span>
                  )}
                </Label>
              </div>
            ))}
          </RadioGroup>

          {helperText && !error && (
            <p className="text-sm text-muted-foreground">{helperText}</p>
          )}
          {error && (
            <p role="alert" className="text-sm text-destructive font-medium">
              {error.message}
            </p>
          )}
        </div>
      )}
    />
  )
}
