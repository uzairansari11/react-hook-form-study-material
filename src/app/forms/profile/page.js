import { PageWrapper, PageHeader, ConceptBox } from "@/components/layout/PageWrapper"
import { ProfileForm } from "@/components/forms/ProfileForm"

export default function ProfilePage() {
  return (
    <PageWrapper>
      <PageHeader
        title="Profile Form"
        badge="All Input Types"
        description="Every custom RHF component in action. This form also auto-persists to localStorage using a custom hook."
      />

      <div className="space-y-6">
        <ConceptBox title="useFormPersist — Auto-save to localStorage">
          The custom useFormPersist hook uses useWatch internally to subscribe to all field changes
          and automatically saves to localStorage. On mount, it restores any previously saved data.
          Excludes sensitive fields, supports TTL, and clears on successful submit.
        </ConceptBox>

        <ProfileForm />
      </div>
    </PageWrapper>
  )
}
