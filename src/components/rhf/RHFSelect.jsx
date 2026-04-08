"use client"

/**
 * RHFSelect — shadcn Select integrated with React Hook Form.
 *
 * Usage:
 *   <RHFSelect
 *     name="country"
 *     label="Country"
 *     options={[{ value: "us", label: "United States" }, ...]}
 *     placeholder="Pick a country"
 *   />
 */

import { useFormContext, Controller } from "react-hook-form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFSelect({
  name,
  label,
  options = [],
  placeholder = "Select an option",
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
      render={({ field, fieldState: { error } }) => (
        <div className={cn("space-y-1.5", className)}>
          {label && (
            <Label className={cn(error && "text-destructive")}>
              {label}
              {required && <span className="ml-1 text-destructive">*</span>}
            </Label>
          )}

          <Select
            value={field.value ?? ""}
            onValueChange={field.onChange}
            disabled={disabled}
          >
            <SelectTrigger
              className={cn(
                error && "border-destructive focus:ring-destructive"
              )}
              aria-invalid={!!error}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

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
