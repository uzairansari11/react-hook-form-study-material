"use client"

/**
 * RHFTagInput — free-form tag/chip input integrated with React Hook Form.
 *
 * Users type a value then press Enter or comma to add a tag.
 * Tags are displayed inline and can be removed.
 *
 * The field value is: string[]
 *
 * Usage:
 *   <RHFTagInput name="tags" label="Tags" placeholder="Add a tag..." max={10} />
 */

import { useState, useRef } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFTagInput({
  name,
  label,
  placeholder = "Type and press Enter...",
  helperText,
  disabled,
  className,
  required,
  max,
  delimiters = ["Enter", ","],
}) {
  const { control } = useFormContext()
  const [inputValue, setInputValue] = useState("")
  const inputRef = useRef(null)

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const tags = field.value || []
        const isMaxReached = max && tags.length >= max

        const addTag = (value) => {
          const trimmed = value.trim().replace(/,$/, "")
          if (!trimmed || tags.includes(trimmed) || isMaxReached) return
          field.onChange([...tags, trimmed])
          setInputValue("")
        }

        const removeTag = (tag) => {
          field.onChange(tags.filter((t) => t !== tag))
        }

        const handleKeyDown = (e) => {
          if (delimiters.includes(e.key)) {
            e.preventDefault()
            addTag(inputValue)
          }
          if (e.key === "Backspace" && !inputValue && tags.length > 0) {
            removeTag(tags[tags.length - 1])
          }
        }

        return (
          <div className={cn("space-y-1.5", className)}>
            {label && (
              <div className="flex items-center justify-between">
                <Label className={cn(error && "text-destructive")}>
                  {label}
                  {required && <span className="ml-1 text-destructive">*</span>}
                </Label>
                {max && (
                  <span className="text-xs text-muted-foreground">
                    {tags.length}/{max}
                  </span>
                )}
              </div>
            )}

            {/* Tag container — looks like an input */}
            <div
              onClick={() => inputRef.current?.focus()}
              className={cn(
                "flex min-h-10 w-full flex-wrap gap-1.5 rounded-md border bg-background px-3 py-2 text-sm cursor-text",
                "ring-offset-background focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
                error && "border-destructive focus-within:ring-destructive",
                disabled && "cursor-not-allowed opacity-50"
              )}
            >
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="gap-1 pr-1 h-6">
                  {tag}
                  {!disabled && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        removeTag(tag)
                      }}
                      className="rounded-full hover:bg-secondary-foreground/20"
                      aria-label={`Remove ${tag}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </Badge>
              ))}

              <input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={() => {
                  if (inputValue.trim()) addTag(inputValue)
                }}
                placeholder={isMaxReached ? "Max reached" : placeholder}
                disabled={disabled || isMaxReached}
                className="flex-1 min-w-24 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
              />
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
