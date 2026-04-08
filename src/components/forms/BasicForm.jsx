"use client"

/**
 * BasicForm — demonstrates:
 *  1. useForm + zodResolver
 *  2. Custom FormProvider wrapper
 *  3. All basic input types
 *  4. Form states (submitting, errors, success)
 *  5. handleSubmit + reset
 */

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { contactSchema } from "@/lib/validations/basicForm"
import {
  FormProvider,
  RHFInput,
  RHFTextarea,
  RHFSelect,
  RHFRadioGroup,
  RHFCheckbox,
} from "@/components/rhf"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SectionCard } from "@/components/layout/PageWrapper"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, RefreshCw, Send } from "lucide-react"
import { cn } from "@/lib/utils"

const SUBJECT_OPTIONS = [
  { value: "general", label: "General Inquiry" },
  { value: "support", label: "Technical Support" },
  { value: "billing", label: "Billing & Payments" },
  { value: "feedback", label: "Product Feedback" },
]

const PRIORITY_OPTIONS = [
  { value: "low", label: "Low", description: "Response within 3 business days" },
  { value: "medium", label: "Medium", description: "Response within 24 hours" },
  { value: "high", label: "High", description: "Response within 4 hours" },
]

export function BasicContactForm() {
  const [submitted, setSubmitted] = useState(null)

  const methods = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      priority: "low",
      message: "",
      newsletter: false,
      agreeToTerms: false,
    },
    // mode controls WHEN validation runs:
    // "onSubmit" (default) | "onChange" | "onBlur" | "onTouched" | "all"
    mode: "onTouched",
  })

  const { formState: { isSubmitting, isDirty, isValid } } = methods

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800))
    setSubmitted(data)
  }

  if (submitted) {
    return (
      <div className="space-y-4">
        <div className="rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 p-6 text-center space-y-3">
          <CheckCircle2 className="h-10 w-10 text-green-600 mx-auto" />
          <h3 className="font-semibold text-green-900 dark:text-green-100">Message Sent!</h3>
          <p className="text-sm text-green-700 dark:text-green-300">
            Thanks, {submitted.firstName}! We&apos;ll reply to {submitted.email} soon.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            methods.reset()
            setSubmitted(null)
          }}
          className="w-full gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {/* Form state indicators */}
      <div className="flex flex-wrap gap-2 text-xs">
        <Badge variant={isDirty ? "default" : "outline"}>
          {isDirty ? "Modified" : "Untouched"}
        </Badge>
        <Badge variant={isValid ? "default" : "secondary"}>
          {isValid ? "Valid" : "Has errors"}
        </Badge>
        <Badge variant="outline" className="font-mono">
          mode: onTouched
        </Badge>
      </div>

      <SectionCard title="Your Details">
        <div className="grid gap-4 sm:grid-cols-2">
          <RHFInput name="firstName" label="First Name" placeholder="John" required />
          <RHFInput name="lastName" label="Last Name" placeholder="Doe" required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 mt-4">
          <RHFInput
            name="email"
            label="Email Address"
            type="email"
            placeholder="john@example.com"
            required
          />
          <RHFInput
            name="phone"
            label="Phone (optional)"
            type="tel"
            placeholder="+1 555 0100"
          />
        </div>
      </SectionCard>

      <SectionCard title="Message Details">
        <div className="space-y-4">
          <RHFSelect
            name="subject"
            label="Subject"
            options={SUBJECT_OPTIONS}
            placeholder="What is this about?"
            required
          />
          <RHFRadioGroup
            name="priority"
            label="Priority"
            options={PRIORITY_OPTIONS}
          />
          <RHFTextarea
            name="message"
            label="Message"
            placeholder="Describe your question or issue in detail..."
            maxLength={500}
            showCount
            rows={5}
            required
          />
        </div>
      </SectionCard>

      <div className="space-y-3">
        <RHFCheckbox
          name="newsletter"
          label="Subscribe to our newsletter for tips and updates"
        />
        <RHFCheckbox
          name="agreeToTerms"
          label="I agree to the Terms of Service and Privacy Policy"
          required
        />
      </div>

      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="gap-2"
        >
          {isSubmitting ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => methods.reset()}
          disabled={!isDirty || isSubmitting}
        >
          Reset
        </Button>
      </div>
    </FormProvider>
  )
}
