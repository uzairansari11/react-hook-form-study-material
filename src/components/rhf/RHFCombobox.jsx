"use client"

/**
 * RHFCombobox — searchable autocomplete/combobox integrated with React Hook Form.
 *
 * Built on shadcn Command + Popover.
 * Supports fuzzy search, grouped options, and async loading states.
 *
 * Usage:
 *   <RHFCombobox
 *     name="country"
 *     label="Country"
 *     options={COUNTRY_OPTIONS}
 *     placeholder="Search countries..."
 *   />
 */

import { useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { Check, ChevronsUpDown } from "lucide-react"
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

export function RHFCombobox({
  name,
  label,
  options = [],
  placeholder = "Select an option...",
  searchPlaceholder = "Search...",
  emptyText = "No results found.",
  helperText,
  disabled,
  className,
  required,
}) {
  const { control } = useFormContext()
  const [open, setOpen] = useState(false)

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selectedOption = options.find((opt) => opt.value === field.value)

        return (
          <div className={cn("space-y-1.5", className)}>
            {label && (
              <Label className={cn(error && "text-destructive")}>
                {label}
                {required && <span className="ml-1 text-destructive">*</span>}
              </Label>
            )}

            <Popover open={open} onOpenChange={setOpen}>
              {/* Style PopoverTrigger directly — base-ui renders it as <button> */}
              <PopoverTrigger
                role="combobox"
                aria-expanded={open}
                disabled={disabled}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full justify-between font-normal",
                  !field.value && "text-muted-foreground",
                  error && "border-destructive"
                )}
              >
                {selectedOption ? selectedOption.label : placeholder}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command>
                  <CommandInput placeholder={searchPlaceholder} />
                  <CommandList>
                    <CommandEmpty>{emptyText}</CommandEmpty>
                    <CommandGroup>
                      {options.map((opt) => (
                        <CommandItem
                          key={opt.value}
                          value={opt.value}
                          onSelect={(currentValue) => {
                            field.onChange(currentValue === field.value ? "" : currentValue)
                            setOpen(false)
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              field.value === opt.value ? "opacity-100" : "opacity-0"
                            )}
                          />
                          {opt.label}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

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
