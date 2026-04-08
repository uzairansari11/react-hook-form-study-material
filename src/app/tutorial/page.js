"use client"

import { useState } from "react"
import { PageWrapper, PageHeader } from "@/components/layout/PageWrapper"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  InteractiveCodeBlock,
  Collapsible,
  ApiCard,
  PropTable,
  ConceptHighlight,
  SectionNav,
} from "@/components/tutorial/InteractiveCode"
import { BookOpen, Zap, Code2, Layers, Shield, AlertCircle } from "lucide-react"

// ─── Shared text helpers ──────────────────────────────────────────────────────
function H2({ id, children, icon: Icon }) {
  return (
    <h2 id={id} className="flex items-center gap-2.5 text-xl font-bold mt-12 mb-5 scroll-mt-8 pb-2 border-b border-border">
      {Icon && <Icon className="h-5 w-5 text-primary" />}
      {children}
    </h2>
  )
}
function H3({ children }) {
  return <h3 className="text-base font-semibold mt-6 mb-3 text-primary">{children}</h3>
}
function P({ children }) {
  return <p className="text-sm text-muted-foreground leading-relaxed mb-3">{children}</p>
}
function IL({ children }) {
  return <code className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">{children}</code>
}

// ─── Section list for sidebar nav ────────────────────────────────────────────
const SECTIONS = [
  { id: "why", label: "1. Why React Hook Form?" },
  { id: "architecture", label: "2. Architecture" },
  { id: "useform", label: "3. useForm — All Options" },
  { id: "formstate", label: "4. formState Reference" },
  { id: "register", label: "5. register()" },
  { id: "controller", label: "6. Controller" },
  { id: "formcontext", label: "7. FormProvider & Context" },
  { id: "validation", label: "8. Zod Validation" },
  { id: "watch", label: "9. watch & useWatch" },
  { id: "setvalue", label: "10. setValue, getValues" },
  { id: "seterror", label: "11. setError, trigger" },
  { id: "fieldarray", label: "12. useFieldArray" },
  { id: "multistep", label: "13. Multi-Step Forms" },
  { id: "persistence", label: "14. localStorage" },
  { id: "modes", label: "15. Validation Modes" },
  { id: "performance", label: "16. Performance" },
  { id: "patterns", label: "17. Production Patterns" },
  { id: "errors", label: "18. API Error Handling" },
  { id: "accessibility", label: "19. Accessibility" },
  { id: "pitfalls", label: "20. Pitfalls & Gotchas" },
]

export default function TutorialPage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
        <div className="flex gap-8">
          {/* ── Sidebar TOC ── */}
          <aside className="hidden xl:block w-52 shrink-0">
            <div className="sticky top-6">
              <SectionNav sections={SECTIONS} />
            </div>
          </aside>

          {/* ── Main content ── */}
          <main className="flex-1 min-w-0 max-w-3xl">
            <div className="mb-8 space-y-3">
              <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                Interactive Tutorial Guide
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight">
                React Hook Form
                <span className="text-primary"> — Complete Guide</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Every method, hook, prop, and pattern. Full theory with interactive code examples.
                Click any section to expand, copy code with one click.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {["20 topics", "60+ code examples", "Copy-ready snippets", "All RHF APIs"].map(t => (
                  <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
                ))}
              </div>
            </div>

            <Separator className="mb-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 1. WHY */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="why" icon={Zap}>1. Why React Hook Form?</H2>

            <P>
              Building forms sounds simple until you add validation, async submission, error states,
              loading spinners, nested data, and reset behaviour. Naive controlled approaches
              (useState per field) re-render the component on every keystroke — making large forms sluggish.
            </P>

            <div className="grid sm:grid-cols-3 gap-3 my-4">
              {[
                { lib: "useState only", color: "danger", note: "Full control but massive boilerplate. Re-renders on every keystroke." },
                { lib: "Formik", color: "warning", note: "Controlled inputs, re-renders on every change, larger bundle." },
                { lib: "React Hook Form", color: "success", note: "Uncontrolled by default, minimal re-renders, 9KB bundle." },
              ].map(({ lib, color, note }) => (
                <ConceptHighlight key={lib} title={lib} type={color}>
                  {note}
                </ConceptHighlight>
              ))}
            </div>

            <ConceptHighlight title="The Core Insight" type="info">
              RHF uses <IL>refs</IL> to access input values directly from the DOM instead of React state.
              React state only updates when validation runs or the form submits. Zero re-renders during typing.
              A 1000-field form performs the same as a 5-field form.
            </ConceptHighlight>

            <InteractiveCodeBlock label="Controlled vs Uncontrolled" code={`// ❌ Controlled — React re-renders on EVERY keystroke
const [email, setEmail] = useState("")
<input value={email} onChange={e => setEmail(e.target.value)} />

// ✅ Uncontrolled (RHF default) — React only re-renders on validation
const { register } = useForm()
<input {...register("email")} />
// DOM manages value; React state only updates when validation fires`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 2. ARCHITECTURE */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="architecture" icon={Layers}>2. Architecture & How It Works</H2>

            <P>When you call useForm(), RHF creates an internal store (not React state) containing field values via refs, errors per field, dirty/touched states per field, and form-level metadata.</P>

            <Collapsible title="Form Submission Lifecycle" defaultOpen={true} badge="Core" badgeVariant="default">
              <InteractiveCodeBlock code={`// Lifecycle of a form submission:
//
// 1. User fills inputs
//    → DOM manages value via ref (no React state update)
//
// 2. Validation trigger fires (based on mode: onBlur, onChange, etc.)
//    → RHF reads values from refs
//    → Runs zodResolver / built-in rules
//    → If errors exist → sets errors in React state → re-render
//
// 3. User submits
//    → handleSubmit reads ALL values
//    → Runs full validation
//    → If valid   → calls onValid(data) with typed, validated object
//    → If invalid → calls onInvalid(errors), shows errors
//
// For third-party components (no DOM ref):
// Controller uses onChange callbacks instead of refs`} />
            </Collapsible>

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 3. useForm */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="useform" icon={Code2}>3. useForm — All Options</H2>

            <P>The entry point. Call it once per form and destructure what you need.</P>

            <Collapsible title="useForm Options (Configuration)" defaultOpen={true}>
              <PropTable rows={[
                ["resolver", "Resolver", "undefined", "Zod, Yup, Joi, or custom adapter. zodResolver(schema) is the recommended choice."],
                ["defaultValues", "object | async fn", "{}", "Initial values. Critical for isDirty diff and reset target. Can be an async function!"],
                ["mode", "onSubmit|onBlur|onChange|onTouched|all", "onSubmit", "When validation first fires — see section 15 for full comparison table."],
                ["reValidateMode", "onChange|onBlur|onSubmit", "onChange", "When RE-validation fires after an error was already shown."],
                ["shouldUnregister", "boolean", "false", "Remove field value from state when input unmounts. Set true for conditional fields."],
                ["shouldFocusError", "boolean", "true", "Auto-focus the first invalid field on form submit."],
                ["criteriaMode", "firstError|all", "firstError", "all collects EVERY validation error per field, not just the first."],
                ["delayError", "number (ms)", "undefined", "Debounces error display. Prevents flicker on fast typing."],
                ["values", "object", "undefined", "Externally controlled form values. Form re-renders when this prop changes."],
                ["context", "object", "undefined", "Context object passed to your resolver — useful for async/conditional validation."],
                ["disabled", "boolean", "false", "Disables all registered fields."],
              ]} />
            </Collapsible>

            <Collapsible title="useForm Returned Methods & State">
              <PropTable rows={[
                ["register", "(name, rules?) → props", "—", "Connects native inputs. Returns { ref, name, onChange, onBlur }."],
                ["control", "Control", "—", "Pass to Controller, useWatch, useFieldArray, useFormState."],
                ["handleSubmit", "(onValid, onInvalid?) → handler", "—", "Validates form then calls your handler. Use as form onSubmit."],
                ["formState", "FormState", "—", "Proxy object with all form metadata. Destructure before using!"],
                ["watch", "(name?) → value", "—", "Subscribe to field changes. Causes parent component re-render."],
                ["getValues", "(name?) → value", "—", "Read value without subscribing. No re-render. Use in handlers."],
                ["getFieldState", "(name) → FieldState", "—", "Get isDirty, isTouched, invalid, error for one specific field."],
                ["setValue", "(name, value, opts?) → void", "—", "Programmatically set a field value with optional side-effects."],
                ["resetField", "(name, opts?) → void", "—", "Reset a single field to its defaultValue."],
                ["reset", "(values?, opts?) → void", "—", "Reset entire form. Without args → resets to defaultValues."],
                ["trigger", "(name?) → Promise<boolean>", "—", "Manually run validation. Returns true if valid."],
                ["setError", "(name, error, opts?) → void", "—", "Manually inject an error (e.g., from server response)."],
                ["clearErrors", "(name?) → void", "—", "Clear errors on a field or all fields."],
                ["setFocus", "(name, opts?) → void", "—", "Programmatically focus a registered field."],
                ["unregister", "(name) → void", "—", "Remove a field from form state entirely."],
              ]} />
            </Collapsible>

            <InteractiveCodeBlock label="useForm — full destructure" code={`const {
  // Input connection
  register, control,

  // Submission
  handleSubmit,

  // State (proxy — destructure before using!)
  formState: { isDirty, isSubmitting, isValid, errors, dirtyFields, touchedFields },

  // Reactive reads (cause re-renders)
  watch,

  // Non-reactive reads (no re-render)
  getValues, getFieldState,

  // Programmatic control
  setValue, resetField, reset,
  trigger, setError, clearErrors, setFocus,
  unregister,
} = useForm({
  resolver: zodResolver(mySchema),
  defaultValues: { email: "", name: "", newsletter: false },
  mode: "onTouched",
  reValidateMode: "onChange",
})`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 4. formState */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="formstate">4. formState — Complete Reference</H2>

            <ConceptHighlight title="Proxy Subscription" type="warning">
              formState uses a JavaScript Proxy. Only the properties you destructure are subscribed to.
              Always destructure BEFORE returning JSX — never pass the whole formState object as a prop.
            </ConceptHighlight>

            <Collapsible title="formState Properties" defaultOpen={true}>
              <PropTable rows={[
                ["isDirty", "boolean", "false", "True if ANY field value differs from defaultValues. Use to enable/disable Save button."],
                ["dirtyFields", "{ [name]: boolean }", "{}", "Per-field dirty map. Only keys of modified fields are present."],
                ["touchedFields", "{ [name]: boolean }", "{}", "Per-field touched map. Set after a field's onBlur fires."],
                ["defaultValues", "object", "—", "The resolved defaultValues (may be async-resolved at runtime)."],
                ["isSubmitted", "boolean", "false", "True after ANY submit attempt (success or failure)."],
                ["isSubmitSuccessful", "boolean", "false", "True only after a completely successful submit."],
                ["isSubmitting", "boolean", "false", "True while handleSubmit's async function is still running."],
                ["submitCount", "number", "0", "Total number of submit attempts. Reset by reset()."],
                ["isLoading", "boolean", "false", "True when defaultValues is an async function and still pending."],
                ["isValid", "boolean", "false", "True when there are no errors. Only updates after validation fires."],
                ["isValidating", "boolean", "false", "True while async validation (resolver or validate fn) is running."],
                ["errors", "{ [name]: FieldError }", "{}", "errors.fieldName.message is the string to display."],
              ]} />
            </Collapsible>

            <InteractiveCodeBlock label="formState usage patterns" code={`// ✅ Always destructure (proxy subscription activates on access)
const {
  formState: { isDirty, isSubmitting, isValid, errors, isSubmitSuccessful }
} = methods

// ❌ WRONG — passing whole formState loses subscriptions
const { formState } = methods
someChild({ formState }) // formState.isDirty won't trigger re-renders

// ── Smart submit button ─────────────────────────────────
<Button
  type="submit"
  disabled={isSubmitting || !isDirty}
  className="gap-2"
>
  {isSubmitting ? (
    <><Spinner /> Saving...</>
  ) : (
    "Save Changes"
  )}
</Button>

// ── Error display ───────────────────────────────────────
{errors.email && (
  <p role="alert" className="text-sm text-destructive">
    {errors.email.message}
  </p>
)}

// ── Success state ───────────────────────────────────────
{isSubmitSuccessful && (
  <Alert>Your changes were saved!</Alert>
)}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 5. register */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="register">5. register() — Native Input Connection</H2>

            <P>For native HTML inputs you can spread props onto. Returns ref, name, onChange, onBlur.</P>

            <Collapsible title="register() Options">
              <PropTable rows={[
                ["required", "boolean | string", "—", "Makes field required. String becomes the error message."],
                ["min / max", "number | {value, message}", "—", "Range constraints for number inputs."],
                ["minLength / maxLength", "number | {value, message}", "—", "Length constraints for text inputs."],
                ["pattern", "RegExp | {value, message}", "—", "Regex pattern validation."],
                ["validate", "fn | {[key]: fn}", "—", "Custom validator(s). Return true or error string. Can be async!"],
                ["valueAsNumber", "boolean", "false", "Converts string input value to number before storing. Avoids z.coerce.number()."],
                ["valueAsDate", "boolean", "false", "Converts string input value to Date before storing."],
                ["setValueAs", "(v) => any", "—", "Custom value transformer. Example: v => v.trim()"],
                ["disabled", "boolean", "false", "Disables field. Value is excluded from form data when disabled."],
                ["deps", "string | string[]", "—", "When this field changes, also trigger validation on these other fields."],
                ["shouldUnregister", "boolean", "—", "Per-field override of the global shouldUnregister option."],
              ]} />
            </Collapsible>

            <InteractiveCodeBlock label="register() — all patterns" code={`const { register } = useForm()

// Basic text input
<input {...register("email")} type="email" />

// With built-in validation rules
<input {...register("age", {
  required: "Age is required",
  min: { value: 18, message: "Must be at least 18" },
  max: { value: 120, message: "Please enter a valid age" },
  valueAsNumber: true,  // converts "25" → 25 automatically
})} type="number" />

// Pattern validation
<input {...register("username", {
  pattern: {
    value: /^[a-zA-Z0-9_]{3,20}$/,
    message: "3-20 chars: letters, numbers, underscores only"
  }
})} />

// Custom async validator (runs during validation trigger)
<input {...register("username", {
  validate: {
    minLength: v => v.length >= 3 || "Min 3 characters",
    noSpaces: v => !/\s/.test(v) || "No spaces allowed",
    available: async (v) => {
      const taken = await checkUsernameAPI(v)
      return !taken || "Username already taken"
    }
  }
})} />

// setValueAs — transform before storing
<input {...register("name", {
  setValueAs: v => v?.trim().toLowerCase()
})} />

// Dependent validation: when email changes, re-validate confirmEmail too
<input {...register("email", { deps: ["confirmEmail"] })} />`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 6. Controller */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="controller">6. Controller — Wrapping Custom Components</H2>

            <P>Use Controller for any component that doesn&apos;t expose a DOM ref (UI libraries, date pickers, custom selects, etc.).</P>

            <Collapsible title="Controller Props">
              <PropTable rows={[
                ["name", "string", "—", "Field path. Supports dot notation (address.city) and array indexing (items.0.price)."],
                ["control", "Control", "—", "From useForm() or useFormContext(). Auto-injected when using useFormContext()."],
                ["render", "({ field, fieldState, formState }) => JSX", "—", "Render prop — receives everything needed to wire up the component."],
                ["rules", "RegisterOptions", "—", "Same built-in validation options as register(). Use Zod resolver instead for complex validation."],
                ["defaultValue", "any", "—", "Per-field defaultValue override (takes precedence over form-level defaultValues)."],
                ["disabled", "boolean", "—", "Disables this field. Value excluded from form data."],
                ["shouldUnregister", "boolean", "false", "Remove from form state when component unmounts."],
              ]} />
            </Collapsible>

            <Collapsible title="render() Prop Arguments">
              <PropTable rows={[
                ["field.value", "any", "—", "Current field value. Pass as value prop to your component."],
                ["field.onChange", "(value) => void", "—", "Call when value changes. Pass as onChange prop."],
                ["field.onBlur", "() => void", "—", "Call on blur. Pass as onBlur prop for touched tracking."],
                ["field.name", "string", "—", "Field name string. Use for accessibility attributes."],
                ["field.ref", "RefCallback", "—", "For focus management. Pass to your component's ref prop if possible."],
                ["field.disabled", "boolean", "—", "Reflects the field's disabled state."],
                ["fieldState.error", "FieldError | undefined", "—", "{ type, message }. Show error.message to the user."],
                ["fieldState.isDirty", "boolean", "—", "True if value differs from defaultValue."],
                ["fieldState.isTouched", "boolean", "—", "True after the field's onBlur fired at least once."],
                ["fieldState.isValidating", "boolean", "—", "True during async validation."],
                ["fieldState.invalid", "boolean", "—", "Shorthand for !!fieldState.error."],
              ]} />
            </Collapsible>

            <InteractiveCodeBlock label="Controller — reusable component pattern" code={`// The universal RHF component pattern — works for ANY input type:
import { Controller, useFormContext } from "react-hook-form"

export function RHFCustomInput({ name, label, ...rest }) {
  // useFormContext() pulls control from nearest FormProvider
  // No need to pass control as a prop!
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const fieldId = \`field-\${name}\`
        const errorId = \`\${fieldId}-error\`

        return (
          <div className="space-y-1.5">
            {label && (
              <label htmlFor={fieldId} aria-invalid={!!error}>
                {label}
              </label>
            )}

            <AnyUILibraryComponent
              id={fieldId}
              value={field.value ?? ""}
              onChange={field.onChange}   // ← crucial
              onBlur={field.onBlur}       // ← crucial for touched tracking
              aria-invalid={!!error}      // ← accessibility
              aria-describedby={error ? errorId : undefined}
              {...rest}
            />

            {error && (
              <p id={errorId} role="alert" className="text-destructive text-sm">
                {error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 7. FormProvider & useFormContext */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="formcontext">7. FormProvider & useFormContext</H2>

            <ConceptHighlight title="Why FormProvider?" type="info">
              Without FormProvider, every nested component needs control, register, etc. passed as props.
              FormProvider broadcasts the entire methods object via React context so any descendant can
              call useFormContext() to access everything — no prop drilling.
            </ConceptHighlight>

            <InteractiveCodeBlock label="FormProvider setup & usage" code={`// ── Parent: broadcast form context ──────────────────────
import { useForm, FormProvider } from "react-hook-form"

function ProfilePage() {
  const methods = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "" },
  })

  return (
    // Spread methods onto FormProvider — passes all methods via context
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} noValidate>
        <PersonalSection />      {/* deeply nested — no props needed */}
        <ContactSection />
        <Button type="submit">Save</Button>
      </form>
    </FormProvider>
  )
}

// ── Child (any depth): consume context ───────────────────
import { useFormContext } from "react-hook-form"

function PersonalSection() {
  const {
    register,
    control,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext()

  return (
    <div>
      <input {...register("name")} />
      {errors.name && <p>{errors.name.message}</p>}
    </div>
  )
}

// ── Our custom FormProvider wrapper ─────────────────────
// Adds the <form> element automatically
export function FormProvider({ children, methods, onSubmit }) {
  return (
    <RHFFormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} noValidate>
        {children}
      </form>
    </RHFFormProvider>
  )
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 8. VALIDATION WITH ZOD */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="validation" icon={Shield}>8. Validation with Zod</H2>

            <P>Zod is a TypeScript-first schema library. Define your schema once — get type safety, error messages, and runtime validation.</P>

            <Collapsible title="Primitive Types & Transforms" defaultOpen={true}>
              <InteractiveCodeBlock code={`import { z } from "zod"

// Strings
z.string().min(2).max(50)
z.string().email("Invalid email address")
z.string().url("Must include https://")
z.string().regex(/^[a-z]+$/, "Lowercase only")
z.string().trim()               // transform: strip whitespace
z.string().toLowerCase()        // transform: lowercase
z.string().optional()           // undefined OK
z.string().nullable()           // null OK
z.string().optional().or(z.literal(""))  // optional OR empty string

// Numbers — note: HTML inputs return strings, ALWAYS use coerce!
z.coerce.number()               // converts "25" → 25 automatically
z.coerce.number().int().min(0).max(120)
z.coerce.number().positive()
z.coerce.number().multipleOf(5)

// Booleans
z.boolean().default(false)

// Dates
z.date()                        // expects Date object
z.coerce.date()                 // converts string/timestamp to Date

// Enums
z.enum(["admin", "user", "guest"])
z.enum(["a","b"], { errorMap: () => ({ message: "Pick a valid option" }) })

// Literal (exact value — great for required checkboxes!)
z.literal(true, { errorMap: () => ({ message: "You must agree" }) })

// Arrays
z.array(z.string()).min(1, "Select at least one")
z.array(z.string()).max(5, "Maximum 5 items")`} />
            </Collapsible>

            <Collapsible title="Cross-Field Validation — refine & superRefine">
              <InteractiveCodeBlock code={`// .refine() — single condition, single error
const schema = z.object({
  password: z.string().min(8),
  confirmPassword: z.string(),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords must match",
    path: ["confirmPassword"],  // which field gets the error
  }
)

// .superRefine() — multiple conditions, multiple errors
const schema = z.object({
  minSalary: z.coerce.number(),
  maxSalary: z.coerce.number(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
}).superRefine((data, ctx) => {
  // Error 1: salary range
  if (data.maxSalary <= data.minSalary) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Max salary must be greater than min salary",
      path: ["maxSalary"],
    })
  }

  // Error 2: date range
  if (data.startDate && data.endDate && data.endDate <= data.startDate) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "End date must be after start date",
      path: ["endDate"],
    })
  }
})`} />
            </Collapsible>

            <Collapsible title="Nested Objects & Arrays">
              <InteractiveCodeBlock code={`// Nested object (use as name="notifications.email")
const schema = z.object({
  notifications: z.object({
    email: z.boolean().default(true),
    push: z.boolean().default(false),
    sms: z.boolean().default(false),
  }),
})

// In JSX: name="notifications.email"
<RHFSwitch name="notifications.email" label="Email Notifications" />

// ── Array of objects (useFieldArray) ─────────────────────
const schema = z.object({
  experience: z.array(z.object({
    company: z.string().min(1, "Company required"),
    role: z.string().min(1, "Role required"),
    years: z.coerce.number().int().min(0),
  })).min(1, "Add at least one experience entry"),
})

// Access array-level error: errors.experience?.root?.message

// ── Discriminated Union ───────────────────────────────────
const contactSchema = z.discriminatedUnion("method", [
  z.object({ method: z.literal("email"), email: z.string().email() }),
  z.object({ method: z.literal("phone"), phone: z.string() }),
])`} />
            </Collapsible>

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 9. WATCH */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="watch">9. watch() vs useWatch() vs getValues()</H2>

            <div className="grid sm:grid-cols-3 gap-3 my-4">
              {[
                { method: "watch()", perf: "Re-renders parent", use: "Conditional fields in the form component" },
                { method: "useWatch()", perf: "Re-renders child only", use: "Derived displays in child components" },
                { method: "getValues()", perf: "No re-render", use: "Reading values in event handlers" },
              ].map(({ method, perf, use }) => (
                <div key={method} className="rounded-lg border border-border p-3 space-y-1.5">
                  <code className="text-sm text-primary font-mono">{method}</code>
                  <p className="text-xs font-medium text-amber-400">{perf}</p>
                  <p className="text-xs text-muted-foreground">{use}</p>
                </div>
              ))}
            </div>

            <InteractiveCodeBlock label="watch() — parent-level subscription" code={`// watch() causes the PARENT component to re-render on change
const { watch } = useForm()

// Single field
const email = watch("email")

// Multiple fields
const [name, role] = watch(["name", "role"])

// All fields (expensive — avoid)
const allValues = watch()

// Common use case: conditional rendering
const hasExperience = watch("hasExperience")
{hasExperience && <ExperienceSection />}

// watch() as observable (for side effects)
useEffect(() => {
  const subscription = watch((values, { name, type }) => {
    console.log(\`\${name} changed to: \${values[name]}\`)
  })
  return () => subscription.unsubscribe()
}, [watch])`} />

            <InteractiveCodeBlock label="useWatch() — isolated child subscription" code={`import { useWatch } from "react-hook-form"

// ONLY this component re-renders when salary or currency changes.
// The parent form does NOT re-render. More efficient!
function SalaryPreview({ control }) {
  const [salary, currency] = useWatch({
    control,              // required — links to the right form instance
    name: ["salary", "currency"],
    defaultValue: [0, "USD"], // shown before first render
  })

  if (!salary) return null
  return (
    <p className="text-primary font-medium">
      Preview: {new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currency || "USD",
      }).format(salary)}
    </p>
  )
}

// Conditional field based on another field — efficient!
function EndYearField({ control, index }) {
  const isCurrent = useWatch({ control, name: \`experience.\${index}.current\` })
  if (isCurrent) return null
  return <RHFInput name={\`experience.\${index}.endYear\`} label="End Year" />
}`} />

            <InteractiveCodeBlock label="getValues() — no-render reads" code={`// getValues does NOT subscribe. Use in event handlers, not in render.
const { getValues } = useForm()

// Read all values
const allValues = getValues()

// Read single field
const email = getValues("email")

// Read multiple fields
const [name, age] = getValues(["name", "age"])

// Common use: save draft on blur
const handleBlur = () => {
  const draft = getValues()
  saveDraftToAPI(draft)
}

// Common use: build preview
const handlePreview = () => {
  setPreviewData(getValues())
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 10. setValue, getValues, resetField */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="setvalue">10. setValue, resetField, reset</H2>

            <Collapsible title="setValue — programmatic updates" defaultOpen={true}>
              <InteractiveCodeBlock code={`const { setValue } = useForm()

// Basic
setValue("email", "user@example.com")

// Nested fields
setValue("address.city", "New York")
setValue("user.profile.bio", "Hello!")

// Arrays
setValue("skills", ["react", "typescript"])
setValue("experience.0.company", "Acme Corp")

// With options for side-effects
setValue("username", "john_doe", {
  shouldDirty: true,    // mark as modified (isDirty + dirtyFields)
  shouldTouch: true,    // mark as touched (touchedFields)
  shouldValidate: true  // trigger validation immediately
})

// Autofill button pattern
const handleAutofill = () => {
  const template = { firstName: "Jane", role: "engineer", skills: ["react"] }
  Object.entries(template).forEach(([key, value]) => {
    setValue(key, value, { shouldDirty: true, shouldTouch: true })
  })
}

// Clear a field
setValue("search", "")

// Reset a SINGLE field (to defaultValue)
resetField("email")
// With options:
resetField("email", {
  keepDirty: true,     // preserve isDirty
  keepTouched: true,   // preserve isTouched
  keepError: true,     // preserve current error
  defaultValue: "new@default.com"  // override reset target
})`} />
            </Collapsible>

            <Collapsible title="reset() — all options">
              <InteractiveCodeBlock code={`const { reset } = useForm()

// Reset to original defaultValues — most common after submit
reset()

// Reset with new values (becomes the new defaultValues reference)
reset({ name: "Jane", email: "jane@example.com" })

// Fine-grained options
reset(newValues, {
  keepErrors: false,       // clear all errors (default)
  keepDirty: false,        // clear isDirty (default)
  keepDirtyValues: false,  // preserve dirty field values during reset
  keepValues: false,       // keep current values, only clear metadata
  keepDefaultValues: false,// keep original defaultValues as reset target
  keepIsSubmitted: false,  // clear isSubmitted
  keepTouched: false,      // clear touchedFields
  keepIsValid: false,      // clear isValid
  keepSubmitCount: false,  // clear submitCount
})

// Common: after API error — keep values but clear submission state
reset(undefined, { keepValues: true, keepErrors: true })

// Common: after loading profile — set as the new baseline for isDirty
reset(profileFromAPI) // now isDirty compares against this data`} />
            </Collapsible>

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 11. setError, clearErrors, trigger */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="seterror">11. setError, clearErrors, trigger</H2>

            <InteractiveCodeBlock label="setError — injecting errors (API responses)" code={`// Field error
setError("email", {
  type: "server",
  message: "This email is already registered"
}, { shouldFocus: true })  // auto-focus the field

// Root error (form-level, not attached to any field)
setError("root.serverError", {
  type: "server",
  message: "Server is unavailable. Try again in a moment."
})

// In JSX — display root error
{errors.root?.serverError && (
  <div role="alert" className="border-destructive rounded-md p-3 text-sm">
    {errors.root.serverError.message}
  </div>
)}

// After API call — map server errors to fields
const onSubmit = async (data) => {
  try {
    await createUser(data)
  } catch (err) {
    // Server returns: { errors: [{ field: "email", message: "..." }] }
    err.errors?.forEach(({ field, message }) => {
      setError(field, { type: "server", message }, { shouldFocus: true })
    })
  }
}

// ── clearErrors ─────────────────────────────────────────
clearErrors()              // clear all
clearErrors("email")       // clear specific field
clearErrors(["a", "b"])    // clear multiple

// ── trigger ─────────────────────────────────────────────
await trigger()                       // validate all fields
const ok = await trigger("email")     // validate one field
await trigger(["email", "username"])  // validate subset

// Use case: multi-step form — validate step before advancing
const goNext = async () => {
  const stepFields = ["firstName", "email", "dateOfBirth"]
  const isValid = await trigger(stepFields)
  if (isValid) setCurrentStep(s => s + 1)
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 12. useFieldArray */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="fieldarray">12. useFieldArray — Dynamic Field Lists</H2>

            <ConceptHighlight title="Critical Rule" type="danger">
              Always use <IL>field.id</IL> as the React key — NEVER the array index.
              Using index as key breaks React reconciliation when items are removed or reordered:
              wrong components get focus, values swap to wrong inputs, animations break.
            </ConceptHighlight>

            <Collapsible title="useFieldArray Options & Returns" defaultOpen={true}>
              <PropTable rows={[
                ["control", "Control", "—", "From useForm()"],
                ["name", "string", "—", "Path to the array field"],
                ["keyName", "string", "id", "Property used as stable key. Change if your data has its own 'id' field."],
                ["rules", "RegisterOptions", "—", "Validation on the array itself (e.g., min/max length)."],
                ["fields", "FieldArrayWithId[]", "[]", "Current array items. Each has an auto-generated id — USE AS REACT KEY."],
                ["append(value)", "void", "—", "Add item to end."],
                ["prepend(value)", "void", "—", "Add item to beginning."],
                ["insert(index, value)", "void", "—", "Insert at specific position."],
                ["remove(index?)", "void", "—", "Remove by index. Omit to remove all."],
                ["swap(a, b)", "void", "—", "Swap positions of two items — great for drag-and-drop."],
                ["move(from, to)", "void", "—", "Move item from one index to another."],
                ["update(index, value)", "void", "—", "Replace item at index with new value."],
                ["replace(values)", "void", "—", "Replace entire array — good for loading from API."],
              ]} />
            </Collapsible>

            <InteractiveCodeBlock label="useFieldArray — full example" code={`const { fields, append, remove, swap } = useFieldArray({
  control,
  name: "experience",
  rules: { minLength: { value: 1, message: "Add at least one entry" } },
})

// Render — use field.id, NOT index
{fields.map((field, index) => (
  <div key={field.id}>  {/* ← stable id, not index! */}
    <RHFInput name={\`experience.\${index}.company\`} label="Company" />
    <RHFInput name={\`experience.\${index}.role\`} label="Role" />
    <button onClick={() => remove(index)}>Delete</button>
  </div>
))}

// Append with default values
<button onClick={() => append({ company: "", role: "", years: 1 })}>
  Add Experience
</button>

// Swap (drag-and-drop reorder)
const handleDrop = (dragIndex, dropIndex) => swap(dragIndex, dropIndex)

// Bulk replace (load from API)
const handleLoad = async () => {
  const data = await api.getExperience()
  replace(data)
}

// Array-level error (from rules or custom)
{errors.experience?.root?.message && (
  <p className="text-destructive">{errors.experience.root.message}</p>
)}

// Nested arrays (categories → items → modifiers)
const parentArray = useFieldArray({ control, name: "categories" })
// Inside each category render:
const childArray = useFieldArray({ control, name: \`categories.\${i}.items\` })`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 13. MULTI-STEP */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="multistep">13. Multi-Step Form Architecture</H2>

            <ConceptHighlight title="Key Challenge" type="warning">
              A single useForm instance cannot change its Zod resolver mid-lifecycle.
              Solution: use one useForm per step (each with its own schema) and accumulate
              validated data in a separate state object.
            </ConceptHighlight>

            <InteractiveCodeBlock label="Multi-step orchestration hook" code={`const STEP_SCHEMAS = [step1Schema, step2Schema, step3Schema, step4Schema]

function useMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})        // accumulated data
  const [completedSteps, setCompletedSteps] = useState(new Set())

  // One form instance per step with the step's specific schema
  const methods = useForm({
    resolver: zodResolver(STEP_SCHEMAS[currentStep]),
    defaultValues: formData,  // pre-fill with previously entered values
    mode: "onChange",
  })

  // When step changes, re-populate form with accumulated data
  useEffect(() => { methods.reset(formData) }, [currentStep])

  // Advance step: validate → merge → persist → navigate
  const goNext = async () => {
    const valid = await methods.trigger()  // validate THIS step only
    if (!valid) return false

    const stepValues = methods.getValues()
    const merged = { ...formData, ...stepValues }

    setFormData(merged)
    setCompletedSteps(prev => new Set([...prev, currentStep]))
    saveToStorage("form", { step: currentStep + 1, formData: merged })
    setCurrentStep(s => s + 1)
    return true
  }

  // Go back: save current values (no validation)
  const goBack = () => {
    const values = methods.getValues()
    setFormData({ ...formData, ...values })
    setCurrentStep(s => s - 1)
  }

  // Final submit
  const submit = async () => {
    const valid = await methods.trigger()
    if (!valid) return
    const finalData = { ...formData, ...methods.getValues() }
    return api.submit(finalData)
  }

  return { methods, currentStep, goNext, goBack, submit, formData, completedSteps }
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 14. PERSISTENCE */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="persistence">14. localStorage Persistence</H2>

            <InteractiveCodeBlock label="useFormPersist — auto-save hook" code={`function useFormPersist({ storageKey, control, setValue, ttlMinutes = 120, exclude = [] }) {
  const watchedValues = useWatch({ control }) // subscribe to ALL field changes
  const isFirstLoad = useRef(true)

  // RESTORE: runs once on mount
  useEffect(() => {
    const saved = loadFromStorage(storageKey) // handles TTL expiry
    if (!saved) { isFirstLoad.current = false; return }

    Object.entries(saved).forEach(([key, value]) => {
      if (!exclude.includes(key)) {
        setValue(key, value, {
          shouldValidate: false,  // don't show errors on restore
          shouldDirty: false,     // don't mark as dirty on restore
        })
      }
    })
    isFirstLoad.current = false
  }, [])

  // SAVE: runs on every field change
  useEffect(() => {
    if (isFirstLoad.current) return
    const data = { ...watchedValues }
    exclude.forEach(k => delete data[k]) // NEVER persist sensitive fields
    saveToStorage(storageKey, data, ttlMinutes)
  }, [watchedValues])

  return { clear: () => removeFromStorage(storageKey) }
}

// Usage:
const { clear } = useFormPersist({
  storageKey: "checkout_form",
  control, setValue,
  ttlMinutes: 120,
  exclude: ["creditCardNumber", "cvv", "password"], // IMPORTANT
})

// On success, clear the draft:
const onSubmit = async (data) => {
  await api.submit(data)
  clear()   // user won't see stale data on next visit
  reset()
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 15. VALIDATION MODES */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="modes">15. Validation Modes — Comparison</H2>

            <Collapsible title="mode options — when validation first fires" defaultOpen={true}>
              <PropTable rows={[
                ["onSubmit (default)", "Only on submit", "No interruption while typing. Works for simple forms. Common choice."],
                ["onBlur", "When field loses focus", "Validates after user leaves a field. Less aggressive than onChange."],
                ["onChange", "Every keystroke", "Live feedback. Feels aggressive but great for passwords, search."],
                ["onTouched", "First blur, then onChange", "Best UX. Validates after leaving, then live as they fix. Recommended."],
                ["all", "Change AND blur simultaneously", "Most aggressive. For high-stakes (payment, legal forms)."],
              ]} />
            </Collapsible>

            <InteractiveCodeBlock label="Recommended mode configurations" code={`// Most forms — best UX
useForm({ mode: "onTouched", reValidateMode: "onChange" })

// Password/signup — live strength feedback
useForm({ mode: "onChange", reValidateMode: "onChange" })

// Long admin forms — don't interrupt while filling
useForm({ mode: "onSubmit", reValidateMode: "onChange" })

// Delayed validation — prevents flicker on fast typing
useForm({
  mode: "onChange",
  delayError: 500, // wait 500ms before showing error
})`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 16. PERFORMANCE */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="performance">16. Performance & Optimization</H2>

            <Collapsible title="Performance Rules" defaultOpen={true}>
              <div className="space-y-2">
                {[
                  { rule: "Use useWatch() in child components", detail: "Isolates re-renders to that component instead of the whole form." },
                  { rule: "Use getValues() in handlers, not watch() in render", detail: "No subscription = no re-render." },
                  { rule: "Stable defaultValues reference", detail: "Define outside render or with useMemo — object literals recreate every render." },
                  { rule: "Destructure formState before using", detail: "Proxy subscription only activates on property access." },
                  { rule: "shouldUnregister: true for conditional fields", detail: "Cleans up state when inputs unmount." },
                  { rule: "criteriaMode: 'firstError'", detail: "Default. Only collect first error per field — cheaper than 'all'." },
                  { rule: "Split large forms into tabs/steps", detail: "Only mount visible sections. Unmounted sections don't validate." },
                ].map(({ rule, detail }) => (
                  <div key={rule} className="flex gap-2 text-sm">
                    <span className="text-primary mt-0.5 shrink-0">✓</span>
                    <div>
                      <span className="font-medium">{rule}</span>
                      <span className="text-muted-foreground"> — {detail}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Collapsible>

            <InteractiveCodeBlock label="Performance patterns" code={`// ❌ watch() at root re-renders ENTIRE form on every change
function Form() {
  const bio = watch("bio")  // Form re-renders on every character
  return <div><RHFTextarea name="bio" /><p>{bio}</p></div>
}

// ✅ useWatch in child isolates re-render
function BioPreview({ control }) {
  const bio = useWatch({ control, name: "bio" })
  return <p>{bio}</p>  // Only this component re-renders
}

// ❌ Inline defaultValues recreate every render
function Form() {
  const methods = useForm({
    defaultValues: { name: user.name }  // new object every render!
  })
}

// ✅ Stable reference
function Form() {
  const defaultValues = useMemo(
    () => ({ name: user.name, email: user.email }),
    [user]
  )
  const methods = useForm({ defaultValues })
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 17. PRODUCTION PATTERNS */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="patterns">17. Production Patterns</H2>

            <Collapsible title="Submit Button Patterns">
              <InteractiveCodeBlock code={`// Prevent double-submit
<Button type="submit" disabled={isSubmitting}>
  {isSubmitting ? <><Spinner /> Submitting...</> : "Submit"}
</Button>

// Only enable when there are changes
<Button type="submit" disabled={!isDirty || isSubmitting}>
  Save Changes
</Button>

// Enable only when valid (use with mode: onChange or onBlur)
<Button type="submit" disabled={!isValid || isSubmitting}>
  Submit
</Button>

// Show submit count (warn on multiple attempts)
{submitCount > 2 && (
  <p className="text-amber-500">
    Having trouble? Try refreshing the page.
  </p>
)}`} />
            </Collapsible>

            <Collapsible title="reset() after successful submit">
              <InteractiveCodeBlock code={`const onSubmit = async (data) => {
  try {
    const result = await api.save(data)

    // ✅ Option A: Full reset to empty defaultValues
    reset()

    // ✅ Option B: Reset with server-returned data as new baseline
    // Now isDirty compares against this saved data
    reset(result.savedData)

    toast.success("Saved!")
  } catch (err) {
    // Keep current values but clear submission state for retry
    reset(undefined, { keepValues: true })
    setError("root.serverError", { message: err.message })
  }
}`} />
            </Collapsible>

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 18. API ERRORS */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="errors" icon={AlertCircle}>18. API Error Handling</H2>

            <InteractiveCodeBlock label="Full API error handling pattern" code={`const onSubmit = async (data) => {
  try {
    const result = await api.createUser(data)
    reset()
    toast.success("Account created!")

  } catch (error) {
    switch (error.code) {
      // Field-level validation error from server
      case "VALIDATION_ERROR":
        error.fields?.forEach(({ field, message }) => {
          setError(field, { type: "server", message }, { shouldFocus: true })
        })
        break

      // Specific duplicate field
      case "EMAIL_EXISTS":
        setError("email", {
          type: "server",
          message: "Email already registered. Try signing in instead.",
        }, { shouldFocus: true })
        break

      // Rate limiting
      case "TOO_MANY_REQUESTS":
        setError("root.rateLimit", {
          type: "server",
          message: \`Too many attempts. Try again in \${error.retryAfter}s.\`,
        })
        break

      // Generic fallback
      default:
        setError("root.serverError", {
          type: "server",
          message: error.message || "Something went wrong. Please try again.",
        })
    }
  }
}

// Display root errors
{errors.root?.serverError && (
  <div role="alert" className="rounded-md border border-destructive p-4">
    <p className="font-semibold text-destructive">Error</p>
    <p className="text-sm text-destructive/80">{errors.root.serverError.message}</p>
  </div>
)}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 19. ACCESSIBILITY */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="accessibility">19. Accessibility</H2>

            <InteractiveCodeBlock label="Accessible field implementation" code={`// Every RHF component in this project follows this pattern:
const fieldId = \`field-\${name}\`
const errorId = \`\${fieldId}-error\`
const helperId = \`\${fieldId}-helper\`

// aria-describedby chains multiple ids for screen readers
const describedBy = [
  error ? errorId : null,
  helperText ? helperId : null,
].filter(Boolean).join(" ")

<label htmlFor={fieldId}>
  Email Address
  <span aria-hidden="true">*</span>  {/* visual required indicator */}
</label>

<input
  id={fieldId}
  aria-required={required}
  aria-invalid={!!error}            // announces "invalid" state
  aria-describedby={describedBy}    // reads error or helper on focus
/>

{helperText && !error && (
  <p id={helperId} className="text-muted-foreground text-sm">
    {helperText}
  </p>
)}

{error && (
  <p
    id={errorId}
    role="alert"         // announced IMMEDIATELY when it appears
    aria-live="polite"   // alternative: reads when user is idle
    className="text-destructive text-sm"
  >
    {error.message}
  </p>
)}

// useForm option: auto-focuses first invalid field on submit
useForm({ shouldFocusError: true }) // default: true

// Always use noValidate to disable browser's own validation
// (RHF handles everything)
<form noValidate onSubmit={handleSubmit(onSubmit)}>`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════════════════════════ */}
            {/* 20. PITFALLS */}
            {/* ════════════════════════════════════════════════════ */}
            <H2 id="pitfalls">20. Common Pitfalls & Gotchas</H2>

            <div className="space-y-3">
              {[
                {
                  title: "Not providing defaultValues",
                  type: "danger",
                  content: "Always provide defaultValues for every field. Without them: isDirty compares against undefined (wrong), uncontrolled→controlled React warnings appear, and reset() has no target to reset to.",
                },
                {
                  title: "Using array index as key in useFieldArray",
                  type: "danger",
                  content: "Never key on index. When items are removed/reordered, React reuses DOM nodes incorrectly — values swap to wrong inputs. Always use field.id.",
                },
                {
                  title: "Forgetting z.coerce.number() for number inputs",
                  type: "warning",
                  content: "HTML inputs always return strings. Without z.coerce.number(), Zod sees \"25\" instead of 25. Always use coerce for inputs that should be numbers.",
                },
                {
                  title: "watch() at the form root for child previews",
                  type: "warning",
                  content: "watch() re-renders the whole component. Use useWatch({ control, name }) in a child component instead — only that child re-renders.",
                },
                {
                  title: "Mutating field.value directly",
                  type: "danger",
                  content: "Never field.value.push(item). RHF won't detect the mutation. Always create a new array: field.onChange([...field.value, item]).",
                },
                {
                  title: "Passing formState as a prop",
                  type: "warning",
                  content: "formState uses a Proxy. Passing it as a whole prop loses subscriptions. Always destructure the exact properties you need before using them.",
                },
                {
                  title: "Not clearing localStorage after submit",
                  type: "warning",
                  content: "Always clearPersistedData() after a successful submit. Use TTL as a safety net, not a substitute for explicit cleanup.",
                },
                {
                  title: "Using inline defaultValues",
                  type: "warning",
                  content: "useForm({ defaultValues: { name: '' } }) inside render creates a new object every render. Define outside component or with useMemo.",
                },
              ].map(({ title, type, content }) => (
                <ConceptHighlight key={title} title={title} type={type}>
                  {content}
                </ConceptHighlight>
              ))}
            </div>

            <Separator className="my-12" />

            <div className="rounded-xl bg-primary/5 border border-primary/20 p-6 text-center space-y-4">
              <BookOpen className="h-8 w-8 text-primary mx-auto" />
              <h2 className="text-xl font-bold">Ready to build!</h2>
              <p className="text-sm text-muted-foreground max-w-xl mx-auto">
                You&apos;ve covered every React Hook Form API. Now explore the live demos — each form
                implements these exact patterns with fully commented, production-grade code.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {["Basic Forms", "Advanced Features", "Profile Form", "Settings", "Multi-Step Form"].map((l) => (
                  <Badge key={l} variant="outline" className="text-xs border-primary/30">{l} →</Badge>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
