import { PageWrapper, PageHeader, ConceptBox, SectionCard } from "@/components/layout/PageWrapper"
import { MultiStepForm } from "@/components/forms/multistep/MultiStepForm"

export default function MultiStepPage() {
  return (
    <PageWrapper>
      <PageHeader
        title="Multi-Step Job Application"
        badge="Complex"
        description="5-step form with per-step Zod validation, step navigation, completion tracking, and full localStorage persistence."
      />

      <div className="space-y-6 mb-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <ConceptBox title="Per-Step Validation Strategy">
            Each step uses its own Zod schema. When you press Next, only the current step&apos;s
            fields are validated via methods.trigger(). Accumulated data is merged into a single
            object across all steps, so the final submit has everything.
          </ConceptBox>

          <ConceptBox title="localStorage Persistence">
            useMultiStepPersist stores &#123; step, formData &#125; to localStorage after every
            successful Next. On page reload, the user resumes from exactly where they left off.
            Data has a 4-hour TTL — expired data is automatically cleared.
          </ConceptBox>

          <ConceptBox title="Step Navigation">
            Completed steps are tracked in a Set. Users can click any completed step to jump back
            (non-destructively — current step values are saved before navigation).
            Forward navigation requires validation.
          </ConceptBox>

          <ConceptBox title="Conditional Fields">
            Step 2 (Address) uses useWatch to show/hide the billing address section based on
            isBillingAddressSame. Step 3 uses useWatch for conditional endYear display.
          </ConceptBox>
        </div>
      </div>

      <MultiStepForm />
    </PageWrapper>
  )
}
