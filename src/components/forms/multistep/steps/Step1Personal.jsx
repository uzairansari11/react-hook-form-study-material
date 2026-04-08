"use client"

import {
  RHFInput,
  RHFRadioGroup,
  RHFDatePicker,
  RHFCombobox,
} from "@/components/rhf"
import { SectionCard } from "@/components/layout/PageWrapper"
import { User, Phone, Mail, Flag } from "lucide-react"

const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "non-binary", label: "Non-binary" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
]

const NATIONALITY_OPTIONS = [
  { value: "american", label: "American" },
  { value: "british", label: "British" },
  { value: "canadian", label: "Canadian" },
  { value: "australian", label: "Australian" },
  { value: "german", label: "German" },
  { value: "french", label: "French" },
  { value: "japanese", label: "Japanese" },
  { value: "indian", label: "Indian" },
  { value: "brazilian", label: "Brazilian" },
  { value: "pakistani", label: "Pakistani" },
  { value: "other", label: "Other" },
]

export function Step1Personal() {
  const today = new Date()
  const minBirthDate = new Date(today.getFullYear() - 100, 0, 1)
  const maxBirthDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate())

  return (
    <div className="space-y-6">
      <SectionCard title="Basic Details" description="Tell us your name and contact information.">
        <div className="grid gap-4 sm:grid-cols-2">
          <RHFInput
            name="firstName"
            label="First Name"
            placeholder="John"
            required
            startAdornment={<User className="h-4 w-4" />}
          />
          <RHFInput
            name="lastName"
            label="Last Name"
            placeholder="Doe"
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 mt-4">
          <RHFInput
            name="email"
            label="Email Address"
            type="email"
            placeholder="john@example.com"
            required
            startAdornment={<Mail className="h-4 w-4" />}
          />
          <RHFInput
            name="phone"
            label="Phone Number"
            type="tel"
            placeholder="+1 234 567 8900"
            startAdornment={<Phone className="h-4 w-4" />}
            helperText="Include country code"
          />
        </div>
      </SectionCard>

      <SectionCard title="Personal Details" description="Your date of birth, gender, and nationality.">
        <div className="grid gap-4 sm:grid-cols-2">
          <RHFDatePicker
            name="dateOfBirth"
            label="Date of Birth"
            required
            maxDate={maxBirthDate}
            minDate={minBirthDate}
            placeholder="Select your birth date"
          />
          <RHFCombobox
            name="nationality"
            label="Nationality"
            options={NATIONALITY_OPTIONS}
            placeholder="Select nationality"
            searchPlaceholder="Search nationality..."
            required
            startAdornment={<Flag className="h-4 w-4" />}
          />
        </div>

        <div className="mt-4">
          <RHFRadioGroup
            name="gender"
            label="Gender"
            options={GENDER_OPTIONS}
            orientation="horizontal"
            required
          />
        </div>
      </SectionCard>
    </div>
  )
}
