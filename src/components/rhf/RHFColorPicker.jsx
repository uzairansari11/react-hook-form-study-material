"use client"

/**
 * RHFColorPicker — native color input + preset swatches integrated with React Hook Form.
 *
 * The field value is: string (hex, e.g. "#3b82f6")
 *
 * Usage:
 *   <RHFColorPicker name="brandColor" label="Brand Color" />
 *   <RHFColorPicker name="accentColor" label="Accent Color" presets={["#ef4444", "#3b82f6"]} />
 */

import { useFormContext, Controller } from "react-hook-form"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const DEFAULT_PRESETS = [
  "#ef4444", "#f97316", "#eab308", "#22c55e",
  "#3b82f6", "#8b5cf6", "#ec4899", "#6b7280",
  "#1e293b", "#ffffff",
]

export function RHFColorPicker({
  name,
  label,
  presets = DEFAULT_PRESETS,
  helperText,
  disabled,
  className,
  required,
}) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const fieldId = `field-${name}`
        const currentColor = field.value || "#3b82f6"

        return (
          <div className={cn("space-y-2", className)}>
            {label && (
              <Label htmlFor={fieldId} className={cn(error && "text-destructive")}>
                {label}
                {required && <span className="ml-1 text-destructive">*</span>}
              </Label>
            )}

            <div className="flex items-center gap-3">
              {/* Native color picker */}
              <div className="relative">
                <input
                  id={fieldId}
                  type="color"
                  value={currentColor}
                  onChange={(e) => field.onChange(e.target.value)}
                  disabled={disabled}
                  className="h-10 w-14 cursor-pointer rounded-md border border-input p-0.5 bg-background"
                />
              </div>

              {/* Hex input */}
              <div className="flex items-center gap-2">
                <div
                  className="h-6 w-6 rounded-md border border-border shadow-sm"
                  style={{ backgroundColor: currentColor }}
                />
                <input
                  type="text"
                  value={currentColor}
                  onChange={(e) => {
                    const val = e.target.value
                    if (/^#[0-9A-Fa-f]{0,6}$/.test(val)) field.onChange(val)
                  }}
                  disabled={disabled}
                  className={cn(
                    "w-28 rounded-md border bg-background px-3 py-2 text-sm font-mono",
                    "ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring",
                    error && "border-destructive"
                  )}
                />
              </div>
            </div>

            {/* Preset swatches */}
            {presets.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {presets.map((color) => (
                  <button
                    key={color}
                    type="button"
                    disabled={disabled}
                    onClick={() => field.onChange(color)}
                    style={{ backgroundColor: color }}
                    className={cn(
                      "h-7 w-7 rounded-md border-2 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1",
                      currentColor.toLowerCase() === color.toLowerCase()
                        ? "border-foreground scale-110"
                        : "border-transparent"
                    )}
                    aria-label={`Select color ${color}`}
                  />
                ))}
              </div>
            )}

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
