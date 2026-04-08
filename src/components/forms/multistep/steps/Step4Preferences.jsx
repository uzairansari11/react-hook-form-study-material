"use client"

import {
  RHFSelect,
  RHFSwitch,
  RHFDatePicker,
  RHFDateRangePicker,
} from "@/components/rhf"
import { SectionCard } from "@/components/layout/PageWrapper"
import { Separator } from "@/components/ui/separator"

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System (auto)" },
]

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "de", label: "German" },
  { value: "ar", label: "Arabic" },
  { value: "zh", label: "Chinese (Simplified)" },
]

const NEWSLETTER_OPTIONS = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "never", label: "Never" },
]

export function Step4Preferences() {
  const today = new Date()
  const nextYear = new Date(today.getFullYear() + 1, 11, 31)

  return (
    <div className="space-y-6">
      <SectionCard title="App Preferences" description="Customize your experience.">
        <div className="grid gap-4 sm:grid-cols-2">
          <RHFSelect
            name="theme"
            label="Theme"
            options={THEME_OPTIONS}
          />
          <RHFSelect
            name="language"
            label="Language"
            options={LANGUAGE_OPTIONS}
          />
          <RHFSelect
            name="newsletterFrequency"
            label="Newsletter Frequency"
            options={NEWSLETTER_OPTIONS}
          />
        </div>
      </SectionCard>

      <SectionCard title="Notification Preferences" description="Control how you want to be notified.">
        <div className="space-y-4">
          <RHFSwitch
            name="notifications.email"
            label="Email Notifications"
            helperText="Receive updates via email"
          />
          <Separator />
          <RHFSwitch
            name="notifications.push"
            label="Push Notifications"
            helperText="Receive browser push notifications"
          />
          <Separator />
          <RHFSwitch
            name="notifications.sms"
            label="SMS Notifications"
            helperText="Receive updates via text message"
          />
          <Separator />
          <RHFSwitch
            name="notifications.marketing"
            label="Marketing Emails"
            helperText="Receive product updates and promotions"
          />
        </div>
      </SectionCard>

      <SectionCard title="Privacy Settings" description="Control your profile visibility.">
        <div className="space-y-4">
          <RHFSwitch
            name="privacySettings.profilePublic"
            label="Public Profile"
            helperText="Make your profile visible to recruiters"
          />
          <Separator />
          <RHFSwitch
            name="privacySettings.showEmail"
            label="Show Email on Profile"
            helperText="Display your email publicly"
          />
          <Separator />
          <RHFSwitch
            name="privacySettings.showPhone"
            label="Show Phone on Profile"
            helperText="Display your phone number publicly"
          />
        </div>
      </SectionCard>

      <SectionCard title="Availability" description="When are you available to start?">
        <div className="grid gap-4 sm:grid-cols-2">
          <RHFDatePicker
            name="startDate"
            label="Earliest Start Date"
            placeholder="Pick a start date"
            minDate={today}
            maxDate={nextYear}
          />
          <RHFDateRangePicker
            name="interviewDateRange"
            label="Available for Interviews"
            minDate={today}
          />
        </div>
      </SectionCard>
    </div>
  )
}
