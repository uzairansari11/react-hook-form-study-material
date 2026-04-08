"use client"

/**
 * RHFMultiSelect — multi-value combobox integrated with React Hook Form.
 *
 * Selected values render as removable badges below the trigger.
 * Built on shadcn Command + Popover.
 *
 * The field value is: string[]
 *
 * Usage:
 *   <RHFMultiSelect
 *     name="skills"
 *     label="Skills"
 *     options={SKILL_OPTIONS}
 *     max={5}
 *     placeholder="Add skills..."
 *   />
 */

import { useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { Check, ChevronsUpDown, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

export function RHFMultiSelect({
  name,
  label,
  options = [],
  placeholder = "Select options...",
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  helperText,
  disabled,
  className,
  required,
  max,
}) {
  const { control } = useFormContext()
  const [open, setOpen] = useState(false)

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selected = field.value || []
        const isMaxReached = max && selected.length >= max

        const toggle = (value) => {
          if (selected.includes(value)) {
            field.onChange(selected.filter((v) => v !== value))
          } else if (!isMaxReached) {
            field.onChange([...selected, value])
          }
        }

        const remove = (value) => {
          field.onChange(selected.filter((v) => v !== value))
        }

        const getLabel = (value) => options.find((o) => o.value === value)?.label ?? value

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
                    {selected.length}/{max}
                  </span>
                )}
              </div>
            )}

            <Popover open={open} onOpenChange={setOpen}>
              {/* Style PopoverTrigger directly — base-ui renders it as <button> */}
              <PopoverTrigger
                role="combobox"
                disabled={disabled}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full justify-between font-normal",
                  error && "border-destructive"
                )}
              >
                <span className="text-muted-foreground">
                  {selected.length > 0 ? `${selected.length} selected` : placeholder}
                </span>
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command>
                  <CommandInput placeholder={searchPlaceholder} />
                  <CommandList>
                    <CommandEmpty>{emptyText}</CommandEmpty>
                    <CommandGroup>
                      {options.map((opt) => {
                        const isSelected = selected.includes(opt.value)
                        const isDisabled = !isSelected && isMaxReached

                        return (
                          <CommandItem
                            key={opt.value}
                            value={opt.value}
                            disabled={isDisabled}
                            onSelect={() => toggle(opt.value)}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                isSelected ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {opt.label}
                            {isDisabled && (
                              <span className="ml-auto text-xs text-muted-foreground">
                                max reached
                              </span>
                            )}
                          </CommandItem>
                        )
                      })}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            {/* Selected badges */}
            {selected.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {selected.map((value) => (
                  <Badge key={value} variant="secondary" className="gap-1 pr-1">
                    {getLabel(value)}
                    <button
                      type="button"
                      onClick={() => remove(value)}
                      className="ml-1 rounded-full hover:bg-secondary-foreground/20"
                      aria-label={`Remove ${getLabel(value)}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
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
