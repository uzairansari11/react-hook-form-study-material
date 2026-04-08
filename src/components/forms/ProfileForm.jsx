"use client"

/**
 * ProfileForm — the kitchen-sink form with every input type.
 * Uses every RHF component we built.
 */

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { profileSchema, SKILL_OPTIONS, COUNTRY_OPTIONS } from "@/lib/validations/profileForm"
import {
  FormProvider,
  RHFInput,
  RHFTextarea,
  RHFSelect,
  RHFRadioGroup,
  RHFCheckbox,
  RHFSwitch,
  RHFDatePicker,
  RHFCombobox,
  RHFMultiSelect,
  RHFSlider,
  RHFTagInput,
  RHFColorPicker,
  RHFFileUpload,
  RHFRating,
} from "@/components/rhf"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SectionCard } from "@/components/layout/PageWrapper"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Save, User, MapPin, Briefcase, Settings } from "lucide-react"
import { toast } from "sonner"
import { useFormPersist } from "@/hooks/useFormPersist"

const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "non-binary", label: "Non-binary" },
  { value: "prefer-not-to-say", label: "Prefer not to say" },
]

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
]

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "ar", label: "Arabic" },
  { value: "zh", label: "Chinese" },
]

const TIMEZONE_OPTIONS = [
  { value: "America/New_York", label: "Eastern (UTC-5)" },
  { value: "America/Chicago", label: "Central (UTC-6)" },
  { value: "America/Los_Angeles", label: "Pacific (UTC-8)" },
  { value: "Europe/London", label: "London (UTC+0)" },
  { value: "Europe/Paris", label: "Paris (UTC+1)" },
  { value: "Asia/Dubai", label: "Dubai (UTC+4)" },
  { value: "Asia/Karachi", label: "Karachi (UTC+5)" },
  { value: "Asia/Tokyo", label: "Tokyo (UTC+9)" },
]

export function ProfileForm() {
  const methods = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      bio: "",
      gender: "",
      email: "",
      phone: "",
      website: "",
      country: "",
      city: "",
      jobTitle: "",
      company: "",
      yearsExperience: 0,
      skills: [],
      remoteWork: false,
      theme: "system",
      language: "en",
      timezone: "",
      notifications: { email: true, push: false, sms: false },
      availableForHire: false,
    },
    mode: "onTouched",
  })

  const { formState: { isSubmitting, isDirty }, setValue, control } = methods

  // Auto-persist to localStorage
  const { clearPersistedData } = useFormPersist({
    storageKey: "profile_form",
    control,
    setValue,
    ttlMinutes: 60,
    exclude: [], // exclude sensitive fields if needed
  })

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 600))
    console.log("Profile saved:", data)
    toast.success("Profile saved successfully!", {
      description: "Your changes have been applied.",
    })
    clearPersistedData()
  }

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {isDirty && (
            <Badge variant="secondary" className="text-xs">
              Unsaved changes
            </Badge>
          )}
          <Badge variant="outline" className="text-xs">
            Auto-saving to localStorage
          </Badge>
        </div>
        <Button type="submit" disabled={isSubmitting} size="sm" className="gap-2">
          <Save className="h-3.5 w-3.5" />
          {isSubmitting ? "Saving..." : "Save Profile"}
        </Button>
      </div>

      <Tabs defaultValue="personal">
        <TabsList className="w-full mb-6">
          <TabsTrigger value="personal" className="flex-1 gap-1.5">
            <User className="h-3.5 w-3.5" /> Personal
          </TabsTrigger>
          <TabsTrigger value="location" className="flex-1 gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> Location
          </TabsTrigger>
          <TabsTrigger value="professional" className="flex-1 gap-1.5">
            <Briefcase className="h-3.5 w-3.5" /> Professional
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex-1 gap-1.5">
            <Settings className="h-3.5 w-3.5" /> Settings
          </TabsTrigger>
        </TabsList>

        {/* ─── Personal Tab ──────────────────────────────────────── */}
        <TabsContent value="personal" className="space-y-6">
          <SectionCard title="Profile Photo">
            <RHFFileUpload
              name="avatar"
              label="Upload Photo"
              accept="image/*"
              maxSizeMB={2}
              helperText="PNG, JPG or WebP • Max 2MB"
            />
          </SectionCard>

          <SectionCard title="Basic Information">
            <div className="grid gap-4 sm:grid-cols-2">
              <RHFInput name="firstName" label="First Name" placeholder="John" required />
              <RHFInput name="lastName" label="Last Name" placeholder="Doe" required />
            </div>

            <div className="mt-4">
              <RHFTextarea
                name="bio"
                label="Bio"
                placeholder="Tell us about yourself..."
                maxLength={300}
                showCount
                helperText="A short bio that appears on your public profile"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 mt-4">
              <RHFDatePicker
                name="birthDate"
                label="Date of Birth"
                maxDate={new Date()}
                required
              />
              <div>
                <RHFRating
                  name="profileCompleteness"
                  label="Profile Completeness (self-rated)"
                  labels={["Poor", "Fair", "Good", "Very Good", "Excellent"]}
                />
              </div>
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

          <SectionCard title="Contact Information">
            <div className="grid gap-4 sm:grid-cols-2">
              <RHFInput name="email" label="Email" type="email" required />
              <RHFInput name="phone" label="Phone" type="tel" placeholder="+1 555 0100" />
            </div>
            <div className="mt-4">
              <RHFInput
                name="website"
                label="Website / Portfolio"
                type="url"
                placeholder="https://yoursite.com"
              />
            </div>
          </SectionCard>
        </TabsContent>

        {/* ─── Location Tab ──────────────────────────────────────── */}
        <TabsContent value="location" className="space-y-6">
          <SectionCard title="Location">
            <div className="grid gap-4 sm:grid-cols-2">
              <RHFCombobox
                name="country"
                label="Country"
                options={COUNTRY_OPTIONS}
                placeholder="Select country"
                searchPlaceholder="Search countries..."
                required
              />
              <RHFInput name="city" label="City" placeholder="New York" required />
            </div>
          </SectionCard>
        </TabsContent>

        {/* ─── Professional Tab ─────────────────────────────────── */}
        <TabsContent value="professional" className="space-y-6">
          <SectionCard title="Current Role">
            <div className="grid gap-4 sm:grid-cols-2">
              <RHFInput name="jobTitle" label="Job Title" placeholder="Senior Engineer" required />
              <RHFInput name="company" label="Company" placeholder="Acme Corp" />
            </div>
            <div className="mt-4">
              <RHFSlider
                name="yearsExperience"
                label="Years of Experience"
                min={0}
                max={30}
                step={1}
                suffix=" yrs"
              />
            </div>
          </SectionCard>

          <SectionCard title="Skills">
            <RHFMultiSelect
              name="skills"
              label="Technical Skills"
              options={SKILL_OPTIONS}
              placeholder="Add skills..."
              max={8}
              required
            />
          </SectionCard>

          <SectionCard title="Work Preferences">
            <RHFSwitch
              name="remoteWork"
              label="Open to Remote Work"
              helperText="Show this on your public profile"
            />
            <div className="mt-4">
              <RHFSwitch
                name="availableForHire"
                label="Available for Hire"
                helperText="Signal to recruiters you are open to opportunities"
              />
            </div>
          </SectionCard>
        </TabsContent>

        {/* ─── Settings Tab ─────────────────────────────────────── */}
        <TabsContent value="settings" className="space-y-6">
          <SectionCard title="Display Settings">
            <div className="grid gap-4 sm:grid-cols-3">
              <RHFSelect name="theme" label="Theme" options={THEME_OPTIONS} />
              <RHFSelect name="language" label="Language" options={LANGUAGE_OPTIONS} />
              <RHFCombobox
                name="timezone"
                label="Timezone"
                options={TIMEZONE_OPTIONS}
                placeholder="Select timezone"
                searchPlaceholder="Search timezones..."
              />
            </div>
          </SectionCard>

          <SectionCard title="Notifications">
            <div className="space-y-4">
              <RHFSwitch
                name="notifications.email"
                label="Email notifications"
                helperText="Receive updates via email"
              />
              <Separator />
              <RHFSwitch
                name="notifications.push"
                label="Push notifications"
                helperText="Browser push notifications"
              />
              <Separator />
              <RHFSwitch
                name="notifications.sms"
                label="SMS notifications"
                helperText="Text message alerts"
              />
            </div>
          </SectionCard>

          <SectionCard title="Brand Color">
            <RHFColorPicker
              name="brandColor"
              label="Profile Accent Color"
              helperText="Used to personalize your profile page"
            />
          </SectionCard>
        </TabsContent>
      </Tabs>

      <div className="mt-6 flex justify-end">
        <Button type="submit" disabled={isSubmitting} className="gap-2">
          <Save className="h-4 w-4" />
          {isSubmitting ? "Saving..." : "Save Profile"}
        </Button>
      </div>
    </FormProvider>
  )
}
