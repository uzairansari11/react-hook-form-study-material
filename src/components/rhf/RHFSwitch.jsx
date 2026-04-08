"use client"

/**
 * RHFSwitch — toggle switch integrated with React Hook Form.
 *
 * Usage:
 *   <RHFSwitch name="darkMode" label="Dark Mode" />
 *   <RHFSwitch name="remoteWork" label="Open to Remote Work" helperText="Work from anywhere" />
 */

import { useFormContext, Controller } from "react-hook-form"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFSwitch({ name, label, helperText, disabled, className, labelPosition = "right" }) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const fieldId = `field-${name}`

        return (
          <div className={cn("space-y-1", className)}>
            <div
              className={cn(
                "flex items-center gap-3",
                labelPosition === "left" && "flex-row-reverse justify-end"
              )}
            >
              <Switch
                id={fieldId}
                checked={!!field.value}
                onCheckedChange={field.onChange}
                disabled={disabled}
                aria-invalid={!!error}
              />
              {label && (
                <div>
                  <Label
                    htmlFor={fieldId}
                    className={cn(
                      "cursor-pointer text-sm font-medium",
                      disabled && "cursor-not-allowed opacity-50"
                    )}
                  >
                    {label}
                  </Label>
                  {helperText && (
                    <p className="text-xs text-muted-foreground mt-0.5">{helperText}</p>
                  )}
                </div>
              )}
            </div>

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
