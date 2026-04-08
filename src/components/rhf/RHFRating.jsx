"use client"

/**
 * RHFRating — star rating input integrated with React Hook Form.
 *
 * The field value is: number (1-5 by default)
 *
 * Usage:
 *   <RHFRating name="rating" label="Rate your experience" max={5} />
 */

import { useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { Star } from "lucide-react"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFRating({
  name,
  label,
  max = 5,
  helperText,
  disabled,
  className,
  required,
  labels = [],
}) {
  const { control } = useFormContext()
  const [hovered, setHovered] = useState(null)

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const current = hovered ?? field.value ?? 0

        return (
          <div className={cn("space-y-2", className)}>
            {label && (
              <Label className={cn(error && "text-destructive")}>
                {label}
                {required && <span className="ml-1 text-destructive">*</span>}
              </Label>
            )}

            <div className="flex items-center gap-1" role="radiogroup" aria-label={label}>
              {Array.from({ length: max }, (_, i) => {
                const starValue = i + 1
                const isFilled = starValue <= current

                return (
                  <button
                    key={starValue}
                    type="button"
                    role="radio"
                    aria-checked={starValue === field.value}
                    aria-label={`${starValue} star${starValue !== 1 ? "s" : ""}`}
                    disabled={disabled}
                    onClick={() => field.onChange(starValue)}
                    onMouseEnter={() => setHovered(starValue)}
                    onMouseLeave={() => setHovered(null)}
                    className={cn(
                      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 rounded",
                      disabled && "cursor-not-allowed opacity-50"
                    )}
                  >
                    <Star
                      className={cn(
                        "h-7 w-7 transition-all",
                        isFilled
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-transparent text-muted-foreground",
                        !disabled && !isFilled && "hover:text-yellow-300"
                      )}
                    />
                  </button>
                )
              })}

              {/* Current label */}
              {labels.length > 0 && field.value && (
                <span className="ml-2 text-sm text-muted-foreground">
                  {labels[field.value - 1]}
                </span>
              )}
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
