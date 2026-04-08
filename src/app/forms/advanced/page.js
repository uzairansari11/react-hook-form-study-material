import { PageWrapper, PageHeader, SectionCard, ConceptBox, CodeBlock } from "@/components/layout/PageWrapper"
import { AdvancedForm } from "@/components/forms/AdvancedForm"

export default function AdvancedPage() {
  return (
    <PageWrapper>
      <PageHeader
        title="Advanced RHF Features"
        badge="Intermediate"
        description="Dynamic arrays, live watchers, programmatic control, and conditional fields."
      />

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <ConceptBox title="useFieldArray">
            Manages arrays of form objects (e.g., work experience, addresses, items).
            Provides append, prepend, remove, swap, move, insert operations.
            Always use field.id as key — never the index!
          </ConceptBox>

          <ConceptBox title="useWatch">
            Subscribes a component to a specific field&apos;s changes without re-rendering
            the whole form. Ideal for live previews and conditional rendering in child components.
          </ConceptBox>

          <ConceptBox title="setValue">
            Programmatically sets a field value. Use it for autofill, reset specific fields,
            or sync fields. Pass shouldDirty:true to mark the field as modified.
          </ConceptBox>

          <ConceptBox title="Conditional Fields">
            Watch a field and conditionally mount/unmount other fields.
            When a field unmounts, by default RHF keeps its value.
            Set shouldUnregister: true to auto-remove it from the form state.
          </ConceptBox>
        </div>

        <SectionCard
          title="Live Demo"
          description="Try autofill, add/remove experience entries, toggle hasExperience, watch the salary preview"
        >
          <AdvancedForm />
        </SectionCard>

        <SectionCard title="useFieldArray Pattern">
          <CodeBlock code={`const { fields, append, remove } = useFieldArray({
  control,
  name: "experience",
})

// Render items using field.id as key (never index!)
{fields.map((field, index) => (
  <div key={field.id}>
    <RHFInput name={\`experience.\${index}.company\`} label="Company" />
    <Button onClick={() => remove(index)}>Remove</Button>
  </div>
))}

// Add new item
<Button onClick={() => append({ company: "", role: "" })}>
  Add Experience
</Button>`} />
        </SectionCard>

        <SectionCard title="useWatch in Child Component">
          <CodeBlock code={`// Child component subscribes to specific fields only
function SalaryPreview({ control }) {
  const [salary, currency] = useWatch({
    control,
    name: ["targetSalary", "currency"],
  })

  // This component re-renders ONLY when salary or currency changes
  // Parent form does NOT re-render
  if (!salary) return null
  return <p>Preview: {formatCurrency(salary, currency)}</p>
}`} />
        </SectionCard>

        <SectionCard title="Conditional Field with useWatch">
          <CodeBlock code={`// Shows endYear only when current === false
function ExperienceItem({ index, control }) {
  const isCurrent = useWatch({
    control,
    name: \`experience.\${index}.current\`
  })

  return (
    <>
      <RHFSwitch name={\`experience.\${index}.current\`} label="Current Job" />
      {!isCurrent && (
        <RHFInput name={\`experience.\${index}.endYear\`} label="End Year" />
      )}
    </>
  )
}`} />
        </SectionCard>
      </div>
    </PageWrapper>
  )
}
