"use client"

import { RHFInput, RHFCombobox, RHFCheckbox } from "@/components/rhf"
import { SectionCard } from "@/components/layout/PageWrapper"
import { useFormContext, useWatch } from "react-hook-form"
import { MapPin } from "lucide-react"

const COUNTRY_OPTIONS = [
  { value: "us", label: "United States" },
  { value: "gb", label: "United Kingdom" },
  { value: "ca", label: "Canada" },
  { value: "au", label: "Australia" },
  { value: "de", label: "Germany" },
  { value: "fr", label: "France" },
  { value: "jp", label: "Japan" },
  { value: "in", label: "India" },
  { value: "br", label: "Brazil" },
  { value: "pk", label: "Pakistan" },
]

export function Step2Address() {
  const { control } = useFormContext()
  const isBillingSame = useWatch({ control, name: "isBillingAddressSame" })

  return (
    <div className="space-y-6">
      <SectionCard title="Residential Address" description="Your current home address.">
        <div className="space-y-4">
          <RHFInput
            name="streetAddress"
            label="Street Address"
            placeholder="123 Main Street"
            required
            startAdornment={<MapPin className="h-4 w-4" />}
          />
          <RHFInput
            name="apartment"
            label="Apartment / Suite / Unit"
            placeholder="Apt 4B (optional)"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <RHFInput name="city" label="City" placeholder="New York" required />
            <RHFInput name="state" label="State / Province" placeholder="NY" required />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <RHFInput
              name="zipCode"
              label="Postal Code"
              placeholder="10001"
              required
            />
            <RHFCombobox
              name="country"
              label="Country"
              options={COUNTRY_OPTIONS}
              placeholder="Select country"
              searchPlaceholder="Search countries..."
              required
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Billing Address">
        <RHFCheckbox
          name="isBillingAddressSame"
          label="My billing address is the same as my residential address"
          helperText="Uncheck if you want to specify a different billing address"
        />

        {/* This is a great example of conditional rendering driven by form state! */}
        {!isBillingSame && (
          <div className="mt-4 space-y-4 p-4 bg-muted/30 rounded-lg border border-dashed">
            <p className="text-sm font-medium text-muted-foreground">Billing Address</p>
            <RHFInput
              name="billingStreetAddress"
              label="Billing Street Address"
              placeholder="456 Business Ave"
              required={!isBillingSame}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <RHFInput name="billingCity" label="Billing City" placeholder="Chicago" />
              <RHFInput name="billingState" label="Billing State" placeholder="IL" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <RHFInput name="billingZipCode" label="Billing Postal Code" placeholder="60601" />
              <RHFCombobox
                name="billingCountry"
                label="Billing Country"
                options={COUNTRY_OPTIONS}
                placeholder="Select country"
              />
            </div>
          </div>
        )}
      </SectionCard>
    </div>
  )
}
