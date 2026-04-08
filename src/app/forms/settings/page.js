"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { PageWrapper, PageHeader, SectionCard, ConceptBox } from "@/components/layout/PageWrapper"
import {
  FormProvider,
  RHFSwitch,
  RHFSelect,
  RHFRadioGroup,
  RHFCheckboxGroup,
  RHFColorPicker,
  RHFOTPInput,
  RHFSlider,
} from "@/components/rhf"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import { Save, Bell, Shield, Palette, Eye, Lock } from "lucide-react"
import { useFormPersist } from "@/hooks/useFormPersist"

const settingsSchema = z.object({
  // Notifications
  emailNotifications: z.boolean().default(true),
  pushNotifications: z.boolean().default(false),
  smsNotifications: z.boolean().default(false),
  marketingEmails: z.boolean().default(false),
  notificationFrequency: z.enum(["realtime", "hourly", "daily", "weekly"]).default("daily"),
  notificationChannels: z.array(z.string()).optional(),

  // Appearance
  theme: z.enum(["light", "dark", "system"]).default("system"),
  fontSize: z.number().min(12).max(24).default(16),
  accentColor: z.string().default("#3b82f6"),

  // Privacy
  profilePublic: z.boolean().default(true),
  showOnlineStatus: z.boolean().default(true),
  allowIndexing: z.boolean().default(false),
  twoFactorEnabled: z.boolean().default(false),

  // Security
  sessionTimeout: z.enum(["30m", "1h", "4h", "24h", "never"]).default("4h"),
  loginAlerts: z.boolean().default(true),
})

const NOTIFICATION_CHANNELS = [
  { value: "email", label: "Email" },
  { value: "push", label: "Browser Push" },
  { value: "sms", label: "SMS" },
  { value: "slack", label: "Slack" },
  { value: "teams", label: "Microsoft Teams" },
]

const FREQUENCY_OPTIONS = [
  { value: "realtime", label: "Real-time", description: "As soon as events happen" },
  { value: "hourly", label: "Hourly digest" },
  { value: "daily", label: "Daily digest" },
  { value: "weekly", label: "Weekly summary" },
]

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System (auto)" },
]

const SESSION_OPTIONS = [
  { value: "30m", label: "30 minutes" },
  { value: "1h", label: "1 hour" },
  { value: "4h", label: "4 hours" },
  { value: "24h", label: "24 hours" },
  { value: "never", label: "Never expire" },
]

export default function SettingsPage() {
  const methods = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      emailNotifications: true,
      pushNotifications: false,
      smsNotifications: false,
      marketingEmails: false,
      notificationFrequency: "daily",
      notificationChannels: ["email"],
      theme: "system",
      fontSize: 16,
      accentColor: "#3b82f6",
      profilePublic: true,
      showOnlineStatus: true,
      allowIndexing: false,
      twoFactorEnabled: false,
      sessionTimeout: "4h",
      loginAlerts: true,
    },
    mode: "onChange",
  })

  const { formState: { isSubmitting, isDirty }, control, setValue } = methods

  const { clearPersistedData } = useFormPersist({
    storageKey: "settings_form",
    control,
    setValue,
    ttlMinutes: 120,
  })

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 500))
    console.log("Settings saved:", data)
    clearPersistedData()
    toast.success("Settings saved", { description: "Your preferences have been updated." })
  }

  return (
    <PageWrapper>
      <PageHeader
        title="Settings"
        badge="UX Patterns"
        description="Grouped preferences with switches, selects, sliders, and color pickers. Auto-persists to localStorage."
      />

      <FormProvider methods={methods} onSubmit={onSubmit}>
        <div className="flex items-center justify-between mb-4">
          {isDirty && <Badge variant="secondary">Unsaved changes</Badge>}
          <Button type="submit" disabled={isSubmitting} className="gap-2 ml-auto">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>

        {/* Notifications */}
        <SectionCard
          className="mb-6"
          title={
            <span className="flex items-center gap-2">
              <Bell className="h-4 w-4" /> Notifications
            </span>
          }
          description="Control how and when you receive updates."
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <RHFSwitch name="emailNotifications" label="Email Notifications" helperText="Updates via email" />
              <RHFSwitch name="pushNotifications" label="Push Notifications" helperText="Browser notifications" />
              <RHFSwitch name="smsNotifications" label="SMS Notifications" helperText="Text messages" />
              <RHFSwitch name="marketingEmails" label="Marketing Emails" helperText="Promotions & news" />
            </div>
            <Separator />
            <RHFRadioGroup
              name="notificationFrequency"
              label="Digest Frequency"
              options={FREQUENCY_OPTIONS}
            />
            <Separator />
            <RHFCheckboxGroup
              name="notificationChannels"
              label="Active Channels"
              options={NOTIFICATION_CHANNELS}
              columns={3}
            />
          </div>
        </SectionCard>

        {/* Appearance */}
        <SectionCard
          className="mb-6"
          title={
            <span className="flex items-center gap-2">
              <Palette className="h-4 w-4" /> Appearance
            </span>
          }
        >
          <div className="space-y-6">
            <RHFSelect name="theme" label="Color Theme" options={THEME_OPTIONS} />
            <RHFSlider
              name="fontSize"
              label="Font Size"
              min={12}
              max={24}
              step={1}
              suffix="px"
              helperText="Base font size for the interface"
            />
            <RHFColorPicker name="accentColor" label="Accent Color" />
          </div>
        </SectionCard>

        {/* Privacy */}
        <SectionCard
          className="mb-6"
          title={
            <span className="flex items-center gap-2">
              <Eye className="h-4 w-4" /> Privacy
            </span>
          }
        >
          <div className="space-y-4">
            <RHFSwitch name="profilePublic" label="Public Profile" helperText="Visible to search engines and other users" />
            <Separator />
            <RHFSwitch name="showOnlineStatus" label="Show Online Status" helperText="Let others see when you are online" />
            <Separator />
            <RHFSwitch name="allowIndexing" label="Allow Search Engine Indexing" helperText="Your profile may appear in search results" />
          </div>
        </SectionCard>

        {/* Security */}
        <SectionCard
          className="mb-6"
          title={
            <span className="flex items-center gap-2">
              <Lock className="h-4 w-4" /> Security
            </span>
          }
        >
          <div className="space-y-6">
            <RHFSwitch
              name="twoFactorEnabled"
              label="Two-Factor Authentication"
              helperText="Add an extra layer of security to your account"
            />

            <div>
              <p className="text-sm font-medium mb-2">Verify with OTP</p>
              <RHFOTPInput
                name="verificationCode"
                label="Enter 6-digit code"
                length={6}
                helperText="Enter the code from your authenticator app"
              />
            </div>

            <Separator />

            <RHFSelect
              name="sessionTimeout"
              label="Session Timeout"
              options={SESSION_OPTIONS}
              helperText="Automatically log out after inactivity"
            />
            <RHFSwitch
              name="loginAlerts"
              label="Login Alerts"
              helperText="Get notified of new logins to your account"
            />
          </div>
        </SectionCard>

        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting} className="gap-2">
            <Save className="h-4 w-4" />
            {isSubmitting ? "Saving..." : "Save All Settings"}
          </Button>
        </div>
      </FormProvider>
    </PageWrapper>
  )
}
