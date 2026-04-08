"use client"

import { PageWrapper } from "@/components/layout/PageWrapper"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  InteractiveCodeBlock,
  Collapsible,
  ConceptHighlight,
  PropTable,
  SectionNav,
} from "@/components/tutorial/InteractiveCode"
import { Code2, Layers, AlertTriangle, CheckCircle2, Zap, GitBranch } from "lucide-react"

/* ─── tiny layout helpers ─────────────────────────────────────────── */
function H2({ id, children, icon: Icon }) {
  return (
    <h2
      id={id}
      className="flex items-center gap-2.5 text-xl font-bold mt-14 mb-5 scroll-mt-8 pb-2 border-b border-border"
    >
      {Icon && <Icon className="h-5 w-5 text-primary" />}
      {children}
    </h2>
  )
}
function H3({ id, children }) {
  return (
    <h3
      id={id}
      className="text-base font-semibold mt-8 mb-3 text-primary scroll-mt-8"
    >
      {children}
    </h3>
  )
}
function P({ children }) {
  return (
    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{children}</p>
  )
}
function IL({ children }) {
  return (
    <code className="text-xs font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded">
      {children}
    </code>
  )
}
function UL({ items }) {
  return (
    <ul className="my-3 space-y-1.5 pl-4">
      {items.map((item, i) => (
        <li key={i} className="text-sm text-muted-foreground flex gap-2">
          <span className="text-primary mt-0.5">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
function Rule({ n, children }) {
  return (
    <div className="flex gap-3 my-3 p-3 rounded-lg bg-muted/20 border border-border">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
        {n}
      </span>
      <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
    </div>
  )
}

/* ─── sidebar sections ────────────────────────────────────────────── */
const SECTIONS = [
  { id: "why", label: "Why Custom Components?" },
  { id: "two-approaches", label: "register vs Controller" },
  { id: "field-object", label: "The field Object" },
  { id: "fieldstate-object", label: "The fieldState Object" },
  { id: "context-pattern", label: "useFormContext Pattern" },
  { id: "level1", label: "Level 1 — Basic Input" },
  { id: "level2", label: "Level 2 — Select" },
  { id: "level3", label: "Level 3 — Checkbox & Switch" },
  { id: "level4", label: "Level 4 — Date Picker" },
  { id: "level5", label: "Level 5 — Multi-Select" },
  { id: "level6", label: "Level 6 — Tag Input" },
  { id: "level7", label: "Level 7 — File Upload" },
  { id: "level8", label: "Level 8 — OTP / PIN" },
  { id: "level9", label: "Level 9 — Async Combobox" },
  { id: "formprovider", label: "Custom FormProvider" },
  { id: "usecontroller", label: "useController Hook" },
  { id: "more-components", label: "More Components" },
  { id: "dependent-fields", label: "Dependent / Cascading Fields" },
  { id: "usewatch-inside", label: "useWatch Inside Components" },
  { id: "formstate-inside", label: "formState Inside Components" },
  { id: "custom-validate", label: "Inline Custom Validation" },
  { id: "error-summary", label: "Error Summary Component" },
  { id: "fieldarray-custom", label: "useFieldArray + Custom" },
  { id: "reset-defaults", label: "Reset & defaultValues" },
  { id: "mistakes", label: "Critical Mistakes" },
  { id: "checklist", label: "Production Checklist" },
]

/* ════════════════════════════════════════════════════════════════════ */
export default function CustomComponentsPage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
        <div className="flex gap-6 xl:gap-8">
          {/* ── Sidebar TOC ── */}
          <aside className="hidden xl:block w-52 shrink-0">
            <div className="sticky top-6">
              <SectionNav sections={SECTIONS} />
            </div>
          </aside>

          {/* ── Main content ── */}
          <main className="flex-1 min-w-0 w-full max-w-3xl overflow-x-hidden">
            <div className="mb-8 space-y-3">
              <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                Deep Dive
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight">
                Building Custom RHF Components
                <span className="text-primary"> — Every Detail Explained</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                A complete guide to wrapping any UI component with React Hook Form.
                Covers the why, the how, every gotcha, and what to avoid — from a
                plain text input all the way to a fully-featured async combobox.
              </p>
            </div>

            <Separator className="mb-10" />

            {/* ══════════════════════════════════════
                WHY CUSTOM COMPONENTS?
            ══════════════════════════════════════ */}
            <H2 id="why" icon={Code2}>Why Custom Components?</H2>

            <P>
              Component libraries like shadcn/ui, MUI, Ant Design, and Mantine ship their
              own input components. These are <strong className="text-foreground">unaware of React Hook Form</strong>.
              They don&apos;t know what a form context is, what field registration means,
              or how to report errors. Without bridging them, you must write boilerplate on
              every form field:
            </P>

            <InteractiveCodeBlock label="Without custom components — painful repetition" code={`// Every single field looks like this ↓
const { control } = useForm()

<Controller
  name="email"
  control={control}
  render={({ field, fieldState: { error } }) => (
    <div>
      <Label>Email</Label>
      <Input value={field.value ?? ""} onChange={field.onChange} onBlur={field.onBlur} />
      {error && <p className="text-destructive">{error.message}</p>}
    </div>
  )}
/>

<Controller
  name="country"
  control={control}
  render={({ field, fieldState: { error } }) => (
    <div>
      <Label>Country</Label>
      <Select value={field.value} onValueChange={field.onChange}>
        {/* ... */}
      </Select>
      {error && <p className="text-destructive">{error.message}</p>}
    </div>
  )}
/>

// This is 15+ lines per field. 10 fields = 150 lines of copy-paste.`} />

            <P>
              A custom component encapsulates all of that into a reusable unit you call with
              two props:
            </P>

            <InteractiveCodeBlock label="With custom components — clean, readable" code={`// One line per field
<RHFInput name="email" label="Email" />
<RHFSelect name="country" label="Country" options={COUNTRY_OPTIONS} />
<RHFDatePicker name="birthDate" label="Birth Date" />
<RHFCheckbox name="terms" label="I accept the terms" />`} />

            <ConceptHighlight title="The goal" type="success">
              One custom component per input type. Each component owns its own RHF wiring,
              validation display, accessibility, and error state. The form author only needs
              to know the field <IL>name</IL> and <IL>label</IL>.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                TWO APPROACHES
            ══════════════════════════════════════ */}
            <H2 id="two-approaches" icon={GitBranch}>Two Approaches: register vs Controller</H2>

            <P>
              RHF gives you two ways to connect a component to the form. Understanding the
              difference is fundamental to building the right kind of wrapper.
            </P>

            <H3>register — for native HTML inputs</H3>

            <P>
              <IL>register(name)</IL> returns an object with <IL>name</IL>, <IL>ref</IL>,{" "}
              <IL>onChange</IL>, <IL>onBlur</IL>. These map directly to native HTML input props.
              Spreading <IL>...register("email")</IL> on a{" "}
              <IL>{"<input>"}</IL> element is the fastest path — no re-renders, fully
              uncontrolled.
            </P>

            <InteractiveCodeBlock label="register approach — only works with native inputs" code={`const { register } = useForm()

// ✅ Works — <input> is a native HTML element
<input {...register("email")} type="email" />

// ✅ Works — shadcn <Input> is a thin wrapper around <input>
<Input {...register("email")} type="email" />

// ❌ Breaks — Select is NOT a native input. It doesn't respond to ref or onChange
<Select {...register("country")} />
// The ref from register() goes nowhere. onChange fires with a synthetic event,
// but Select expects a string value directly, not an event object.`} />

            <H3>Controller — for everything else</H3>

            <P>
              <IL>Controller</IL> is a controlled-input adapter. It keeps the field value
              in RHF&apos;s store and passes it to your component as <IL>field.value</IL>.
              When the component notifies a change, it calls <IL>field.onChange(newValue)</IL>
              to update the store. Works with any component regardless of its API.
            </P>

            <InteractiveCodeBlock label="Controller approach — works with any component" code={`import { Controller } from "react-hook-form"

<Controller
  name="country"
  control={control}
  render={({ field, fieldState }) => (
    // field.value  = current value from RHF store
    // field.onChange = update the RHF store with a new value
    // field.onBlur = tell RHF the user has left the field
    // field.ref    = lets RHF focus this field on error
    // fieldState.error = Zod / validation error for this field
    <Select value={field.value} onValueChange={field.onChange}>
      {/* ... */}
    </Select>
  )}
/>`} />

            <PropTable
              title="When to use which"
              rows={[
                ["register", "Native <input>, <textarea>, <select>", "—", "No re-renders, fastest, ideal for plain inputs"],
                ["Controller", "Any third-party component, any non-native input", "—", "Works with everything, required for custom components"],
                ["useController", "Same as Controller but as a hook", "—", "Use when you want to write JSX directly without render prop"],
              ]}
            />

            <ConceptHighlight title="Rule of thumb" type="info">
              If the component is a native <IL>{"<input>"}</IL> or a thin wrapper around one —
              use <IL>register</IL>. For anything else — use <IL>Controller</IL>.
              All custom RHF components in this guide use <IL>Controller</IL>.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                THE FIELD OBJECT
            ══════════════════════════════════════ */}
            <H2 id="field-object" icon={Layers}>Deep Dive: The field Object</H2>

            <P>
              When you use <IL>Controller</IL>, the <IL>render</IL> prop receives{" "}
              <IL>{"{ field, fieldState }"}</IL>. The <IL>field</IL> object is what you wire
              to your component. Here is every property — what it is, where it comes from,
              and when you need it.
            </P>

            <PropTable
              title="field object — complete reference"
              rows={[
                ["field.value", "any", "—", "The current value in RHF's store. Always pass this to your component's value/checked prop."],
                ["field.onChange", "(value) => void", "—", "Updates RHF store. Call with new value. For native inputs, pass the event and RHF extracts .target.value automatically. For custom components, pass the value directly."],
                ["field.onBlur", "() => void", "—", "Marks field as touched. Required for onBlur/onTouched validation modes to work. Always wire to your component's onBlur."],
                ["field.ref", "RefCallback", "—", "Lets RHF focus this field when validation fails. Wire to the focusable element's ref prop. Missing ref = auto-focus on error won't work."],
                ["field.name", "string", "—", "The field name. Useful for id= and aria-labelledby= to link label to input."],
                ["field.disabled", "boolean", "undefined", "Reflects the disabled state passed to Controller. Wire to your component's disabled prop."],
              ]}
            />

            <ConceptHighlight title="field.onChange signature — the most misunderstood part" type="warning">
              <strong>With native inputs:</strong> <IL>onChange={`{field.onChange}`}</IL> works because RHF
              detects the event object and extracts <IL>e.target.value</IL> automatically.<br /><br />
              <strong>With custom components:</strong> <IL>onValueChange={`{field.onChange}`}</IL> works because
              the component already passes the value directly (not an event).<br /><br />
              <strong>The mistake:</strong> passing an event to <IL>field.onChange</IL> when the component expects
              a value, or vice versa. Check what your component passes before wiring.
            </ConceptHighlight>

            <InteractiveCodeBlock label="field.onChange — different signatures" code={`// Native input — passes a SyntheticEvent, RHF extracts .target.value
<input onChange={field.onChange} />

// shadcn Select — passes the value directly, not an event
<Select onValueChange={field.onChange} />

// shadcn Checkbox — passes a boolean directly
<Checkbox onCheckedChange={field.onChange} />

// Date picker — you call it manually with a Date object
<Calendar onSelect={(date) => field.onChange(date)} />

// Custom slider — passes an array [min, max]
<Slider onValueChange={(vals) => field.onChange(vals)} />

// WRONG: passing the event where a value is expected
<Select onChange={field.onChange} />  // ← Select's onChange is not the same as onValueChange!
// This silently stores the event object in RHF instead of the value string.`} />

            <H3>Why wire field.ref?</H3>
            <P>
              When Zod validation fails and you call <IL>handleSubmit</IL>, RHF automatically
              scrolls to and focuses the first invalid field. This only works if the focusable
              element has <IL>ref={`{field.ref}`}</IL>. For many shadcn components, the
              trigger button or the input itself accepts a ref. If you skip it, the form
              submits and nothing happens — no focus, no scroll.
            </P>

            <InteractiveCodeBlock label="field.ref — wiring correctly" code={`// ✅ Correct — ref on the focusable element
<Input ref={field.ref} value={field.value} onChange={field.onChange} />

// ✅ Correct — for components with a trigger
<SelectTrigger ref={field.ref} />

// ❌ Wrong — spreading {...field} on a wrapper div
<div {...field}>
  <Input />  // ref ends up on the div, not the input
</div>

// ❌ Wrong — not passing ref at all
<Input value={field.value} onChange={field.onChange} />
// Focus-on-error silently doesn't work.`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                THE FIELDSTATE OBJECT
            ══════════════════════════════════════ */}
            <H2 id="fieldstate-object">Deep Dive: The fieldState Object</H2>

            <P>
              <IL>fieldState</IL> tells you the validation and interaction state of a single
              field. Most custom components only use <IL>fieldState.error</IL>, but the rest
              are useful for richer UX.
            </P>

            <PropTable
              title="fieldState object — complete reference"
              rows={[
                ["error", "{ message, type } | undefined", "undefined", "The current validation error. undefined when valid. Always check existence before rendering error message."],
                ["isDirty", "boolean", "false", "True when the field value differs from its default value. Useful for showing unsaved-changes indicators."],
                ["isTouched", "boolean", "false", "True after the user has focused and blurred the field. Used to delay showing errors until the user has interacted."],
                ["invalid", "boolean", "false", "True when the field has a validation error. Shorthand for !!error. Useful for className conditionals."],
              ]}
            />

            <InteractiveCodeBlock label="fieldState — practical usage patterns" code={`render={({ field, fieldState: { error, isDirty, isTouched, invalid } }) => (
  <div>
    <Input
      className={cn(
        // Red border when invalid
        invalid && "border-destructive focus-visible:ring-destructive",
        // Green border when dirty and valid (user typed something valid)
        isDirty && !invalid && "border-green-500"
      )}
      {...field}
    />

    {/* Only show error after user has touched the field */}
    {isTouched && error && (
      <p className="text-destructive text-sm">{error.message}</p>
    )}

    {/* Show a dirty indicator */}
    {isDirty && !error && (
      <p className="text-muted-foreground text-xs">Unsaved change</p>
    )}
  </div>
)}`} />

            <ConceptHighlight title="When to use isTouched" type="info">
              By default, RHF validates on submit. If you want real-time error messages but
              only after the user has interacted, check <IL>isTouched</IL> before rendering
              the error. With <IL>mode: "onChange"</IL> on <IL>useForm</IL>, errors appear
              immediately after typing — which can feel aggressive. Gating on <IL>isTouched</IL>{" "}
              gives a friendlier UX.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                USEFORMCONTEXT PATTERN
            ══════════════════════════════════════ */}
            <H2 id="context-pattern">useFormContext — The No-Prop-Drilling Pattern</H2>

            <P>
              Every RHF component needs access to <IL>control</IL> to use <IL>Controller</IL>.
              You have two options: pass it as a prop or read it from context.
            </P>

            <InteractiveCodeBlock label="Option A: prop drilling — gets painful fast" code={`// Every custom component accepts control as a prop
export function RHFInput({ name, control, label }) {
  return <Controller name={name} control={control} render={...} />
}

// Every form must pass control explicitly to every component
const { control, handleSubmit } = useForm()

<form onSubmit={handleSubmit(onSubmit)}>
  <RHFInput name="first" label="First" control={control} />
  <RHFInput name="last"  label="Last"  control={control} />
  <RHFSelect name="country" control={control} options={...} />
  {/* Gets tedious at 10 fields */}
</form>`} />

            <InteractiveCodeBlock label="Option B: useFormContext — zero prop drilling" code={`// Custom component reads control from context — no prop needed
import { useFormContext, Controller } from "react-hook-form"

export function RHFInput({ name, label }) {
  const { control } = useFormContext()  // ← reads from the nearest FormProvider
  return <Controller name={name} control={control} render={...} />
}

// Form just needs FormProvider wrapping it — no control prop anywhere
import { FormProvider, useForm } from "react-hook-form"

const methods = useForm()

<FormProvider {...methods}>
  <form onSubmit={methods.handleSubmit(onSubmit)}>
    <RHFInput name="first" label="First" />
    <RHFInput name="last"  label="Last" />
    <RHFSelect name="country" options={...} />
  </form>
</FormProvider>`} />

            <ConceptHighlight title="Why useFormContext always wins" type="success">
              <IL>useFormContext</IL> reads from React&apos;s context tree. As long as{" "}
              <IL>FormProvider</IL> is an ancestor, any component at any depth can access
              the form — including components nested 5 levels deep inside other components.
              With prop drilling, you&apos;d have to thread <IL>control</IL> through every
              intermediate layer.
            </ConceptHighlight>

            <ConceptHighlight title="What useFormContext gives you" type="info">
              <IL>const {"{ control, watch, setValue, getValues, formState, reset, trigger, setError, clearErrors }"} = useFormContext()</IL>
              <br /><br />
              Everything <IL>useForm()</IL> returns — available to any component in the tree.
              You can also read <IL>formState.errors</IL> for cross-field error display,
              or call <IL>setValue</IL> to programmatically update sibling fields.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 1 — BASIC INPUT
            ══════════════════════════════════════ */}
            <H2 id="level1">Level 1 — Basic Text / Email / Password / Number Input</H2>

            <P>
              The simplest custom component. Wraps shadcn <IL>Input</IL>. This level
              establishes the structural template every other component follows.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              Controller, field.value ?? &quot;&quot;, field.onChange, field.onBlur, field.ref,
              aria-invalid, error display, type=&quot;number&quot; value coercion
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFInput.jsx — minimal version" code={`"use client"
import { useFormContext, Controller } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function RHFInput({ name, label, type = "text", placeholder }) {
  const { control } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="space-y-1.5">
          {label && <Label htmlFor={name}>{label}</Label>}

          <Input
            id={name}
            type={type}
            placeholder={placeholder}
            value={field.value ?? ""}   // 1. ?? "" prevents uncontrolled warning
            onChange={field.onChange}   // 2. native event, RHF extracts .target.value
            onBlur={field.onBlur}       // 3. marks field as touched
            ref={field.ref}             // 4. enables auto-focus on validation error
            aria-invalid={!!error}      // 5. accessibility for screen readers
          />

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error.message}
            </p>
          )}
        </div>
      )}
    />
  )
}`} />

            <H3>Why field.value ?? &quot;&quot; ?</H3>
            <P>
              When a form field has no default value, <IL>field.value</IL> is{" "}
              <IL>undefined</IL>. Passing <IL>undefined</IL> to a React input switches it
              from controlled to uncontrolled, triggering a React warning and causing subtle
              bugs. <IL>?? ""</IL> coerces <IL>undefined</IL> and <IL>null</IL> to an empty
              string while leaving real values (including <IL>0</IL> and <IL>false</IL>)
              untouched.
            </P>

            <H3>The type=&quot;number&quot; trap</H3>
            <P>
              HTML inputs always return strings. <IL>{"<input type=\"number\">"}</IL> reads
              as a string too — your form stores <IL>"42"</IL> not <IL>42</IL>. Zod&apos;s{" "}
              <IL>z.number()</IL> rejects strings, so validation always fails. Two fixes:
            </P>

            <InteractiveCodeBlock label="Fixing type=number value coercion" code={`// Fix 1: Extract valueAsNumber in onChange
<Input
  type="number"
  value={field.value ?? ""}
  onChange={e => field.onChange(e.target.valueAsNumber)}
  // Now field.value is a real number (or NaN when empty)
/>

// Fix 2: Use z.coerce.number() in your Zod schema
// This coerces "42" → 42 automatically during validation
const schema = z.object({
  age: z.coerce.number().min(1).max(120),
})

// Fix 3: Use valueAsNumber in the register options (if using register instead of Controller)
<input {...register("age", { valueAsNumber: true })} type="number" />

// Best practice: use Fix 1 + Fix 2 together for robustness`} />

            <Collapsible title="Full production version — adornments, helper text, required indicator, aria">
              <InteractiveCodeBlock label="RHFInput.jsx — production" code={`"use client"
import { useFormContext, Controller } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFInput({
  name, label, type = "text", placeholder,
  helperText, startAdornment, endAdornment,
  required, disabled, className,
}) {
  const { control } = useFormContext()

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => {
        // Use unique IDs to link label, input, error, and helper text
        // This is required for screen-reader accessibility
        const id = \`field-\${name}\`
        const errorId = \`\${id}-error\`
        const helperId = \`\${id}-helper\`
        // aria-describedby chains multiple IDs so the screen reader reads both
        const describedBy = [
          error && errorId,
          helperText && !error && helperId,
        ].filter(Boolean).join(" ")

        return (
          <div className={cn("space-y-1.5", className)}>
            {label && (
              <Label htmlFor={id} className={cn(error && "text-destructive")}>
                {label}
                {required && <span className="text-destructive ml-1" aria-hidden="true">*</span>}
              </Label>
            )}

            <div className="relative flex items-center">
              {startAdornment && (
                // pointer-events-none so clicking the icon still focuses the input
                <div className="pointer-events-none absolute left-3 text-muted-foreground">
                  {startAdornment}
                </div>
              )}

              <Input
                id={id}
                type={type}
                placeholder={placeholder}
                disabled={disabled}
                aria-invalid={!!error}
                aria-describedby={describedBy || undefined}
                aria-required={required}
                ref={field.ref}
                name={field.name}
                value={field.value ?? ""}
                onBlur={field.onBlur}
                onChange={e =>
                  field.onChange(
                    type === "number" ? e.target.valueAsNumber : e.target.value
                  )
                }
                className={cn(
                  startAdornment && "pl-9",
                  endAdornment && "pr-9",
                  error && "border-destructive focus-visible:ring-destructive",
                )}
              />

              {endAdornment && (
                <div className="absolute right-3 text-muted-foreground">
                  {endAdornment}
                </div>
              )}
            </div>

            {helperText && !error && (
              <p id={helperId} className="text-xs text-muted-foreground">{helperText}</p>
            )}
            {error && (
              <p id={errorId} role="alert" className="text-xs text-destructive font-medium">
                {error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}`} />
            </Collapsible>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 2 — SELECT
            ══════════════════════════════════════ */}
            <H2 id="level2">Level 2 — Select / Dropdown</H2>

            <P>
              Select components are the first case where you can&apos;t use <IL>register</IL>.
              shadcn&apos;s <IL>Select</IL> exposes <IL>onValueChange</IL> (passes the selected
              value directly) instead of a native <IL>onChange</IL> event. Understanding this
              difference is the key skill at this level.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              onValueChange vs onChange, value prop on Select, options array shape,
              empty-string placeholder trick, ref on SelectTrigger
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFSelect.jsx" code={`"use client"
import { useFormContext, Controller } from "react-hook-form"
import {
  Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

// Expected options shape:
// [{ value: "us", label: "United States" }, { value: "gb", label: "UK" }]

export function RHFSelect({ name, label, options = [], placeholder = "Select..." }) {
  const { control } = useFormContext()

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="space-y-1.5">
          {label && (
            <Label className={cn(error && "text-destructive")}>
              {label}
            </Label>
          )}

          {/*
            WHY onValueChange and not onChange?
            ─────────────────────────────────────────────────────────────
            shadcn's Select does NOT fire a synthetic DOM event.
            It fires onValueChange(value: string) — the selected value directly.

            If you wire onChange={field.onChange}, it receives a React event
            object from a hidden internal <button>, not a string. You'd store
            the event object in RHF, which breaks validation.

            Always use: onValueChange={field.onChange}
            ─────────────────────────────────────────────────────────────
          */}
          <Select
            value={field.value ?? ""}
            onValueChange={field.onChange}
            disabled={field.disabled}
          >
            {/*
              Wiring ref to SelectTrigger (the focusable element).
              RHF needs this to auto-focus the field on validation error.
            */}
            <SelectTrigger
              ref={field.ref}
              aria-invalid={!!error}
              className={cn(error && "border-destructive focus:ring-destructive")}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>

            <SelectContent>
              {options.map(opt => (
                <SelectItem
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                >
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {error && (
            <p role="alert" className="text-sm text-destructive">{error.message}</p>
          )}
        </div>
      )}
    />
  )
}

// Usage:
// <RHFSelect name="country" label="Country" options={COUNTRY_OPTIONS} />`} />

            <ConceptHighlight title="The empty-string placeholder trick" type="warning">
              shadcn Select shows the <IL>placeholder</IL> when <IL>value</IL> is an empty
              string or <IL>undefined</IL>. Never set <IL>value=""</IL> as a valid option
              because the component uses empty string internally to represent &quot;nothing
              selected&quot;. Start your real option values from something non-empty like{" "}
              <IL>"us"</IL>, <IL>"active"</IL>, etc.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 3 — CHECKBOX & SWITCH
            ══════════════════════════════════════ */}
            <H2 id="level3">Level 3 — Checkbox & Switch (Boolean Fields)</H2>

            <P>
              Boolean inputs have a completely different prop API from text inputs. They use{" "}
              <IL>checked</IL> instead of <IL>value</IL>, and shadcn fires{" "}
              <IL>onCheckedChange(boolean)</IL> instead of <IL>onChange</IL>.
              Getting this wrong causes silent bugs where the checkbox never toggles.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              checked vs value, onCheckedChange, !! coercion for boolean safety,
              side-by-side label layout, indeterminate state
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFCheckbox.jsx" code={`"use client"
import { useFormContext, Controller } from "react-hook-form"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function RHFCheckbox({ name, label, helperText, disabled }) {
  const { control } = useFormContext()

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="space-y-1">
          <div className="flex items-start gap-3">
            {/*
              KEY DIFFERENCES vs Input:
              1. checked={!!field.value}  — NOT value={field.value}
                 Checkbox reads checked, not value.
                 !! coerces undefined/null/0 → false safely.

              2. onCheckedChange={field.onChange}  — NOT onChange
                 Checkbox fires onCheckedChange(boolean) directly.
                 Not a DOM event — the boolean IS the new value.

              3. No field.value ?? "" — booleans don't need the empty string fallback
            */}
            <Checkbox
              id={name}
              ref={field.ref}
              checked={!!field.value}
              onCheckedChange={field.onChange}
              disabled={disabled}
              aria-invalid={!!error}
            />
            <div className="leading-tight">
              {label && (
                <Label htmlFor={name} className="cursor-pointer leading-snug">
                  {label}
                </Label>
              )}
              {helperText && (
                <p className="text-xs text-muted-foreground mt-0.5">{helperText}</p>
              )}
            </div>
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive pl-7">{error.message}</p>
          )}
        </div>
      )}
    />
  )
}`} />

            <InteractiveCodeBlock label="RHFSwitch.jsx — identical pattern, different component" code={`"use client"
import { useFormContext, Controller } from "react-hook-form"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function RHFSwitch({ name, label, helperText, disabled }) {
  const { control } = useFormContext()

  return (
    <Controller name={name} control={control}
      render={({ field }) => (
        // Switch has no error UI — typically used for preferences, not validated fields.
        // Add error handling if needed for your use case.
        <div className="flex items-center justify-between gap-4">
          <div>
            <Label className="cursor-pointer">{label}</Label>
            {helperText && (
              <p className="text-xs text-muted-foreground mt-0.5">{helperText}</p>
            )}
          </div>
          <Switch
            ref={field.ref}
            checked={!!field.value}
            onCheckedChange={field.onChange}
            onBlur={field.onBlur}
            disabled={disabled}
          />
        </div>
      )}
    />
  )
}`} />

            <H3>Checkbox Group — storing an array of strings</H3>
            <P>
              A group of related checkboxes (e.g., &quot;select all that apply&quot;) stores
              a <IL>string[]</IL> in one field. The toggle logic must never mutate the
              existing array — always create a new one.
            </P>

            <InteractiveCodeBlock label="RHFCheckboxGroup.jsx — array of checked values" code={`export function RHFCheckboxGroup({ name, label, options }) {
  const { control } = useFormContext()

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => {
        // field.value is string[] — e.g. ["react", "vue"]
        const selected = field.value ?? []

        const toggle = (value) => {
          if (selected.includes(value)) {
            // Remove — filter returns NEW array, never mutate
            field.onChange(selected.filter(v => v !== value))
          } else {
            // Add — spread creates NEW array
            field.onChange([...selected, value])
          }
        }

        return (
          <div className="space-y-2">
            <Label className={error ? "text-destructive" : ""}>{label}</Label>
            <div className="grid grid-cols-2 gap-2">
              {options.map(opt => (
                <div key={opt.value} className="flex items-center gap-2">
                  <Checkbox
                    id={\`\${name}-\${opt.value}\`}
                    checked={selected.includes(opt.value)}
                    onCheckedChange={() => toggle(opt.value)}
                  />
                  <Label htmlFor={\`\${name}-\${opt.value}\`}>{opt.label}</Label>
                </div>
              ))}
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
          </div>
        )
      }}
    />
  )
}`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 4 — DATE PICKER
            ══════════════════════════════════════ */}
            <H2 id="level4">Level 4 — Date Picker</H2>

            <P>
              Date pickers introduce two new challenges: storing a <IL>Date</IL> object
              (not a string) in the field, and managing local UI state (popover open/closed)
              that is separate from the form value.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              Date objects in RHF, local UI state inside a custom component, popover management,
              date formatting for display, buttonVariants on PopoverTrigger (base-ui gotcha)
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFDatePicker.jsx" code={`"use client"
import { useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { buttonVariants } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFDatePicker({ name, label, placeholder = "Pick a date", minDate, maxDate }) {
  const { control } = useFormContext()

  // ─── Local UI state (separate from form state) ───────────────────
  // The popover open/closed state is NOT a form value.
  // It's purely UI. We manage it with useState inside this component.
  // This does NOT cause the form to re-render — only this component re-renders.
  const [open, setOpen] = useState(false)

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="space-y-1.5">
          {label && (
            <Label className={cn(error && "text-destructive")}>{label}</Label>
          )}

          <Popover open={open} onOpenChange={setOpen}>
            {/*
              ⚠ CRITICAL: shadcn v4 uses @base-ui/react for Popover.
              PopoverTrigger renders its own <button> element internally.
              If you wrap it with <Button> (also renders <button>),
              you get nested buttons: <button><button>...</button></button>
              This is invalid HTML and causes a React hydration error.

              SOLUTION: apply buttonVariants() CSS classes DIRECTLY to
              PopoverTrigger instead of nesting a <Button> inside it.
            */}
            <PopoverTrigger
              ref={field.ref}
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-full justify-start text-left font-normal",
                !field.value && "text-muted-foreground",
                error && "border-destructive focus:ring-destructive"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {field.value
                ? format(field.value, "PPP")  // e.g. "April 9th, 2026"
                : placeholder
              }
            </PopoverTrigger>

            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={(date) => {
                  field.onChange(date)   // stores Date object in RHF
                  setOpen(false)         // close popover on selection
                }}
                fromDate={minDate}
                toDate={maxDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          {error && (
            <p role="alert" className="text-sm text-destructive">{error.message}</p>
          )}
        </div>
      )}
    />
  )
}

// Zod schema for Date fields:
// date: z.date({ required_error: "Please select a date" })
//
// If receiving from a form POST (string), use:
// date: z.coerce.date()  — coerces ISO string → Date`} />

            <ConceptHighlight title="Local state vs form state — a critical distinction" type="warning">
              <strong>Form state</strong> = what you want in the final submit payload. Managed by RHF via <IL>field.value</IL> / <IL>field.onChange</IL>.<br /><br />
              <strong>Local UI state</strong> = display-only state that affects how the component looks but not the form data. Managed by <IL>useState</IL> inside the component.<br /><br />
              Examples of local UI state: popover open, dropdown open, password visible, hover state, focused tab. Never put these in RHF.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 5 — MULTI-SELECT
            ══════════════════════════════════════ */}
            <H2 id="level5">Level 5 — Multi-Select (Array Values)</H2>

            <P>
              Multi-select fields store a <IL>string[]</IL>. The critical rule: never
              mutate the array. Always create a new one. React and RHF both rely on reference
              equality to detect changes — mutating the existing array won&apos;t trigger a
              re-render.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              Array values in RHF, immutability rule, toggle logic, badge display,
              buttonVariants on PopoverTrigger, custom search inside popover
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFMultiSelect.jsx" code={`"use client"
import { useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { Check, ChevronsUpDown, X } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function RHFMultiSelect({ name, label, options = [], placeholder = "Select..." }) {
  const { control } = useFormContext()
  const [open, setOpen] = useState(false)

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => {
        // field.value is string[] or undefined
        const selected = field.value ?? []

        // ─── Toggle — THE IMMUTABILITY RULE ──────────────────────
        // Always return a NEW array. Never push() or splice() on the existing one.
        const toggle = (value) => {
          const next = selected.includes(value)
            ? selected.filter(v => v !== value)   // new array without value
            : [...selected, value]                 // new array with value added
          field.onChange(next)
        }

        const removeOne = (e, value) => {
          e.stopPropagation()  // don't open the popover when clicking X
          field.onChange(selected.filter(v => v !== value))
        }

        const selectedLabels = options
          .filter(o => selected.includes(o.value))

        return (
          <div className="space-y-1.5">
            {label && <Label className={cn(error && "text-destructive")}>{label}</Label>}

            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger
                ref={field.ref}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full justify-between h-auto min-h-10 font-normal",
                  error && "border-destructive"
                )}
              >
                {selectedLabels.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {selectedLabels.map(opt => (
                      <Badge key={opt.value} variant="secondary" className="py-0">
                        {opt.label}
                        <button
                          type="button"
                          onClick={e => removeOne(e, opt.value)}
                          className="ml-1 hover:text-destructive"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <span className="text-muted-foreground">{placeholder}</span>
                )}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </PopoverTrigger>

              <PopoverContent className="w-full p-1" align="start">
                {options.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggle(opt.value)}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent"
                  >
                    <Check
                      className={cn(
                        "h-4 w-4",
                        selected.includes(opt.value) ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {opt.label}
                  </button>
                ))}
              </PopoverContent>
            </Popover>

            {error && (
              <p role="alert" className="text-sm text-destructive">{error.message}</p>
            )}
          </div>
        )
      }}
    />
  )
}`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 6 — TAG INPUT
            ══════════════════════════════════════ */}
            <H2 id="level6">Level 6 — Tag Input (Hybrid Local + RHF State)</H2>

            <P>
              A tag input lets users type a value, press Enter or comma to confirm it as a
              tag, and click to remove. The <em>in-progress text</em> is local state; the{" "}
              <em>confirmed tags array</em> is the RHF value.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              Hybrid state (local inputValue + RHF tags[]), keyboard event handling
              (Enter, Backspace, comma), paste with split, max items limit
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFTagInput.jsx" code={`"use client"
import { useState, useRef } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function RHFTagInput({ name, label, placeholder = "Type and press Enter", max = 10 }) {
  const { control } = useFormContext()

  // ─── Local state: the text being typed right now ──────────────────
  // This is NEVER stored in RHF. It's only a staging area.
  // Once confirmed (Enter/comma), it moves to field.value (the tags array).
  const [inputValue, setInputValue] = useState("")
  const inputRef = useRef(null)

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => {
        const tags = field.value ?? []

        const addTag = (raw) => {
          const tag = raw.trim().toLowerCase()
          if (!tag || tags.includes(tag) || tags.length >= max) return
          field.onChange([...tags, tag])  // new array — immutability rule
          setInputValue("")
        }

        const removeTag = (tag) => {
          field.onChange(tags.filter(t => t !== tag))
        }

        const handleKeyDown = (e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault()  // prevent form submit on Enter
            addTag(inputValue)
          }
          if (e.key === "Backspace" && !inputValue && tags.length > 0) {
            // Remove last tag when backspace pressed in empty input
            removeTag(tags[tags.length - 1])
          }
        }

        const handlePaste = (e) => {
          e.preventDefault()
          // Allow pasting comma-separated tags: "react,vue,angular"
          const pasted = e.clipboardData.getData("text")
          pasted.split(",").forEach(part => addTag(part))
        }

        return (
          <div className="space-y-1.5">
            {label && <label className={cn("text-sm font-medium", error && "text-destructive")}>{label}</label>}

            <div
              className={cn(
                "flex flex-wrap gap-1.5 rounded-md border border-input bg-background p-2 min-h-10",
                "cursor-text focus-within:ring-2 focus-within:ring-ring",
                error && "border-destructive focus-within:ring-destructive"
              )}
              onClick={() => inputRef.current?.focus()}
            >
              {tags.map(tag => (
                <Badge key={tag} variant="secondary" className="flex items-center gap-1 py-0.5">
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}

              <input
                ref={el => {
                  inputRef.current = el
                  field.ref(el)  // also wire field.ref for focus-on-error
                }}
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onPaste={handlePaste}
                onBlur={() => {
                  if (inputValue) addTag(inputValue)  // commit on blur
                  field.onBlur()
                }}
                placeholder={tags.length === 0 ? placeholder : ""}
                disabled={tags.length >= max}
                className="flex-1 min-w-[120px] bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>

            <p className="text-xs text-muted-foreground">
              {tags.length}/{max} tags • Press Enter or comma to add
            </p>
            {error && (
              <p role="alert" className="text-sm text-destructive">{error.message}</p>
            )}
          </div>
        )
      }}
    />
  )
}`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 7 — FILE UPLOAD
            ══════════════════════════════════════ */}
            <H2 id="level7">Level 7 — File Upload (File Objects)</H2>

            <P>
              File inputs are uncontrolled by nature — browsers block setting their value
              programmatically. The trick is to use a hidden <IL>{"<input type=\"file\">"}</IL>
              triggered via a ref, and store the <IL>File[]</IL> array in RHF manually.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              File objects in RHF (not strings), hidden input + ref trick, drag-and-drop
              events, FileList → Array conversion, file type and size validation
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFFileUpload.jsx" code={`"use client"
import { useRef, useState } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { Upload, X, File } from "lucide-react"
import { cn } from "@/lib/utils"

export function RHFFileUpload({ name, label, accept, multiple = false, maxSizeMB = 5 }) {
  const { control } = useFormContext()
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => {
        const files = field.value ?? []

        // Process raw FileList or File[] from input/drop
        const handleFiles = (fileList) => {
          const arr = Array.from(fileList)  // FileList is not a real array
          const valid = arr.filter(f => f.size <= maxSizeMB * 1024 * 1024)
          field.onChange(multiple ? [...files, ...valid] : valid)
        }

        const removeFile = (index) => {
          const next = files.filter((_, i) => i !== index)
          field.onChange(next)
          // Clear the hidden input so the same file can be re-selected
          if (inputRef.current) inputRef.current.value = ""
        }

        return (
          <div className="space-y-2">
            {label && <label className={cn("text-sm font-medium", error && "text-destructive")}>{label}</label>}

            {/*
              Hidden native file input.
              We NEVER display it — we trigger it via inputRef.current.click()
              from the drop zone or button.
            */}
            <input
              ref={el => {
                inputRef.current = el
                field.ref(el)  // wire for focus-on-error
              }}
              type="file"
              accept={accept}
              multiple={multiple}
              className="sr-only"  // visually hidden but accessible
              onChange={e => handleFiles(e.target.files)}
              onBlur={field.onBlur}
            />

            {/* Visible drop zone */}
            <div
              className={cn(
                "rounded-lg border-2 border-dashed p-6 text-center cursor-pointer transition-colors",
                dragging
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50",
                error && "border-destructive"
              )}
              onClick={() => inputRef.current?.click()}
              onDragOver={e => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={e => {
                e.preventDefault()
                setDragging(false)
                handleFiles(e.dataTransfer.files)
              }}
            >
              <Upload className="mx-auto h-6 w-6 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                Drag & drop or <span className="text-primary font-medium">click to browse</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Max {maxSizeMB}MB per file
              </p>
            </div>

            {/* File list */}
            {files.length > 0 && (
              <ul className="space-y-1">
                {files.map((file, i) => (
                  <li key={i} className="flex items-center gap-2 rounded-md border border-border bg-muted/20 px-3 py-2">
                    <File className="h-4 w-4 text-muted-foreground shrink-0" />
                    <span className="flex-1 text-sm truncate">{file.name}</span>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {(file.size / 1024).toFixed(0)} KB
                    </span>
                    <button type="button" onClick={() => removeFile(i)}
                      className="text-muted-foreground hover:text-destructive">
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
          </div>
        )
      }}
    />
  )
}

// Zod schema for file validation:
// file: z.instanceof(File).refine(f => f.size < 5_000_000, "Max 5MB")
//
// Or for array:
// files: z.array(z.instanceof(File)).min(1, "At least one file required")`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 8 — OTP INPUT
            ══════════════════════════════════════ */}
            <H2 id="level8">Level 8 — OTP / PIN Input</H2>

            <P>
              An OTP input renders multiple individual digit boxes. The form value is a
              single joined string (e.g., <IL>"123456"</IL>). Managing focus navigation
              between boxes requires a ref array and keyboard event handling.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              Ref arrays for multi-element focus, auto-advance on input, Backspace navigation,
              paste handler, joining individual chars into a single string value
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFOTPInput.jsx" code={`"use client"
import { useRef } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { cn } from "@/lib/utils"

export function RHFOTPInput({ name, label, length = 6 }) {
  const { control } = useFormContext()

  // One ref per digit box — useRef stores array, no re-renders on focus change
  const refs = useRef(Array(length).fill(null))

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => {
        // field.value is a string like "12356" or "" when empty
        const chars = (field.value ?? "").split("")

        const updateAt = (index, char) => {
          const next = Array(length).fill("")
          chars.forEach((c, i) => { next[i] = c })
          next[index] = char
          // Store as a joined string — the form value is one string, not an array
          field.onChange(next.join("").replace(/[^0-9]/g, ""))
        }

        const handleInput = (e, index) => {
          const val = e.target.value.replace(/[^0-9]/g, "").slice(-1)
          updateAt(index, val)
          // Auto-advance to next box when a digit is entered
          if (val && index < length - 1) {
            refs.current[index + 1]?.focus()
          }
        }

        const handleKeyDown = (e, index) => {
          if (e.key === "Backspace") {
            if (chars[index]) {
              updateAt(index, "")
            } else if (index > 0) {
              // Move back and clear the previous box
              updateAt(index - 1, "")
              refs.current[index - 1]?.focus()
            }
          }
          if (e.key === "ArrowLeft" && index > 0) refs.current[index - 1]?.focus()
          if (e.key === "ArrowRight" && index < length - 1) refs.current[index + 1]?.focus()
        }

        const handlePaste = (e) => {
          e.preventDefault()
          const pasted = e.clipboardData.getData("text").replace(/[^0-9]/g, "").slice(0, length)
          field.onChange(pasted.padEnd(length, "").slice(0, length).trimEnd())
          // Focus last filled box or last box
          const lastIndex = Math.min(pasted.length, length - 1)
          refs.current[lastIndex]?.focus()
        }

        return (
          <div className="space-y-3">
            {label && <label className={cn("text-sm font-medium", error && "text-destructive")}>{label}</label>}

            <div className="flex gap-2">
              {Array.from({ length }).map((_, i) => (
                <input
                  key={i}
                  ref={el => {
                    refs.current[i] = el
                    if (i === 0) field.ref(el)  // only first box for focus-on-error
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={chars[i] ?? ""}
                  onChange={e => handleInput(e, i)}
                  onKeyDown={e => handleKeyDown(e, i)}
                  onPaste={handlePaste}
                  onFocus={e => e.target.select()}  // select content on focus for easy replace
                  onBlur={i === length - 1 ? field.onBlur : undefined}
                  className={cn(
                    "h-12 w-10 rounded-md border border-input bg-background text-center text-lg font-mono",
                    "focus:outline-none focus:ring-2 focus:ring-ring",
                    chars[i] && "border-primary bg-primary/5",
                    error && "border-destructive focus:ring-destructive"
                  )}
                />
              ))}
            </div>

            {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
          </div>
        )
      }}
    />
  )
}`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                LEVEL 9 — ASYNC COMBOBOX
            ══════════════════════════════════════ */}
            <H2 id="level9">Level 9 — Async Combobox (Search + Debounce)</H2>

            <P>
              The most complex custom component. Combines: popover UI, local search string,
              debounced API calls, async results state, loading state — while storing only
              the selected value in RHF.
            </P>

            <ConceptHighlight title="New concepts at this level" type="info">
              Debounced async search, multiple local state variables alongside one RHF value,
              loading skeleton, empty state, pre-loading selected item label, abort controller
            </ConceptHighlight>

            <InteractiveCodeBlock label="RHFAsyncCombobox.jsx" code={`"use client"
import { useState, useEffect, useRef } from "react"
import { useFormContext, Controller } from "react-hook-form"
import { Check, ChevronsUpDown, Loader2 } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function RHFAsyncCombobox({ name, label, fetchOptions, placeholder = "Search..." }) {
  const { control } = useFormContext()

  // ─── All local UI state — none of this goes into RHF ─────────────
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")           // live search text
  const [options, setOptions] = useState([])         // fetched results
  const [loading, setLoading] = useState(false)
  const [selectedLabel, setSelectedLabel] = useState("") // display text for selected value
  const debounceRef = useRef(null)
  const abortRef = useRef(null)  // AbortController ref to cancel in-flight requests

  // Only trigger search when the popover is open and search text changes
  useEffect(() => {
    if (!open) return

    // Cancel previous debounce timer
    clearTimeout(debounceRef.current)

    if (!search.trim()) {
      setOptions([])
      return
    }

    debounceRef.current = setTimeout(async () => {
      // Cancel previous in-flight request
      abortRef.current?.abort()
      abortRef.current = new AbortController()

      setLoading(true)
      try {
        const results = await fetchOptions(search, abortRef.current.signal)
        setOptions(results)  // [{ value: "...", label: "..." }]
      } catch (err) {
        if (err.name !== "AbortError") setOptions([])
      } finally {
        setLoading(false)
      }
    }, 300)  // 300ms debounce — don't spam the API on every keystroke

    return () => clearTimeout(debounceRef.current)
  }, [search, open, fetchOptions])

  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => {
        const handleSelect = (opt) => {
          field.onChange(opt.value)    // store the VALUE in RHF
          setSelectedLabel(opt.label)  // store label locally for display only
          setOpen(false)
          setSearch("")
          setOptions([])
        }

        return (
          <div className="space-y-1.5">
            {label && <label className={cn("text-sm font-medium", error && "text-destructive")}>{label}</label>}

            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger
                ref={field.ref}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full justify-between font-normal",
                  !field.value && "text-muted-foreground",
                  error && "border-destructive"
                )}
              >
                {field.value ? selectedLabel || field.value : placeholder}
                <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
              </PopoverTrigger>

              <PopoverContent className="w-full p-2" align="start">
                <input
                  autoFocus
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Type to search..."
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none mb-2"
                />

                {loading && (
                  <div className="flex items-center justify-center py-4">
                    <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                  </div>
                )}

                {!loading && options.length === 0 && search && (
                  <p className="py-4 text-center text-sm text-muted-foreground">No results found</p>
                )}

                {!loading && !search && (
                  <p className="py-4 text-center text-sm text-muted-foreground">Start typing to search</p>
                )}

                {options.map(opt => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelect(opt)}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-accent"
                  >
                    <Check className={cn("h-4 w-4", field.value === opt.value ? "opacity-100" : "opacity-0")} />
                    {opt.label}
                  </button>
                ))}
              </PopoverContent>
            </Popover>

            {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
          </div>
        )
      }}
    />
  )
}

// Usage:
// const searchUsers = async (q, signal) => {
//   const res = await fetch(\`/api/users?q=\${q}\`, { signal })
//   return res.json()  // [{ value: "123", label: "Alice Smith" }]
// }
// <RHFAsyncCombobox name="userId" label="User" fetchOptions={searchUsers} />`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                CUSTOM FORMPROVIDER
            ══════════════════════════════════════ */}
            <H2 id="formprovider" icon={Layers}>Custom FormProvider Pattern</H2>

            <P>
              RHF ships a <IL>FormProvider</IL> that exposes the form methods via context.
              Wrapping it in your own component lets you centralize the <IL>{"<form>"}</IL>
              element, wiring, and any global behavior (toast on error, analytics events).
            </P>

            <InteractiveCodeBlock label="FormProvider.jsx — the wrapper" code={`"use client"
import { FormProvider as RHFFormProvider } from "react-hook-form"
import { cn } from "@/lib/utils"

export function FormProvider({ children, methods, onSubmit, className, noForm = false }) {
  // Wire up handleSubmit once here — form authors don't need to know about it
  const handleSubmit = methods.handleSubmit(onSubmit)

  if (noForm) {
    // noForm=true: no <form> element — use this when embedding RHF inside
    // another form, or when building a multi-step form where each step
    // is a separate useForm but shares context.
    return (
      <RHFFormProvider {...methods}>
        <div className={cn("space-y-6", className)}>{children}</div>
      </RHFFormProvider>
    )
  }

  return (
    <RHFFormProvider {...methods}>
      <form onSubmit={handleSubmit} noValidate className={cn("space-y-6", className)}>
        {children}
      </form>
    </RHFFormProvider>
  )
}

// Usage:
// const methods = useForm({ resolver: zodResolver(schema) })
//
// <FormProvider methods={methods} onSubmit={handleSubmit}>
//   <RHFInput name="email" label="Email" />
//   <Button type="submit">Submit</Button>
// </FormProvider>`} />

            <ConceptHighlight title="Why noValidate on the form element?" type="info">
              <IL>noValidate</IL> disables the browser&apos;s built-in HTML5 validation
              (required, type=email, pattern, etc.). Without it, the browser shows its own
              validation bubbles before RHF/Zod gets a chance to run. Since you&apos;re
              using Zod for all validation, you want RHF to be in full control. Always add{" "}
              <IL>noValidate</IL> when using schema validation.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                ASYNC VALIDATION
            ══════════════════════════════════════ */}
            <H2 id="async-validation" icon={Zap}>Async Validation — Complete Guide</H2>

            <P>
              Async validation lets you check values against a server — username uniqueness,
              email existence, coupon validity, postal code lookup. It runs after the sync
              Zod schema passes, so you only hit the network when the format is already valid.
            </P>

            <ConceptHighlight title="When async validation runs" type="info">
              RHF runs validation in this order:<br />
              <strong>1.</strong> Sync rules (Zod schema / <IL>validate</IL> functions that return synchronously)<br />
              <strong>2.</strong> Async rules (any <IL>validate</IL> function that returns a Promise)<br /><br />
              If step 1 fails, step 2 is skipped. You never make a network call for a malformed email.
            </ConceptHighlight>

            <H3>Technique 1 — validate option (simplest)</H3>
            <P>
              The <IL>validate</IL> key in Controller&apos;s <IL>rules</IL> prop accepts
              async functions. Return a string to show as an error, or <IL>true</IL>/
              <IL>undefined</IL> for valid. RHF automatically handles the Promise — no
              loading state management needed.
            </P>

            <InteractiveCodeBlock label="Basic async validate" code={`<Controller
  name="username"
  control={control}
  rules={{
    validate: {
      // Sync check first (runs before async)
      minLength: v => v.length >= 3 || "At least 3 characters",

      // Async check — return Promise<string | true>
      isAvailable: async (value) => {
        const res = await fetch(\`/api/check-username?q=\${encodeURIComponent(value)}\`)
        const { available } = await res.json()
        return available || "Username is already taken"
      },
    },
  }}
  render={({ field, fieldState: { error } }) => (
    <div>
      <Input {...field} />
      {error && <p className="text-destructive text-sm">{error.message}</p>}
    </div>
  )}
/>`} />

            <H3>Technique 2 — Debounced async validate (production pattern)</H3>
            <P>
              Without debouncing, every keystroke fires a network request. With debouncing,
              you wait for the user to stop typing before checking. This requires a closure
              over a timeout ref — the cleanest way is to build it inside a custom hook.
            </P>

            <InteractiveCodeBlock label="useDebouncedValidate hook" code={`import { useRef, useCallback } from "react"

// Returns a validate function that only fires after the user stops typing
export function useDebouncedValidate(asyncFn, delay = 500) {
  const timerRef = useRef(null)
  const pendingRef = useRef(null)  // stores resolve of the most recent call

  return useCallback((value) => {
    // Cancel the previous scheduled check
    clearTimeout(timerRef.current)

    // Cancel the pending promise resolution
    if (pendingRef.current) {
      pendingRef.current("skipped")  // resolve old promise with neutral value
    }

    return new Promise((resolve) => {
      pendingRef.current = resolve

      timerRef.current = setTimeout(async () => {
        pendingRef.current = null
        try {
          const result = await asyncFn(value)
          resolve(result)
        } catch {
          resolve(true)  // network error = don't block the user
        }
      }, delay)
    })
  }, [asyncFn, delay])
}

// Usage in component:
const checkUsername = useCallback(async (value) => {
  if (!value || value.length < 3) return true
  const res = await fetch(\`/api/check-username?q=\${encodeURIComponent(value)}\`)
  const { available } = await res.json()
  return available || "Username is already taken"
}, [])

const debouncedCheck = useDebouncedValidate(checkUsername, 400)

<Controller
  name="username"
  control={control}
  rules={{ validate: { isAvailable: debouncedCheck } }}
  render={...}
/>`} />

            <H3>Technique 3 — Loading state while validating</H3>
            <P>
              RHF doesn&apos;t expose a per-field &quot;validating&quot; state. You need
              to track it yourself using <IL>useState</IL> inside the component. The
              validate function sets loading to <IL>true</IL> before the fetch and{" "}
              <IL>false</IL> after.
            </P>

            <InteractiveCodeBlock label="Async validate with loading spinner" code={`"use client"
import { useState, useRef } from "react"
import { useFormContext, useController } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Loader2, Check, X } from "lucide-react"

export function RHFUsernameInput({ name, label }) {
  const { control } = useFormContext()
  const [validating, setValidating] = useState(false)
  const debounceRef = useRef(null)

  const validate = (value) => {
    clearTimeout(debounceRef.current)
    if (!value || value.length < 3) return true

    return new Promise((resolve) => {
      debounceRef.current = setTimeout(async () => {
        setValidating(true)
        try {
          const res = await fetch(\`/api/check-username?q=\${encodeURIComponent(value)}\`)
          const { available } = await res.json()
          resolve(available || "Username is already taken")
        } catch {
          resolve(true)  // don't block on network error
        } finally {
          setValidating(false)
        }
      }, 400)
    })
  }

  const { field, fieldState: { error, isTouched } } = useController({
    name,
    control,
    rules: { validate },
  })

  // Show green tick when touched, valid, and not currently validating
  const showSuccess = isTouched && !error && !validating && field.value?.length >= 3

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">{label}</label>
      <div className="relative">
        <Input
          ref={field.ref}
          value={field.value ?? ""}
          onChange={field.onChange}
          onBlur={field.onBlur}
          aria-invalid={!!error}
          className={cn(
            "pr-9",
            error && "border-destructive",
            showSuccess && "border-green-500"
          )}
        />
        {/* Status icon in right adornment */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {validating && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
          {showSuccess && <Check className="h-4 w-4 text-green-500" />}
          {error && !validating && <X className="h-4 w-4 text-destructive" />}
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
      {showSuccess && <p className="text-sm text-green-500">Username is available</p>}
    </div>
  )
}`} />

            <H3>Technique 4 — setError for server-side errors after submit</H3>
            <P>
              Some validations only make sense on the server at submit time — duplicate
              email on registration, stock availability at checkout. Use{" "}
              <IL>setError</IL> inside your submit handler to show server errors as field
              errors.
            </P>

            <InteractiveCodeBlock label="setError — mapping API errors to fields" code={`const { handleSubmit, setError, formState: { isSubmitting } } = useForm({...})

const onSubmit = async (data) => {
  try {
    await createAccount(data)
    router.push("/dashboard")
  } catch (err) {
    if (err.status === 409) {
      // Server says email is already registered
      // setError(fieldName, { type: "server", message })
      setError("email", {
        type: "server",
        message: "An account with this email already exists",
      })
      // Optionally focus the field
      setFocus("email")
      return
    }

    if (err.status === 422 && err.fieldErrors) {
      // Server returned structured field errors
      // e.g. { email: "invalid", username: "taken" }
      Object.entries(err.fieldErrors).forEach(([field, message]) => {
        setError(field, { type: "server", message })
      })
      return
    }

    // Generic server error — show on a virtual "root" field
    setError("root.serverError", {
      type: "server",
      message: "Something went wrong. Please try again.",
    })
  }
}

// Display the root error anywhere in the form:
const { formState: { errors } } = useFormContext()
{errors.root?.serverError && (
  <p role="alert" className="text-destructive text-sm">
    {errors.root.serverError.message}
  </p>
)}`} />

            <H3>Technique 5 — Manual trigger for async re-validation</H3>
            <P>
              By default, RHF only re-validates when the user interacts with the field.
              If your async check depends on another field changing (e.g., the end date must
              be after the start date, checked against a server), trigger re-validation
              programmatically.
            </P>

            <InteractiveCodeBlock label="trigger() — force re-validation" code={`const { trigger } = useFormContext()

// Scenario: changing "startDate" should re-validate "endDate"
// because the server rule is endDate > startDate

<Controller
  name="startDate"
  control={control}
  render={({ field }) => (
    <Calendar
      selected={field.value}
      onSelect={(date) => {
        field.onChange(date)
        // After updating startDate, re-run endDate validation
        // so the "must be after startDate" check reflects the new value
        trigger("endDate")
      }}
    />
  )}
/>

// Can also trigger multiple fields at once:
// trigger(["endDate", "endTime"])

// Or trigger all fields (e.g., after loading form data):
// trigger()  // no args = validate everything`} />

            <H3>Technique 6 — Async validation with Zod (superRefine)</H3>
            <P>
              Zod schemas are synchronous by default. For async Zod validation, use{" "}
              <IL>schema.safeParseAsync()</IL> with a custom resolver, or keep Zod for
              structure and use the <IL>validate</IL> option for async checks (recommended).
            </P>

            <InteractiveCodeBlock label="Async validate alongside Zod resolver" code={`// RECOMMENDED PATTERN:
// 1. Zod handles all structural validation (type, format, required, ranges)
// 2. Controller validate option handles async checks

const schema = z.object({
  username: z.string().min(3).max(30).regex(/^[a-z0-9_]+$/, "Lowercase, numbers, underscores only"),
  email: z.string().email(),
})

// In the form:
const methods = useForm({
  resolver: zodResolver(schema),  // handles structure
})

// In the component:
<Controller
  name="username"
  control={methods.control}
  rules={{
    validate: {
      // Only runs if Zod passes (format is valid)
      // So we never check "abc!" against the server — Zod rejects it first
      available: async (v) => {
        const res = await fetch(\`/api/users/check?username=\${v}\`)
        return (await res.json()).available || "Username taken"
      },
    }
  }}
  render={...}
/>

// WHY this pattern:
// - Zod runs fast (synchronous, no network)
// - Async only runs when Zod passes — prevents wasted API calls
// - Error messages from both sources appear in the same fieldState.error`} />

            <ConceptHighlight title="Async validation summary — which technique to use" type="success">
              <strong>Just checking uniqueness?</strong> Use Technique 1 (validate option) + Technique 2 (debounce).<br />
              <strong>Need a spinner?</strong> Add Technique 3 (local loading state).<br />
              <strong>Server errors on submit?</strong> Use Technique 4 (setError in submit handler).<br />
              <strong>Cross-field async?</strong> Use Technique 5 (trigger()).<br />
              <strong>Complex schema?</strong> Combine Zod for structure + validate for async (Technique 6).
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                CRITICAL MISTAKES
            ══════════════════════════════════════ */}
            <H2 id="mistakes" icon={AlertTriangle}>Critical Mistakes to Avoid</H2>

            <P>
              These are the most common bugs when building custom RHF components —
              most of them cause silent failures with no error message.
            </P>

            <H3>1. Using register for non-native inputs</H3>
            <InteractiveCodeBlock label="❌ Wrong" code={`// register() returns { ref, name, onChange, onBlur }
// These are native DOM event props. Select doesn't use them.
<Select {...register("country")} />
// Result: onChange fires with a DOM event, not a string value.
// field silently stores the event object. Validation always fails.`} />
            <InteractiveCodeBlock label="✅ Correct" code={`// Always use Controller for non-native components
<Controller name="country" control={control}
  render={({ field }) => (
    <Select value={field.value} onValueChange={field.onChange} />
  )}
/>`} />

            <H3>2. Mutating arrays in field.onChange</H3>
            <InteractiveCodeBlock label="❌ Wrong — mutation doesn't trigger re-render" code={`// push() mutates the existing array — React sees the same reference
// RHF doesn't detect the change, component doesn't re-render
field.onChange(field.value.push("newTag"))  // push returns the length!

// Or this — also mutating
const arr = field.value
arr.push("newTag")
field.onChange(arr)  // same reference, no update`} />
            <InteractiveCodeBlock label="✅ Correct — always create a new array" code={`field.onChange([...field.value, "newTag"])  // spread creates new array
field.onChange(field.value.filter(v => v !== "remove-me"))  // filter creates new array
field.onChange(field.value.map(v => v === "old" ? "new" : v))  // map creates new array`} />

            <H3>3. Not passing field.ref — silent focus failure</H3>
            <InteractiveCodeBlock label="❌ Wrong — focus-on-error silently doesn't work" code={`<Input value={field.value} onChange={field.onChange} />
// No ref. When validation fails, the form submits but nothing is focused.
// User doesn't know which field failed.`} />
            <InteractiveCodeBlock label="✅ Correct" code={`<Input ref={field.ref} value={field.value} onChange={field.onChange} />`} />

            <H3>4. Nested buttons — base-ui PopoverTrigger</H3>
            <InteractiveCodeBlock label="❌ Wrong — shadcn v4 (base-ui) PopoverTrigger is already a button" code={`<PopoverTrigger>
  <Button variant="outline">Pick a date</Button>  {/* ← <button><button>... invalid HTML */}
</PopoverTrigger>
// React throws: validateDOMNesting: <button> cannot appear as a descendant of <button>`} />
            <InteractiveCodeBlock label="✅ Correct — apply buttonVariants directly to PopoverTrigger" code={`import { buttonVariants } from "@/components/ui/button"

<PopoverTrigger
  className={cn(buttonVariants({ variant: "outline" }), "w-full justify-start")}
>
  Pick a date
</PopoverTrigger>`} />

            <H3>5. Storing display state in RHF</H3>
            <InteractiveCodeBlock label="❌ Wrong — popover open state is UI, not form data" code={`const { control, setValue } = useFormContext()
// Don't do this:
<Popover open={someField} onOpenChange={v => setValue("popoverOpen", v)} />`} />
            <InteractiveCodeBlock label="✅ Correct — local useState for UI state" code={`const [open, setOpen] = useState(false)
<Popover open={open} onOpenChange={setOpen} />`} />

            <H3>6. Wrong value for field.value ?? fallback</H3>
            <InteractiveCodeBlock label="Common mistakes" code={`// ❌ Don't use || for boolean fields — it coerces false to ""
<Checkbox checked={field.value || false} />
// When field.value is false, this shows "" (falsy), rendering the checkbox unchecked
// but any truthy value also evaluates as checked — coincidentally works, but semantically wrong.

// ✅ Use ?? for boolean fields — only substitutes null/undefined, not false
<Checkbox checked={field.value ?? false} />

// ❌ Don't use ?? "" for boolean fields
<Checkbox checked={field.value ?? ""} />
// When field.value is undefined, checked="" — not a boolean, triggers a React warning.

// ✅ Use !! for coercing to boolean safely
<Checkbox checked={!!field.value} />`} />

            <H3>7. Missing onBlur — validation modes break</H3>
            <InteractiveCodeBlock label="❌ Wrong — onBlur/onTouched mode never fires" code={`<Input value={field.value} onChange={field.onChange} />
// Without onBlur, the field is never marked as touched.
// In mode: "onTouched", errors only appear after blur — so errors never show.`} />
            <InteractiveCodeBlock label="✅ Correct" code={`<Input value={field.value} onChange={field.onChange} onBlur={field.onBlur} />`} />

            <H3>8. Spreading field on a wrapper div</H3>
            <InteractiveCodeBlock label="❌ Wrong" code={`// {...field} spreads ref, name, value, onChange, onBlur onto a div
// div doesn't know what to do with value or onChange
// ref on a div doesn't help focus-on-error
<div {...field}>
  <Input value={field.value} onChange={field.onChange} />
</div>`} />
            <InteractiveCodeBlock label="✅ Correct — spread on the input, not the wrapper" code={`<div>
  <Input {...field} value={field.value ?? ""} />
</div>
// Or be explicit:
<div>
  <Input
    ref={field.ref}
    name={field.name}
    value={field.value ?? ""}
    onChange={field.onChange}
    onBlur={field.onBlur}
  />
</div>`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                PRODUCTION CHECKLIST
            ══════════════════════════════════════ */}
            <H2 id="checklist" icon={CheckCircle2}>Production Checklist</H2>

            <P>Before shipping any custom RHF component, verify each of these:</P>

            <PropTable
              title="Custom component checklist"
              rows={[
                ["field.ref", "Wired to the focusable element", "Required", "Enables focus-on-error and scroll-to-error"],
                ["field.onBlur", "Wired to the component", "Required", "Required for onBlur/onTouched validation modes"],
                ["field.value ?? fallback", "Correct fallback type", "Required", "\"\" for text, false for boolean, [] for arrays, null for dates"],
                ["error.message", "Displayed with role=\"alert\"", "Required", "Screen reader announces the error"],
                ["aria-invalid", "Set when !!error", "Required", "Marks field as invalid for assistive tech"],
                ["aria-describedby", "Links to error and helper text IDs", "Recommended", "Screen reader reads associated text"],
                ["\"use client\"", "At top of file", "Required", "All RHF components use hooks — they are client components"],
                ["Array immutability", "Never mutate, always create new", "Required", "Mutation won't trigger re-render"],
                ["Local state for UI", "useState, not RHF", "Required", "Popover open, search text, hover state — local only"],
                ["buttonVariants trick", "For base-ui PopoverTrigger", "Required", "Avoids nested button hydration error in shadcn v4"],
                ["type=\"number\" coercion", "valueAsNumber or z.coerce.number()", "Required", "Prevents storing string where number expected"],
                ["Controller not register", "For all non-native inputs", "Required", "register only works on native HTML inputs"],
              ]}
            />

            <ConceptHighlight title="The three rules that cover 90% of bugs" type="success">
              <strong>1.</strong> Always use <IL>Controller</IL> (never <IL>register</IL>) for custom components.<br />
              <strong>2.</strong> Never mutate arrays — always return a new one from <IL>field.onChange</IL>.<br />
              <strong>3.</strong> Never store UI state in RHF — use <IL>useState</IL> for anything that isn&apos;t form data.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                USECONTROLLER HOOK
            ══════════════════════════════════════ */}
            <H2 id="usecontroller" icon={Zap}>useController — The Cleaner Alternative to Controller</H2>

            <P>
              <IL>Controller</IL> uses a render-prop pattern — you get <IL>field</IL> and{" "}
              <IL>fieldState</IL> inside a nested function. <IL>useController</IL> is the
              same thing as a hook. The result is exactly identical — same values, same
              behavior. The code is just flatter and easier to read.
            </P>

            <InteractiveCodeBlock label="Controller vs useController — same result, different style" code={`// ─── Controller (render prop) ────────────────────────────────────
export function RHFInput_v1({ name, label }) {
  const { control } = useFormContext()
  return (
    <Controller name={name} control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          <Input {...field} value={field.value ?? ""} aria-invalid={!!error} />
          {error && <p>{error.message}</p>}
        </div>
      )}
    />
  )
}

// ─── useController (hook) — same thing, flatter ──────────────────
export function RHFInput_v2({ name, label }) {
  const { control } = useFormContext()
  const { field, fieldState: { error } } = useController({ name, control })

  return (
    <div>
      <Input {...field} value={field.value ?? ""} aria-invalid={!!error} />
      {error && <p>{error.message}</p>}
    </div>
  )
}

// Both are 100% equivalent. useController is preferred for complex components
// because you can use the field values anywhere in the function body —
// no nesting, no callback scoping issues.`} />

            <P>
              <IL>useController</IL> also lets you use <IL>field</IL> values in
              calculations and effects at the top level of the component, which is impossible
              inside a render prop.
            </P>

            <InteractiveCodeBlock label="useController shines in complex components" code={`export function RHFPasswordInput({ name, label }) {
  const { control } = useFormContext()
  const { field, fieldState: { error } } = useController({ name, control })

  // ✅ Can use field values directly at the top level
  const [show, setShow] = useState(false)
  const strength = getPasswordStrength(field.value ?? "")

  // ✅ Can use in effects without nesting
  useEffect(() => {
    if (field.value?.length > 20) console.warn("Very long password")
  }, [field.value])

  return (
    <div className="space-y-1.5">
      {label && <Label>{label}</Label>}
      <div className="relative">
        <Input
          type={show ? "text" : "password"}
          ref={field.ref}
          value={field.value ?? ""}
          onChange={field.onChange}
          onBlur={field.onBlur}
          aria-invalid={!!error}
        />
        <button
          type="button"
          onClick={() => setShow(s => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {/* Password strength bar — purely derived from field.value */}
      <div className="flex gap-1">
        {[1,2,3,4].map(i => (
          <div key={i} className={\`h-1 flex-1 rounded \${i <= strength ? "bg-primary" : "bg-muted"}\`} />
        ))}
      </div>

      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
    </div>
  )
}`} />

            <ConceptHighlight title="When to use each" type="info">
              Use <IL>Controller</IL> for simple components where the render prop doesn&apos;t
              add visual noise. Use <IL>useController</IL> when you need to reference{" "}
              <IL>field</IL> values in <IL>useEffect</IL>, derived calculations, or
              conditionals at the top of the function — anywhere that nesting makes things
              awkward.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                MORE COMMON COMPONENTS
            ══════════════════════════════════════ */}
            <H2 id="more-components">More Essential Components</H2>

            <H3 id="textarea-counter">Textarea with Character Counter</H3>
            <P>
              A textarea that shows remaining characters. The counter is derived directly
              from <IL>field.value</IL> — no separate state needed.
            </P>

            <InteractiveCodeBlock label="RHFTextarea.jsx" code={`"use client"
import { useController } from "react-hook-form"
import { useFormContext } from "react-hook-form"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFTextarea({ name, label, placeholder, maxLength, rows = 4 }) {
  const { control } = useFormContext()
  const { field, fieldState: { error } } = useController({ name, control })

  const currentLength = (field.value ?? "").length
  const remaining = maxLength ? maxLength - currentLength : null
  // Warn when close to the limit (last 20% of allowed characters)
  const isNearLimit = remaining !== null && remaining < maxLength * 0.2

  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between">
          <Label className={cn(error && "text-destructive")}>{label}</Label>
          {maxLength && (
            <span className={cn(
              "text-xs tabular-nums",
              isNearLimit ? "text-orange-400 font-medium" : "text-muted-foreground",
              remaining === 0 && "text-destructive font-bold"
            )}>
              {remaining} left
            </span>
          )}
        </div>
      )}

      <Textarea
        ref={field.ref}
        value={field.value ?? ""}
        onChange={field.onChange}
        onBlur={field.onBlur}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={!!error}
        className={cn(error && "border-destructive focus-visible:ring-destructive")}
      />

      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
    </div>
  )
}`} />

            <H3 id="radio-group">Radio Group</H3>
            <P>
              Radio groups store a single string value. The key distinction from checkboxes:
              selecting one deselects all others, so you never deal with arrays.
            </P>

            <InteractiveCodeBlock label="RHFRadioGroup.jsx" code={`"use client"
import { useController } from "react-hook-form"
import { useFormContext } from "react-hook-form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function RHFRadioGroup({ name, label, options = [], orientation = "vertical" }) {
  const { control } = useFormContext()
  const { field, fieldState: { error } } = useController({ name, control })

  return (
    <div className="space-y-2">
      {label && <Label className={cn(error && "text-destructive")}>{label}</Label>}

      {/*
        RadioGroup from shadcn uses onValueChange — same pattern as Select.
        It passes the selected value directly, not a DOM event.
        value= controls which item is checked.
      */}
      <RadioGroup
        value={field.value ?? ""}
        onValueChange={field.onChange}
        onBlur={field.onBlur}
        ref={field.ref}
        className={cn(
          orientation === "horizontal" ? "flex flex-wrap gap-4" : "space-y-2"
        )}
      >
        {options.map(opt => (
          <div key={opt.value} className="flex items-center gap-2">
            <RadioGroupItem
              id={\`\${name}-\${opt.value}\`}
              value={opt.value}
              disabled={opt.disabled}
            />
            <Label
              htmlFor={\`\${name}-\${opt.value}\`}
              className="cursor-pointer font-normal"
            >
              {opt.label}
              {opt.description && (
                <span className="block text-xs text-muted-foreground">{opt.description}</span>
              )}
            </Label>
          </div>
        ))}
      </RadioGroup>

      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
    </div>
  )
}

// Usage:
// <RHFRadioGroup
//   name="plan"
//   label="Select plan"
//   options={[
//     { value: "free",  label: "Free",  description: "Up to 3 projects" },
//     { value: "pro",   label: "Pro",   description: "Unlimited projects" },
//   ]}
// />`} />

            <H3 id="slider">Slider / Range Slider</H3>
            <P>
              shadcn&apos;s <IL>Slider</IL> always works with an array. A single-thumb
              slider gets <IL>[value]</IL>, a range slider gets <IL>[min, max]</IL>.
              Normalize your field value to/from an array at the boundary.
            </P>

            <InteractiveCodeBlock label="RHFSlider.jsx — single and range modes" code={`"use client"
import { useFormContext, useController } from "react-hook-form"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"

export function RHFSlider({
  name, label, min = 0, max = 100, step = 1,
  range = false,  // true = dual-thumb range picker
  formatValue = v => v,
}) {
  const { control } = useFormContext()
  const { field, fieldState: { error } } = useController({ name, control })

  // ─── Normalize to array for Slider ───────────────────────────────
  // Single: field.value = 50       → sliderValue = [50]
  // Range:  field.value = [20, 80] → sliderValue = [20, 80]
  const sliderValue = range
    ? (field.value ?? [min, max])
    : [field.value ?? min]

  const handleChange = (vals) => {
    // Normalize back from array to scalar (single) or keep as array (range)
    field.onChange(range ? vals : vals[0])
  }

  return (
    <div className="space-y-3">
      {label && (
        <div className="flex items-center justify-between">
          <Label>{label}</Label>
          <span className="text-sm font-medium text-primary">
            {range
              ? \`\${formatValue(sliderValue[0])} – \${formatValue(sliderValue[1])}\`
              : formatValue(sliderValue[0])
            }
          </span>
        </div>
      )}

      <Slider
        ref={field.ref}
        min={min}
        max={max}
        step={step}
        value={sliderValue}
        onValueChange={handleChange}
        onBlur={field.onBlur}
        className="w-full"
      />

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>

      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
    </div>
  )
}

// Usage — single thumb:
// <RHFSlider name="volume" label="Volume" min={0} max={100} />
//
// Usage — range:
// <RHFSlider name="priceRange" label="Price Range" min={0} max={1000}
//   range formatValue={v => \`$\${v}\`} />`} />

            <H3 id="rating">Star Rating Component</H3>
            <P>
              A rating input uses a local <IL>hovered</IL> state to show a preview while
              the user moves the mouse, while <IL>field.value</IL> holds the confirmed
              selection.
            </P>

            <InteractiveCodeBlock label="RHFRating.jsx" code={`"use client"
import { useState } from "react"
import { useFormContext, useController } from "react-hook-form"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

export function RHFRating({ name, label, max = 5 }) {
  const { control } = useFormContext()
  const { field, fieldState: { error } } = useController({ name, control })

  // hovered is LOCAL state — it only affects display, not the form value
  const [hovered, setHovered] = useState(0)

  // The "active" display rating: show hovered preview, fall back to selected value
  const displayRating = hovered || field.value || 0

  return (
    <div className="space-y-2">
      {label && <Label className={cn(error && "text-destructive")}>{label}</Label>}

      <div
        className="flex gap-1"
        onMouseLeave={() => setHovered(0)}  // reset preview when mouse leaves
      >
        {Array.from({ length: max }, (_, i) => i + 1).map(star => (
          <button
            key={star}
            type="button"  // prevent form submit on click
            onClick={() => field.onChange(star)}
            onMouseEnter={() => setHovered(star)}
            onBlur={star === max ? field.onBlur : undefined}
            className="p-0.5 transition-transform hover:scale-110"
          >
            <Star
              className={cn(
                "h-6 w-6 transition-colors",
                star <= displayRating
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-none text-muted-foreground"
              )}
            />
          </button>
        ))}
        {field.value > 0 && (
          <button
            type="button"
            onClick={() => field.onChange(0)}  // clear button
            className="ml-1 text-xs text-muted-foreground hover:text-destructive"
          >
            Clear
          </button>
        )}
      </div>

      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
    </div>
  )
}`} />

            <H3 id="color-picker">Color Picker</H3>
            <P>
              Stores a hex color string. Combines a native{" "}
              <IL>{"<input type=\"color\">"}</IL> for the color wheel, a text input for
              manual hex entry, and optional preset swatches.
            </P>

            <InteractiveCodeBlock label="RHFColorPicker.jsx" code={`"use client"
import { useFormContext, useController } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

const PRESETS = ["#ef4444","#f97316","#eab308","#22c55e","#3b82f6","#8b5cf6","#ec4899"]

export function RHFColorPicker({ name, label, presets = PRESETS }) {
  const { control } = useFormContext()
  const { field, fieldState: { error } } = useController({ name, control })

  const value = field.value ?? "#000000"

  // Validate hex on text input — only update RHF if it looks like a valid hex color
  const handleHexInput = (e) => {
    const raw = e.target.value
    // Allow typing in-progress (e.g. "#3b") without breaking the color swatch
    if (/^#[0-9a-fA-F]{0,6}$/.test(raw)) {
      field.onChange(raw)
    }
  }

  return (
    <div className="space-y-2">
      {label && <Label className={cn(error && "text-destructive")}>{label}</Label>}

      <div className="flex items-center gap-3">
        {/*
          Native color input: clicking opens the OS color picker.
          We hide the default ugly UI with opacity-0 and use the colored
          div behind it as the visible button.
        */}
        <div className="relative h-9 w-9 shrink-0 rounded-md border border-border overflow-hidden cursor-pointer">
          <div
            className="absolute inset-0 rounded-md"
            style={{ backgroundColor: value }}
          />
          <input
            type="color"
            ref={field.ref}
            value={value}
            onChange={e => field.onChange(e.target.value)}
            onBlur={field.onBlur}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
        </div>

        {/* Manual hex text entry */}
        <Input
          value={value}
          onChange={handleHexInput}
          placeholder="#000000"
          className="font-mono w-28"
          maxLength={7}
        />
      </div>

      {/* Preset swatches */}
      {presets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {presets.map(color => (
            <button
              key={color}
              type="button"
              onClick={() => field.onChange(color)}
              className={cn(
                "h-6 w-6 rounded-full border-2 transition-transform hover:scale-110",
                value === color ? "border-foreground scale-110" : "border-transparent"
              )}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      )}

      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
    </div>
  )
}`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                DEPENDENT / CASCADING FIELDS
            ══════════════════════════════════════ */}
            <H2 id="dependent-fields">Dependent / Cascading Fields</H2>

            <P>
              A cascading field changes its options (or visibility) based on the value of
              another field. For example: selecting a <strong className="text-foreground">Country</strong> updates
              the available <strong className="text-foreground">State/Province</strong> options.
              The trick is to read the parent field&apos;s value with <IL>useWatch</IL> and
              reset the child field when the parent changes.
            </P>

            <InteractiveCodeBlock label="Cascading Country → State select" code={`"use client"
import { useEffect } from "react"
import { useFormContext, useController, useWatch } from "react-hook-form"
import { RHFSelect } from "@/components/rhf/RHFSelect"

const STATES = {
  us: [{ value: "ca", label: "California" }, { value: "ny", label: "New York" }],
  uk: [{ value: "eng", label: "England" }, { value: "sct", label: "Scotland" }],
  au: [{ value: "nsw", label: "New South Wales" }, { value: "vic", label: "Victoria" }],
}

export function CascadingStateSelect({ countryFieldName, stateFieldName }) {
  const { control, setValue } = useFormContext()

  // ─── Watch the parent field for changes ──────────────────────────
  // useWatch re-renders only THIS component when country changes.
  // The rest of the form is unaffected — no performance hit.
  const selectedCountry = useWatch({ control, name: countryFieldName })

  // ─── Reset child when parent changes ─────────────────────────────
  // Without this, if you select US→California, then change to UK,
  // the state field still holds "ca" which is no longer a valid option.
  useEffect(() => {
    setValue(stateFieldName, "")  // clear the child field
  }, [selectedCountry, stateFieldName, setValue])

  const stateOptions = STATES[selectedCountry] ?? []

  return (
    <RHFSelect
      name={stateFieldName}
      label="State / Province"
      options={stateOptions}
      placeholder={selectedCountry ? "Select state..." : "Select a country first"}
      disabled={!selectedCountry || stateOptions.length === 0}
    />
  )
}

// In your form:
// <RHFSelect name="country" label="Country" options={COUNTRY_OPTIONS} />
// <CascadingStateSelect countryFieldName="country" stateFieldName="state" />`} />

            <ConceptHighlight title="Why useWatch instead of watch?" type="info">
              <IL>watch("country")</IL> (from <IL>useForm</IL> or <IL>useFormContext</IL>)
              subscribes the <strong>entire form component</strong> to re-render on that
              field&apos;s change. <IL>useWatch({`{ name: "country" }`})</IL> creates a
              subscription that only re-renders the component calling it.
              For cascading fields inside a sub-component, always use <IL>useWatch</IL>.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                USEWATCH INSIDE COMPONENTS
            ══════════════════════════════════════ */}
            <H2 id="usewatch-inside">useWatch Inside Custom Components</H2>

            <P>
              Any custom component can watch any field in the form — not just its own. This
              enables reactive UI that responds to the form&apos;s current state without
              prop drilling.
            </P>

            <InteractiveCodeBlock label="Pattern 1 — conditional rendering based on another field" code={`// A billing address section that only appears when "sameAsShipping" is unchecked
export function BillingAddressSection() {
  const { control } = useFormContext()

  // Watch a completely different field — no prop needed
  const sameAsShipping = useWatch({ control, name: "sameAsShipping" })

  if (sameAsShipping) return null  // hidden when checkbox is checked

  return (
    <div className="space-y-4 rounded-lg border border-border p-4">
      <p className="text-sm font-medium">Billing Address</p>
      <RHFInput name="billing.street" label="Street" />
      <RHFInput name="billing.city" label="City" />
      <RHFSelect name="billing.country" label="Country" options={COUNTRY_OPTIONS} />
    </div>
  )
}`} />

            <InteractiveCodeBlock label="Pattern 2 — live derived display (salary range preview)" code={`// Shows a formatted preview of a salary range as the user adjusts the slider
export function SalaryPreview() {
  const { control } = useFormContext()

  // Watch multiple fields at once
  const [min, max] = useWatch({ control, name: ["salary.min", "salary.max"] })

  const fmt = (n) => n ? \`$\${n.toLocaleString()}\` : "—"

  return (
    <div className="rounded-md bg-muted/30 border border-border px-4 py-3 text-sm">
      <span className="text-muted-foreground">Salary range: </span>
      <span className="font-semibold text-primary">{fmt(min)} – {fmt(max)}</span>
      {min && max && (
        <span className="text-muted-foreground ml-2">
          (midpoint: {fmt(Math.round((min + max) / 2))})
        </span>
      )}
    </div>
  )
}`} />

            <InteractiveCodeBlock label="Pattern 3 — cross-field validation display" code={`// A confirmation input that watches the original field and validates against it
export function RHFConfirmInput({ name, matchFieldName, label }) {
  const { control } = useFormContext()
  const { field, fieldState: { error } } = useController({ name, control })

  // Watch the field we need to match
  const matchValue = useWatch({ control, name: matchFieldName })

  // Derive a local mismatch message (in addition to Zod errors)
  const mismatch = field.value && matchValue && field.value !== matchValue

  return (
    <div className="space-y-1.5">
      <Label className={cn((error || mismatch) && "text-destructive")}>{label}</Label>
      <Input
        type="password"
        ref={field.ref}
        value={field.value ?? ""}
        onChange={field.onChange}
        onBlur={field.onBlur}
        aria-invalid={!!(error || mismatch)}
        className={cn((error || mismatch) && "border-destructive")}
      />
      {mismatch && !error && (
        <p role="alert" className="text-sm text-destructive">Passwords do not match</p>
      )}
      {error && <p role="alert" className="text-sm text-destructive">{error.message}</p>}
    </div>
  )
}`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                FORMSTATE INSIDE COMPONENTS
            ══════════════════════════════════════ */}
            <H2 id="formstate-inside">Accessing formState Inside Custom Components</H2>

            <P>
              Any component in the tree can read the global form state via{" "}
              <IL>useFormContext</IL> — not just the field it manages. This is how you
              build smart submit buttons, loading overlays, and unsaved-change indicators.
            </P>

            <InteractiveCodeBlock label="Smart submit button — reacts to form state" code={`"use client"
import { useFormContext } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export function SmartSubmitButton({ children = "Submit" }) {
  // formState is fine-grained — destructuring only the properties you need
  // prevents unnecessary re-renders from unrelated state changes
  const { formState: { isSubmitting, isValid, isDirty, errors } } = useFormContext()

  const errorCount = Object.keys(errors).length

  return (
    <div className="space-y-2">
      <Button
        type="submit"
        disabled={isSubmitting || !isDirty}
        className="w-full"
      >
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isSubmitting ? "Saving..." : children}
      </Button>

      {/* Helpful context hints */}
      {!isDirty && (
        <p className="text-xs text-center text-muted-foreground">No changes to save</p>
      )}
      {errorCount > 0 && (
        <p className="text-xs text-center text-destructive">
          {errorCount} field{errorCount > 1 ? "s have" : " has"} errors
        </p>
      )}
    </div>
  )
}

// Usage — just drop it in the form, no props needed
// <FormProvider methods={methods} onSubmit={onSubmit}>
//   <RHFInput name="name" label="Name" />
//   <SmartSubmitButton>Save Profile</SmartSubmitButton>
// </FormProvider>`} />

            <PropTable
              title="Useful formState properties inside components"
              rows={[
                ["isSubmitting", "boolean", "false", "True while handleSubmit is executing. Disable submit button and show spinner."],
                ["isValid", "boolean", "true*", "False when any field has a validation error. *Only accurate in onChange/onBlur modes."],
                ["isDirty", "boolean", "false", "True when any field differs from its defaultValue. Use to enable/disable save button."],
                ["isSubmitSuccessful", "boolean", "false", "True after a successful submit. Show success message or redirect."],
                ["submitCount", "number", "0", "Number of submit attempts. Useful for analytics or showing help text after failed submits."],
                ["errors", "object", "{}", "All current field errors keyed by field name. Use Object.keys(errors).length for error count."],
                ["dirtyFields", "object", "{}", "Fields that have been modified. Useful for partial save or highlighting changes."],
                ["touchedFields", "object", "{}", "Fields the user has blurred. Useful for staged error display."],
              ]}
            />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                CUSTOM INLINE VALIDATION
            ══════════════════════════════════════ */}
            <H2 id="custom-validate">Inline Custom Validation in Controller</H2>

            <P>
              Zod schemas handle most validation, but sometimes you need per-component
              validation rules — async checks, cross-origin constraints, or rules that
              depend on runtime data. The <IL>rules</IL> prop on <IL>Controller</IL> (or{" "}
              <IL>useController</IL>) adds inline validation on top of the schema.
            </P>

            <InteractiveCodeBlock label="validate option in Controller — sync and async" code={`// Sync validation — returns error message string or true
<Controller
  name="username"
  control={control}
  rules={{
    validate: {
      noSpaces: (v) => !/\s/.test(v) || "Username cannot contain spaces",
      notReserved: (v) => !["admin","root","system"].includes(v) || "This username is reserved",
    }
  }}
  render={({ field, fieldState: { error } }) => (
    <Input {...field} aria-invalid={!!error} />
  )}
/>

// Async validation — check if username is taken (real API call)
<Controller
  name="username"
  control={control}
  rules={{
    validate: {
      isAvailable: async (value) => {
        if (!value || value.length < 3) return true  // skip short values
        try {
          const res = await fetch(\`/api/check-username?q=\${encodeURIComponent(value)}\`)
          const { available } = await res.json()
          return available || "Username is already taken"
        } catch {
          return true  // don't block on network errors
        }
      }
    }
  }}
  render={({ field, fieldState: { error } }) => (
    <div>
      <Input {...field} />
      {error && <p className="text-destructive text-sm">{error.message}</p>}
    </div>
  )}
/>

// Combined — Zod handles structure, rules handles async check
// Both run — if Zod fails first, the async check is skipped`} />

            <ConceptHighlight title="Zod vs validate — when to use which" type="info">
              <strong>Zod schema:</strong> structural rules that are always true — required, min length, email format, number range. These don&apos;t need network access.<br /><br />
              <strong>validate option:</strong> runtime rules that depend on data you don&apos;t have at schema-definition time — database uniqueness checks, cross-service validation, rules that depend on props passed to the component.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                ERROR SUMMARY
            ══════════════════════════════════════ */}
            <H2 id="error-summary">Error Summary Component</H2>

            <P>
              Long forms benefit from an error summary at the top — a list of all current
              errors with jump-to links. This is especially important for accessibility:
              screen readers announce the error count when the user submits a form.
            </P>

            <InteractiveCodeBlock label="FormErrorSummary.jsx" code={`"use client"
import { useFormContext } from "react-hook-form"
import { AlertCircle } from "lucide-react"

// Flatten nested error objects into a flat list:
// { "address.city": { message: "Required" }, "name": { message: "Too short" } }
// → [{ path: "address.city", message: "Required" }, ...]
function flattenErrors(errors, prefix = "") {
  const result = []
  for (const [key, value] of Object.entries(errors)) {
    const path = prefix ? \`\${prefix}.\${key}\` : key
    if (value?.message) {
      result.push({ path, message: value.message })
    } else if (typeof value === "object") {
      result.push(...flattenErrors(value, path))
    }
  }
  return result
}

export function FormErrorSummary() {
  const { formState: { errors, submitCount } } = useFormContext()

  const flatErrors = flattenErrors(errors)

  // Only show after at least one submit attempt
  // (don't show errors before the user has tried to submit)
  if (submitCount === 0 || flatErrors.length === 0) return null

  const scrollTo = (path) => {
    // Scroll to the field by its ID (field-{name})
    const id = \`field-\${path.replace(/\\./g, "-")}\`
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" })
    document.getElementById(id)?.focus()
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="rounded-lg border border-destructive/50 bg-destructive/5 p-4 space-y-2"
    >
      <div className="flex items-center gap-2">
        <AlertCircle className="h-4 w-4 text-destructive shrink-0" />
        <p className="text-sm font-semibold text-destructive">
          {flatErrors.length} error{flatErrors.length > 1 ? "s" : ""} — please fix before continuing
        </p>
      </div>
      <ul className="space-y-1 pl-6">
        {flatErrors.map(({ path, message }) => (
          <li key={path}>
            <button
              type="button"
              onClick={() => scrollTo(path)}
              className="text-sm text-destructive underline-offset-2 hover:underline text-left"
            >
              {message}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Usage — place at the top of the form:
// <FormProvider methods={methods} onSubmit={onSubmit}>
//   <FormErrorSummary />
//   <RHFInput name="email" label="Email" />
//   <Button type="submit">Submit</Button>
// </FormProvider>`} />

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                USEFIELDARRRAY + CUSTOM COMPONENTS
            ══════════════════════════════════════ */}
            <H2 id="fieldarray-custom">useFieldArray with Custom RHF Components</H2>

            <P>
              <IL>useFieldArray</IL> manages a dynamic list of form sections (like work
              experience entries). Each item in the array is a complete sub-object.
              Custom RHF components slot in using <strong className="text-foreground">dot-notation names</strong>:
              {" "}<IL>fields[0].title</IL>, <IL>fields[1].company</IL>, etc.
            </P>

            <InteractiveCodeBlock label="Dynamic work experience list" code={`"use client"
import { useFormContext, useFieldArray } from "react-hook-form"
import { RHFInput } from "@/components/rhf/RHFInput"
import { RHFCheckbox } from "@/components/rhf/RHFCheckbox"
import { RHFDatePicker } from "@/components/rhf/RHFDatePicker"
import { Button } from "@/components/ui/button"
import { Plus, Trash2 } from "lucide-react"

export function WorkExperienceList() {
  const { control, watch } = useFormContext()

  const { fields, append, remove } = useFieldArray({
    control,
    name: "workExperience",  // must match your Zod schema key
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Work Experience</h3>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ title: "", company: "", current: false, endDate: null })}
        >
          <Plus className="h-4 w-4 mr-1" /> Add Position
        </Button>
      </div>

      {fields.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-6 border border-dashed rounded-lg">
          No work experience added yet
        </p>
      )}

      {fields.map((fieldItem, index) => {
        // Each item has a stable fieldItem.id — never use index as key
        // fieldItem.id is generated by useFieldArray and doesn't change on reorder

        // Watch a field within this item to drive conditional rendering
        const isCurrent = watch(\`workExperience.\${index}.current\`)

        return (
          <div key={fieldItem.id} className="rounded-lg border border-border p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Position {index + 1}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => remove(index)}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {/*
              Key pattern: name = \`arrayName.\${index}.fieldName\`
              Custom RHF components read useFormContext() automatically —
              just pass the dot-notation name. No other changes needed.
            */}
            <RHFInput
              name={\`workExperience.\${index}.title\`}
              label="Job Title"
              placeholder="Software Engineer"
            />
            <RHFInput
              name={\`workExperience.\${index}.company\`}
              label="Company"
              placeholder="Acme Corp"
            />
            <RHFCheckbox
              name={\`workExperience.\${index}.current\`}
              label="I currently work here"
            />
            {/* Conditionally show end date — hidden when current = true */}
            {!isCurrent && (
              <RHFDatePicker
                name={\`workExperience.\${index}.endDate\`}
                label="End Date"
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

// Zod schema for the array:
// workExperience: z.array(z.object({
//   title:   z.string().min(1),
//   company: z.string().min(1),
//   current: z.boolean().default(false),
//   endDate: z.date().nullable().optional(),
// }))`} />

            <ConceptHighlight title="Why never use index as key with useFieldArray" type="warning">
              When you remove item at index 1 from <IL>[A, B, C]</IL>, the array becomes
              <IL>[A, C]</IL>. If you used index as key, React thinks item at index 1 is
              still there and C is new — it destroys and recreates C&apos;s DOM and React
              state. Use <IL>fieldItem.id</IL> (provided by <IL>useFieldArray</IL>) as the
              key — it&apos;s stable and unique per item regardless of array position.
            </ConceptHighlight>

            <Separator className="my-10" />

            {/* ══════════════════════════════════════
                RESET & DEFAULT VALUES
            ══════════════════════════════════════ */}
            <H2 id="reset-defaults">Reset & defaultValues — How Custom Components Behave</H2>

            <P>
              Understanding how <IL>reset()</IL> interacts with custom components is
              essential for edit forms (pre-populate existing data), wizard flows (reset to
              initial values), and cancel buttons (discard changes).
            </P>

            <InteractiveCodeBlock label="How reset() works with every value type" code={`// Tell RHF what values to treat as "clean" and what to show initially
const methods = useForm({
  defaultValues: {
    // ─── Text fields ──────────────────────────────────────
    name: "",          // empty string, not undefined
    email: "",

    // ─── Numbers ─────────────────────────────────────────
    age: 0,            // not undefined — prevents uncontrolled warning

    // ─── Booleans ────────────────────────────────────────
    newsletter: false, // not undefined — Checkbox needs a boolean

    // ─── Select / Radio ───────────────────────────────────
    country: "",       // empty string shows placeholder

    // ─── Date ────────────────────────────────────────────
    birthDate: null,   // null, not undefined — Date fields expect null or Date

    // ─── Arrays ──────────────────────────────────────────
    skills: [],        // empty array — MultiSelect, TagInput
    experience: [],    // empty array — useFieldArray

    // ─── Nested objects ───────────────────────────────────
    address: {
      street: "",
      city: "",
    },
  }
})

// Calling reset() with no args restores ALL these defaultValues
methods.reset()

// Calling reset(data) sets new defaultValues AND resets the form to them
// Use this when loading data from an API for an edit form
methods.reset({
  name: "Alice",
  email: "alice@example.com",
  birthDate: new Date("1990-01-15"),
  skills: ["react", "typescript"],
  newsletter: true,
})

// Calling resetField("email") resets ONE field without touching others
methods.resetField("email")`} />

            <InteractiveCodeBlock label="Edit form pattern — load data then reset" code={`"use client"
import { useEffect } from "react"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

export function EditUserForm({ userId }) {
  const methods = useForm({
    resolver: zodResolver(userSchema),
    // Empty defaults for initial render — prevents uncontrolled warnings
    defaultValues: {
      name: "", email: "", birthDate: null, role: "", skills: []
    },
  })

  // Load data and populate form — the RIGHT way
  useEffect(() => {
    async function loadUser() {
      const user = await fetchUser(userId)

      // reset() is THE correct way to populate an edit form.
      // Don't use setValue for each field individually — that's 10x more work
      // and doesn't correctly update isDirty.
      methods.reset({
        name: user.name,
        email: user.email,
        // Coerce ISO string → Date object for date pickers
        birthDate: user.birthDate ? new Date(user.birthDate) : null,
        role: user.role,
        skills: user.skills ?? [],
      })
    }
    loadUser()
  }, [userId])  // reload when userId changes

  // After reset():
  // - All custom RHF components show the new values
  // - isDirty = false (the loaded data is now the "clean" state)
  // - isTouched resets to false for all fields
  // - If user edits and cancels → call reset() again to restore loaded data

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <RHFInput name="name" label="Name" />
        <RHFInput name="email" label="Email" type="email" />
        {/* All components automatically show the reset values */}
        <Button type="submit" disabled={!methods.formState.isDirty}>
          Save Changes
        </Button>
        <Button type="button" variant="ghost" onClick={() => methods.reset()}>
          Cancel
        </Button>
      </form>
    </FormProvider>
  )
}`} />

            <ConceptHighlight title="Why reset() and not setValue() for populating forms" type="warning">
              <IL>setValue("name", "Alice")</IL> updates the field value but does NOT update
              the <IL>defaultValue</IL> that <IL>isDirty</IL> compares against. So after
              calling 10 <IL>setValue</IL> calls, <IL>isDirty</IL> is <IL>true</IL> even
              though you just loaded the data — your &quot;Save&quot; button is enabled
              when it shouldn&apos;t be.<br /><br />
              <IL>reset(data)</IL> updates both the current value AND the defaultValue
              simultaneously, so <IL>isDirty</IL> correctly becomes <IL>false</IL> after
              loading. Always use <IL>reset()</IL> for initial population.
            </ConceptHighlight>

          </main>
        </div>
      </div>
    </div>
  )
}
