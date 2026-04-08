"use client"

import { useFormContext } from "react-hook-form"
import { format } from "date-fns"
import { RHFInput, RHFCheckbox } from "@/components/rhf"
import { SectionCard } from "@/components/layout/PageWrapper"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, AlertCircle } from "lucide-react"

function ReviewRow({ label, value }) {
  if (!value && value !== 0 && value !== false) return null

  let displayValue = value

  if (value instanceof Date) {
    displayValue = format(value, "PPP")
  } else if (Array.isArray(value)) {
    displayValue = (
      <div className="flex flex-wrap gap-1">
        {value.map((v) => (
          <Badge key={v} variant="secondary" className="text-xs">
            {v}
          </Badge>
        ))}
      </div>
    )
  } else if (typeof value === "boolean") {
    displayValue = value ? (
      <span className="text-green-600 font-medium">Yes</span>
    ) : (
      <span className="text-muted-foreground">No</span>
    )
  } else if (typeof value === "object" && value.from) {
    displayValue = value.to
      ? `${format(value.from, "PPP")} – ${format(value.to, "PPP")}`
      : format(value.from, "PPP")
  }

  return (
    <div className="flex items-start justify-between gap-4 py-1.5">
      <dt className="text-sm text-muted-foreground shrink-0 w-40">{label}</dt>
      <dd className="text-sm font-medium text-right">{displayValue ?? "—"}</dd>
    </div>
  )
}

function SalaryDisplay({ range }) {
  if (!Array.isArray(range) || range.length !== 2) return null
  return (
    <span>
      ${range[0].toLocaleString()} – ${range[1].toLocaleString()}
    </span>
  )
}

export function Step5Review({ formData, isSubmitting }) {
  const { formState } = useFormContext()

  return (
    <div className="space-y-6">
      {/* Summary banner */}
      <div className="flex items-start gap-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-4">
        <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
            Please review your information before submitting
          </p>
          <p className="text-xs text-blue-700 dark:text-blue-300 mt-0.5">
            You can go back to any step to make changes.
          </p>
        </div>
      </div>

      {/* Personal Info */}
      <SectionCard title="Personal Information">
        <dl className="space-y-0.5 divide-y">
          <ReviewRow label="Full Name" value={`${formData.firstName || ""} ${formData.lastName || ""}`.trim()} />
          <ReviewRow label="Email" value={formData.email} />
          <ReviewRow label="Phone" value={formData.phone} />
          <ReviewRow label="Date of Birth" value={formData.dateOfBirth} />
          <ReviewRow label="Gender" value={formData.gender} />
          <ReviewRow label="Nationality" value={formData.nationality} />
        </dl>
      </SectionCard>

      {/* Address */}
      <SectionCard title="Address">
        <dl className="space-y-0.5 divide-y">
          <ReviewRow
            label="Address"
            value={[formData.streetAddress, formData.apartment].filter(Boolean).join(", ")}
          />
          <ReviewRow label="City / State" value={`${formData.city || ""}, ${formData.state || ""}`} />
          <ReviewRow label="Postal Code" value={formData.zipCode} />
          <ReviewRow label="Country" value={formData.country} />
          <ReviewRow label="Same Billing Address" value={formData.isBillingAddressSame} />
        </dl>
      </SectionCard>

      {/* Professional */}
      <SectionCard title="Professional">
        <dl className="space-y-0.5 divide-y">
          <ReviewRow label="Job Title" value={formData.jobTitle} />
          <ReviewRow label="Company" value={formData.company} />
          <ReviewRow label="Industry" value={formData.industry} />
          <ReviewRow label="Education" value={formData.educationLevel} />
          <ReviewRow label="Experience" value={formData.yearsExperience !== undefined ? `${formData.yearsExperience} years` : undefined} />
          <ReviewRow label="Skills" value={formData.skills} />
          <div className="flex items-start justify-between gap-4 py-1.5">
            <dt className="text-sm text-muted-foreground shrink-0 w-40">Salary Range</dt>
            <dd className="text-sm font-medium"><SalaryDisplay range={formData.salaryRange} /></dd>
          </div>
          <ReviewRow label="Remote Work" value={formData.remoteWork} />
          <ReviewRow label="Willing to Relocate" value={formData.willingToRelocate} />
        </dl>
      </SectionCard>

      <Separator />

      {/* Signature & Agreements */}
      <SectionCard
        title="Agreement & Signature"
        description="Please read and accept the terms before submitting."
      >
        <div className="space-y-4">
          <RHFCheckbox
            name="agreeToTerms"
            label="I agree to the Terms and Conditions and understand that my information will be processed according to applicable laws."
            required
          />
          <RHFCheckbox
            name="agreeToPrivacy"
            label="I have read and agree to the Privacy Policy and consent to the collection and use of my personal data."
            required
          />

          <Separator />

          <RHFInput
            name="electronicSignature"
            label="Electronic Signature"
            placeholder="Type your full name as signature"
            helperText="By typing your name, you are electronically signing this form"
            required
          />

          {isSubmitting && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              Submitting your application...
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  )
}
