"use client"

/**
 * RHFCheckbox — single checkbox integrated with React Hook Form.
 *
 * Usage:
 *   <RHFCheckbox name="agreeToTerms" label="I agree to the terms and conditions" />
 *   <RHFCheckbox name="newsletter" label="Subscribe to newsletter" helperText="Weekly digest" />
 */

import { useFormContext, Controller } from "react-hook-form"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFCheckbox({ name, label, helperText, disabled, className }) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const fieldId = `field-${name}`

        return (
          <div className={cn("space-y-1", className)}>
            <div className="flex items-start gap-3">
              <Checkbox
                id={fieldId}
                checked={!!field.value}
                onCheckedChange={field.onChange}
                disabled={disabled}
                aria-invalid={!!error}
                className={cn(
                  "mt-0.5",
                  error && "border-destructive data-[state=checked]:bg-destructive"
                )}
              />
              <div className="space-y-1">
                {label && (
                  <Label
                    htmlFor={fieldId}
                    className={cn(
                      "cursor-pointer text-sm font-medium leading-tight",
                      error && "text-destructive",
                      disabled && "cursor-not-allowed opacity-50"
                    )}
                  >
                    {label}
                  </Label>
                )}
                {helperText && (
                  <p className="text-sm text-muted-foreground">{helperText}</p>
                )}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm text-destructive font-medium pl-7">
                {error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}

/**
 * RHFCheckboxGroup — multiple checkboxes mapped to an array field.
 *
 * Usage:
 *   <RHFCheckboxGroup
 *     name="interests"
 *     label="Interests"
 *     options={[{ value: "music", label: "Music" }, ...]}
 *   />
 */
export function RHFCheckboxGroup({ name, label, options = [], helperText, className, columns = 2 }) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selected = field.value || []

        const toggle = (value) => {
          if (selected.includes(value)) {
            field.onChange(selected.filter((v) => v !== value))
          } else {
            field.onChange([...selected, value])
          }
        }

        return (
          <div className={cn("space-y-2", className)}>
            {label && (
              <Label className={cn("text-sm font-medium", error && "text-destructive")}>
                {label}
              </Label>
            )}

            <div
              className={cn(
                "grid gap-3",
                columns === 2 && "grid-cols-2",
                columns === 3 && "grid-cols-3"
              )}
            >
              {options.map((opt) => (
                <div key={opt.value} className="flex items-center gap-2">
                  <Checkbox
                    id={`${name}-${opt.value}`}
                    checked={selected.includes(opt.value)}
                    onCheckedChange={() => toggle(opt.value)}
                    disabled={opt.disabled}
                  />
                  <Label
                    htmlFor={`${name}-${opt.value}`}
                    className="cursor-pointer text-sm font-normal"
                  >
                    {opt.label}
                  </Label>
                </div>
              ))}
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
