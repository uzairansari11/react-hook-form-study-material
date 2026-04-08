"use client"

/**
 * RHFOTPInput — OTP/PIN code input integrated with React Hook Form.
 *
 * Renders `length` individual digit boxes. Auto-focuses next box,
 * handles paste events, and supports backspace navigation.
 *
 * The field value is: string (e.g. "123456")
 *
 * Usage:
 *   <RHFOTPInput name="otp" label="Verification Code" length={6} />
 */

import { useRef } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFOTPInput({ name, label, length = 6, helperText, disabled, className }) {
  const { control } = useFormContext()
  const inputRefs = useRef([])

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const value = field.value || ""
        const digits = Array.from({ length }, (_, i) => value[i] || "")

        const updateDigit = (index, digit) => {
          const newDigits = [...digits]
          newDigits[index] = digit.slice(-1) // only last char
          const newValue = newDigits.join("")
          field.onChange(newValue)
        }

        const handleChange = (index, e) => {
          const char = e.target.value.replace(/[^0-9]/g, "")
          if (!char) return
          updateDigit(index, char)
          if (index < length - 1) inputRefs.current[index + 1]?.focus()
        }

        const handleKeyDown = (index, e) => {
          if (e.key === "Backspace") {
            if (digits[index]) {
              updateDigit(index, "")
            } else if (index > 0) {
              inputRefs.current[index - 1]?.focus()
              updateDigit(index - 1, "")
            }
          }
          if (e.key === "ArrowLeft" && index > 0) inputRefs.current[index - 1]?.focus()
          if (e.key === "ArrowRight" && index < length - 1) inputRefs.current[index + 1]?.focus()
        }

        const handlePaste = (e) => {
          e.preventDefault()
          const pasted = e.clipboardData.getData("text").replace(/[^0-9]/g, "").slice(0, length)
          field.onChange(pasted.padEnd(length, "").slice(0, length).trimEnd())
          // Focus last filled or first empty
          const focusIndex = Math.min(pasted.length, length - 1)
          inputRefs.current[focusIndex]?.focus()
        }

        return (
          <div className={cn("space-y-2", className)}>
            {label && (
              <Label className={cn("text-sm font-medium", error && "text-destructive")}>
                {label}
              </Label>
            )}

            <div
              className="flex gap-2"
              onPaste={handlePaste}
              role="group"
              aria-label={label || "OTP input"}
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  disabled={disabled}
                  onChange={(e) => handleChange(index, e)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onFocus={(e) => e.target.select()}
                  aria-label={`Digit ${index + 1}`}
                  className={cn(
                    "h-12 w-10 rounded-md border bg-background text-center text-lg font-mono font-semibold",
                    "ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    "transition-colors",
                    digit && "border-primary bg-primary/5",
                    error && "border-destructive focus:ring-destructive",
                    disabled && "cursor-not-allowed opacity-50"
                  )}
                />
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
