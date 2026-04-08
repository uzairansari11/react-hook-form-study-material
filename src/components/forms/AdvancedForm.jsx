"use client"

/**
 * AdvancedForm — demonstrates advanced RHF features:
 *  1. useFieldArray — dynamic array of fields
 *  2. useWatch — reactive field watching
 *  3. setValue / getValues — programmatic control
 *  4. Conditional fields based on watched values
 *  5. setError / clearErrors — manual error control
 *  6. shouldDirtyFields / dirtyFields / touchedFields
 *  7. Dependent validation with .superRefine()
 */

import { useEffect } from "react"
import { useForm, useFieldArray, useWatch, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import {
  FormProvider,
  RHFInput,
  RHFSelect,
  RHFSwitch,
  RHFCheckbox,
  RHFTagInput,
} from "@/components/rhf"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SectionCard, ConceptBox } from "@/components/layout/PageWrapper"
import { Separator } from "@/components/ui/separator"
import { Plus, Trash2, GripVertical, Wand2 } from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Schema ───────────────────────────────────────────────────────────────────
const experienceItemSchema = z.object({
  company: z.string().min(2, "Company name required"),
  role: z.string().min(2, "Role required"),
  years: z.coerce.number().min(0).max(50),
  current: z.boolean().default(false),
  endYear: z.coerce.number().optional(),
}).superRefine((data, ctx) => {
  if (!data.current && !data.endYear) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "End year required when not current position",
      path: ["endYear"],
    })
  }
})

const advancedSchema = z.object({
  fullName: z.string().min(3, "Full name required"),
  employmentType: z.enum(["full-time", "part-time", "freelance", "intern"]),
  hasExperience: z.boolean().default(false),
  experience: z.array(experienceItemSchema),
  tags: z.array(z.string()).min(1, "Add at least one tag"),
  targetSalary: z.coerce.number().optional(),
  currency: z.enum(["USD", "EUR", "GBP", "PKR"]).default("USD"),
})

const EMPLOYMENT_OPTIONS = [
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "freelance", label: "Freelance / Contract" },
  { value: "intern", label: "Internship" },
]

const CURRENCY_OPTIONS = [
  { value: "USD", label: "USD ($)" },
  { value: "EUR", label: "EUR (€)" },
  { value: "GBP", label: "GBP (£)" },
  { value: "PKR", label: "PKR (₨)" },
]

// ─── Salary Watcher component — demonstrates useWatch ────────────────────────
function SalaryPreview({ control }) {
  // useWatch subscribes to field changes without re-rendering the parent.
  // This is more performant than watching at the form level.
  const [salary, currency] = useWatch({
    control,
    name: ["targetSalary", "currency"],
  })

  if (!salary) return null

  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "USD",
    maximumFractionDigits: 0,
  }).format(salary)

  return (
    <p className="text-sm text-primary font-medium mt-1">
      Preview: {formatted} / year
    </p>
  )
}

// ─── Experience Item component ────────────────────────────────────────────────
function ExperienceItem({ index, control, register, errors, remove, setValue }) {
  const isCurrent = useWatch({ control, name: `experience.${index}.current` })

  return (
    <div className="rounded-lg border bg-muted/20 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Experience #{index + 1}</span>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-destructive hover:text-destructive"
          onClick={() => remove(index)}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <RHFInput name={`experience.${index}.company`} label="Company" placeholder="Acme Corp" />
        <RHFInput name={`experience.${index}.role`} label="Role" placeholder="Frontend Engineer" />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <RHFInput
          name={`experience.${index}.years`}
          label="Years worked"
          type="number"
          placeholder="2"
        />

        {/* Conditional field — only show endYear when NOT current */}
        {!isCurrent && (
          <RHFInput
            name={`experience.${index}.endYear`}
            label="End Year"
            type="number"
            placeholder="2024"
          />
        )}

        <div className="flex items-end pb-1">
          <RHFSwitch
            name={`experience.${index}.current`}
            label="Current Job"
          />
        </div>
      </div>
    </div>
  )
}

// ─── Main Form ────────────────────────────────────────────────────────────────
export function AdvancedForm() {
  const methods = useForm({
    resolver: zodResolver(advancedSchema),
    defaultValues: {
      fullName: "",
      employmentType: "full-time",
      hasExperience: false,
      experience: [],
      tags: [],
      targetSalary: undefined,
      currency: "USD",
    },
    mode: "onChange",
  })

  const { control, setValue, getValues, watch, formState: { dirtyFields, touchedFields } } = methods

  // useFieldArray — manages the dynamic experience list
  const { fields, append, remove } = useFieldArray({ control, name: "experience" })

  // Watch hasExperience to conditionally show experience section
  const hasExperience = watch("hasExperience")

  // Clear experience array when toggled off
  useEffect(() => {
    if (!hasExperience) {
      setValue("experience", [], { shouldValidate: false })
    }
  }, [hasExperience, setValue])

  const autofill = () => {
    setValue("fullName", "Jane Developer", { shouldDirty: true, shouldTouch: true })
    setValue("employmentType", "freelance", { shouldDirty: true })
    setValue("tags", ["react", "typescript", "node"], { shouldDirty: true })
    setValue("targetSalary", 120000, { shouldDirty: true })
    setValue("hasExperience", true, { shouldDirty: true })
  }

  const onSubmit = (data) => {
    console.log("Advanced form data:", data)
    alert("Check console for form data!")
  }

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {Object.keys(dirtyFields).map((f) => (
              <Badge key={f} variant="secondary" className="text-[10px]">
                {f} modified
              </Badge>
            ))}
          </div>
          <Button type="button" variant="outline" size="sm" onClick={autofill} className="gap-1.5">
            <Wand2 className="h-3.5 w-3.5" />
            Auto-fill
          </Button>
        </div>
      </div>

      <SectionCard title="Basic Info">
        <div className="grid gap-4 sm:grid-cols-2">
          <RHFInput name="fullName" label="Full Name" placeholder="Jane Developer" required />
          <RHFSelect
            name="employmentType"
            label="Employment Type"
            options={EMPLOYMENT_OPTIONS}
          />
        </div>
      </SectionCard>

      {/* Salary with live currency preview — demonstrates useWatch */}
      <SectionCard
        title="Target Salary"
        description="Shows useWatch for live value subscription"
      >
        <ConceptBox title="useWatch vs watch">
          useWatch(&#123; control, name &#125;) subscribes only that component to field changes,
          preventing unnecessary parent re-renders. Use it in child components that display
          derived values.
        </ConceptBox>
        <div className="grid gap-4 sm:grid-cols-2 mt-4">
          <div>
            <RHFInput
              name="targetSalary"
              label="Annual Salary"
              type="number"
              placeholder="100000"
            />
            <SalaryPreview control={control} />
          </div>
          <RHFSelect
            name="currency"
            label="Currency"
            options={CURRENCY_OPTIONS}
          />
        </div>
      </SectionCard>

      {/* Tags */}
      <SectionCard title="Keywords / Tags" description="Demonstrates RHFTagInput">
        <RHFTagInput
          name="tags"
          label="Tags"
          placeholder="Type a skill and press Enter"
          max={10}
          helperText="Press Enter or comma to add a tag, Backspace to remove last"
        />
      </SectionCard>

      {/* Experience — demonstrates useFieldArray */}
      <SectionCard
        title="Work Experience"
        description="Demonstrates useFieldArray for dynamic form sections"
      >
        <ConceptBox title="useFieldArray">
          useFieldArray manages arrays of form fields. Each item gets a unique stable id,
          and you get append, prepend, remove, swap, move, insert operations.
          Never use index as key — use field.id instead.
        </ConceptBox>

        <div className="mt-4 space-y-4">
          <RHFSwitch
            name="hasExperience"
            label="I have work experience to add"
          />

          {hasExperience && (
            <>
              <div className="space-y-3">
                {fields.map((field, index) => (
                  <ExperienceItem
                    key={field.id}
                    index={index}
                    control={control}
                    remove={remove}
                    setValue={setValue}
                  />
                ))}
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() =>
                  append({
                    company: "",
                    role: "",
                    years: 1,
                    current: false,
                    endYear: undefined,
                  })
                }
              >
                <Plus className="h-4 w-4" />
                Add Experience
              </Button>
            </>
          )}
        </div>
      </SectionCard>

      <Button type="submit" className="w-full">
        Submit Advanced Form
      </Button>
    </FormProvider>
  )
}
