"use client"

import { PageHeader } from "@/components/layout/PageWrapper"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  InteractiveCodeBlock,
  Collapsible,
  ConceptHighlight,
  PropTable,
  SectionNav,
} from "@/components/tutorial/InteractiveCode"
import { Layers, AlertCircle, CheckCircle2, Database, Zap } from "lucide-react"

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

const SECTIONS = [
  { id: "overview", label: "Strategy Overview" },
  { id: "challenge", label: "The Core Challenge" },
  { id: "strategy1", label: "Strategy 1 — Single useForm" },
  { id: "strategy2", label: "Strategy 2 — Per-Step useForm" },
  { id: "strategy3", label: "Strategy 3 — Context Provider" },
  { id: "strategy4", label: "Strategy 4 — useFieldArray Steps" },
  { id: "comparison", label: "Strategy Comparison" },
  { id: "implementation", label: "Full Implementation" },
  { id: "validation", label: "Per-Step Validation" },
  { id: "navigation", label: "Step Navigation" },
  { id: "persistence", label: "localStorage Resume" },
  { id: "conditional", label: "Conditional Steps" },
  { id: "review", label: "Review Step Pattern" },
  { id: "submission", label: "Final Submission" },
  { id: "ux", label: "UX Best Practices" },
]

export default function MultiStepGuidePage() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-8">
        <div className="flex gap-8">
          <aside className="hidden xl:block w-52 shrink-0">
            <div className="sticky top-6">
              <SectionNav sections={SECTIONS} />
            </div>
          </aside>

          <main className="flex-1 min-w-0 max-w-3xl">
            <div className="mb-8 space-y-3">
              <Badge variant="outline" className="text-xs border-primary/30 text-primary">
                Strategy Deep Dive
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight">
                Multi-Step Form
                <span className="text-primary"> — All Strategies Explained</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                Four different architectures for multi-step forms. Understand the trade-offs,
                pick the right one, and build it correctly. Includes localStorage persistence,
                per-step validation, conditional steps, and a review screen.
              </p>
            </div>

            <Separator className="mb-8" />

            {/* ════════════════════════════════ */}
            {/* OVERVIEW */}
            {/* ════════════════════════════════ */}
            <H2 id="overview" icon={Layers}>Strategy Overview</H2>

            <div className="grid sm:grid-cols-2 gap-3 my-4">
              {[
                { s: "Strategy 1", title: "Single useForm, hide/show steps", when: "Simple 2-3 steps, same data shape" },
                { s: "Strategy 2", title: "Per-step useForm + accumulator", when: "Complex, different schema per step" },
                { s: "Strategy 3", title: "Context Provider pattern", when: "Many components share step state" },
                { s: "Strategy 4", title: "useFieldArray steps", when: "Dynamic unknown number of steps" },
              ].map(({ s, title, when }) => (
                <div key={s} className="rounded-lg border border-border p-4 space-y-1.5">
                  <Badge variant="secondary" className="text-xs">{s}</Badge>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-muted-foreground">Best for: {when}</p>
                </div>
              ))}
            </div>

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* CHALLENGE */}
            {/* ════════════════════════════════ */}
            <H2 id="challenge" icon={AlertCircle}>The Core Challenge</H2>

            <P>
              Multi-step forms seem simple — just show different fields at different times.
              But several things make them hard:
            </P>

            <div className="space-y-2 my-4">
              {[
                { prob: "Validation per step", detail: "You don't want to validate step 3's fields when the user is on step 1." },
                { prob: "Data persistence across steps", detail: "Values entered on step 1 must survive when the user moves to step 3 and back." },
                { prob: "Schema can't change", detail: "A single useForm instance can't change its Zod resolver after creation." },
                { prob: "Browser refresh", detail: "Users expect to resume where they left off after accidental navigation away." },
                { prob: "Conditional steps", detail: "Some steps may be skipped based on answers from previous steps." },
                { prob: "Review screen", detail: "The final step needs ALL accumulated data, not just the current form state." },
              ].map(({ prob, detail }) => (
                <div key={prob} className="flex gap-3 rounded-lg border border-border/50 px-4 py-3">
                  <AlertCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{prob}</p>
                    <p className="text-xs text-muted-foreground">{detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* STRATEGY 1 */}
            {/* ════════════════════════════════ */}
            <H2 id="strategy1">Strategy 1 — Single useForm, Tabbed Steps</H2>

            <P>
              One useForm instance with all fields. Steps are just UI sections that show/hide.
              Validation is still done on all fields — you manually trigger only the current step&apos;s fields.
            </P>

            <ConceptHighlight title="When to use" type="success">
              Simple forms (2-3 steps), all steps have the same Zod schema, no conditional steps,
              small total number of fields. Easy to implement but harder to scale.
            </ConceptHighlight>

            <ConceptHighlight title="When NOT to use" type="danger">
              Different schemas per step, many fields (100+), complex conditional logic,
              or you need very strict per-step validation isolation.
            </ConceptHighlight>

            <InteractiveCodeBlock label="Strategy 1 — single form, tabbed UI" code={`// ONE schema for all steps combined
const fullSchema = z.object({
  // Step 1 fields
  firstName: z.string().min(2),
  email: z.string().email(),

  // Step 2 fields
  streetAddress: z.string().min(5),
  city: z.string().min(2),

  // Step 3 fields
  jobTitle: z.string().min(2),
  skills: z.array(z.string()).min(1),
})

function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0)

  // ONE form instance — all fields registered at once
  const methods = useForm({
    resolver: zodResolver(fullSchema),
    defaultValues: { firstName: "", email: "", streetAddress: "", city: "", jobTitle: "", skills: [] },
    mode: "onTouched",
  })

  const { trigger, handleSubmit, formState: { isSubmitting } } = methods

  // Advance: validate only THIS step's fields, don't touch others
  const STEP_FIELDS = [
    ["firstName", "email"],           // step 0
    ["streetAddress", "city"],        // step 1
    ["jobTitle", "skills"],           // step 2
  ]

  const goNext = async () => {
    const fieldsToValidate = STEP_FIELDS[currentStep]
    const isValid = await trigger(fieldsToValidate)  // targeted validation
    if (isValid) setCurrentStep(s => s + 1)
  }

  const onSubmit = handleSubmit(async (data) => {
    // data contains ALL steps' values at once — no accumulation needed
    await api.submit(data)
  })

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {/* Show only current step's fields */}
      {currentStep === 0 && (
        <div>
          <RHFInput name="firstName" label="First Name" />
          <RHFInput name="email" label="Email" type="email" />
        </div>
      )}
      {currentStep === 1 && (
        <div>
          <RHFInput name="streetAddress" label="Street Address" />
          <RHFInput name="city" label="City" />
        </div>
      )}
      {currentStep === 2 && (
        <div>
          <RHFInput name="jobTitle" label="Job Title" />
          <RHFMultiSelect name="skills" options={SKILLS} />
        </div>
      )}

      <div className="flex gap-3">
        {currentStep > 0 && (
          <button type="button" onClick={() => setCurrentStep(s => s - 1)}>Back</button>
        )}
        {currentStep < 2 ? (
          <button type="button" onClick={goNext}>Next</button>
        ) : (
          <button type="submit">Submit</button>
        )}
      </div>
    </FormProvider>
  )
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* STRATEGY 2 */}
            {/* ════════════════════════════════ */}
            <H2 id="strategy2">Strategy 2 — Per-Step useForm + Accumulator (Recommended)</H2>

            <P>
              Each step has its own <IL>useForm</IL> with its own Zod schema. Validated data is merged
              into an external <IL>formData</IL> state. This is the most flexible and scalable approach.
            </P>

            <ConceptHighlight title="Why this is the recommended approach" type="success">
              Clean schema isolation per step, validated data never mixes with unvalidated,
              easy to add/remove steps, works great with localStorage persistence.
              Used in the Multi-Step demo in this app.
            </ConceptHighlight>

            <InteractiveCodeBlock label="Strategy 2 — per-step schemas" code={`// Each step validates only its own fields
const step1Schema = z.object({
  firstName: z.string().min(2),
  email: z.string().email(),
})
const step2Schema = z.object({
  streetAddress: z.string().min(5),
  city: z.string().min(2),
})
const step3Schema = z.object({
  jobTitle: z.string().min(2),
  skills: z.array(z.string()).min(1),
})

const STEP_SCHEMAS = [step1Schema, step2Schema, step3Schema]

function useMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})      // accumulated validated data
  const [completedSteps, setCompletedSteps] = useState(new Set())

  // Form re-creates with new schema when step changes
  const methods = useForm({
    resolver: zodResolver(STEP_SCHEMAS[currentStep]),
    defaultValues: formData,  // pre-fill from accumulated data
    mode: "onChange",
  })

  // When step changes, reset the form with accumulated data so fields are pre-filled
  useEffect(() => {
    methods.reset(formData)
  }, [currentStep])

  const goNext = async () => {
    // Validate ONLY current step's schema
    const valid = await methods.trigger()
    if (!valid) return false

    // Merge current step values into accumulated state
    const merged = { ...formData, ...methods.getValues() }
    setFormData(merged)
    setCompletedSteps(prev => new Set([...prev, currentStep]))

    // Persist to localStorage (user can refresh and resume)
    saveToStorage("multistep", { step: currentStep + 1, formData: merged })

    setCurrentStep(s => s + 1)
    return true
  }

  const goBack = () => {
    // Save current values without validating (might be partial)
    const merged = { ...formData, ...methods.getValues() }
    setFormData(merged)
    setCurrentStep(s => s - 1)
  }

  const submit = async () => {
    const valid = await methods.trigger()
    if (!valid) return
    const finalData = { ...formData, ...methods.getValues() }  // merge last step
    return api.submit(finalData)
  }

  return { methods, currentStep, goNext, goBack, submit, formData, completedSteps }
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* STRATEGY 3 */}
            {/* ════════════════════════════════ */}
            <H2 id="strategy3">Strategy 3 — Context Provider Pattern</H2>

            <P>
              Extract all multi-step state into a React context. Use this when many deeply nested
              components need to access step state and formData.
            </P>

            <ConceptHighlight title="When to use" type="info">
              Large apps where step components are in separate files and many nested components
              need access to step data. Adds complexity but improves organisation.
            </ConceptHighlight>

            <InteractiveCodeBlock label="Strategy 3 — MultiStepContext" code={`// context/MultiStepContext.jsx
const MultiStepContext = createContext(null)

export function MultiStepProvider({ children, schemas }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})
  const [completedSteps, setCompletedSteps] = useState(new Set())

  const methods = useForm({
    resolver: zodResolver(schemas[currentStep]),
    defaultValues: formData,
  })

  useEffect(() => { methods.reset(formData) }, [currentStep])

  const goNext = async () => {
    const valid = await methods.trigger()
    if (!valid) return
    const merged = { ...formData, ...methods.getValues() }
    setFormData(merged)
    setCompletedSteps(prev => new Set([...prev, currentStep]))
    setCurrentStep(s => s + 1)
  }

  const value = {
    currentStep, totalSteps: schemas.length,
    methods, formData, completedSteps,
    goNext, goBack: () => setCurrentStep(s => s - 1),
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === schemas.length - 1,
    progress: ((currentStep + 1) / schemas.length) * 100,
  }

  return (
    <MultiStepContext.Provider value={value}>
      <FormProvider {...methods}>
        {children}
      </FormProvider>
    </MultiStepContext.Provider>
  )
}

export const useMultiStep = () => useContext(MultiStepContext)

// ── Usage ────────────────────────────────────────────────────
function App() {
  return (
    <MultiStepProvider schemas={[step1Schema, step2Schema, step3Schema]}>
      <StepIndicator />
      <StepContent />
      <NavigationButtons />
    </MultiStepProvider>
  )
}

// Any component can consume the context:
function NavigationButtons() {
  const { goNext, goBack, isLastStep, methods: { formState: { isSubmitting } } } = useMultiStep()
  return (
    <div>
      <button onClick={goBack}>Back</button>
      {isLastStep ? (
        <button type="submit">Submit</button>
      ) : (
        <button onClick={goNext}>Next</button>
      )}
    </div>
  )
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* STRATEGY 4 */}
            {/* ════════════════════════════════ */}
            <H2 id="strategy4">Strategy 4 — useFieldArray for Dynamic Steps</H2>

            <P>
              Use when the number of steps is unknown at build time (e.g., a survey builder
              where admin defines steps dynamically). Each step is an item in a field array.
            </P>

            <ConceptHighlight title="When to use" type="info">
              Dynamic surveys, wizard builders, forms where admin can configure the steps.
              Not suitable when each step has a fundamentally different data shape.
            </ConceptHighlight>

            <InteractiveCodeBlock label="Strategy 4 — dynamic steps via fieldArray" code={`// Steps are data, not hardcoded components
const surveySchema = z.object({
  answers: z.array(z.object({
    questionId: z.string(),
    answer: z.string().min(1, "Please answer this question"),
  }))
})

function DynamicSurvey({ questions }) {
  const [currentStep, setCurrentStep] = useState(0)

  const methods = useForm({
    resolver: zodResolver(surveySchema),
    defaultValues: {
      answers: questions.map(q => ({ questionId: q.id, answer: "" }))
    }
  })

  const { fields } = useFieldArray({ control: methods.control, name: "answers" })

  const goNext = async () => {
    // Validate only the current answer
    const valid = await methods.trigger(\`answers.\${currentStep}.answer\`)
    if (valid) setCurrentStep(s => s + 1)
  }

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      {/* Show only the current question */}
      <div key={fields[currentStep]?.id}>
        <p className="font-semibold">{questions[currentStep]?.text}</p>
        <RHFTextarea name={\`answers.\${currentStep}.answer\`} label="Your answer" />
      </div>

      <div>
        {currentStep > 0 && <button type="button" onClick={() => setCurrentStep(s => s - 1)}>Back</button>}
        {currentStep < questions.length - 1 ? (
          <button type="button" onClick={goNext}>Next</button>
        ) : (
          <button type="submit">Submit</button>
        )}
      </div>
    </FormProvider>
  )
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* COMPARISON */}
            {/* ════════════════════════════════ */}
            <H2 id="comparison">Strategy Comparison</H2>

            <PropTable rows={[
              ["Strategy", "Schemas", "Complexity", "Best For"],
              ["1 — Single useForm", "One merged schema", "Low", "Simple 2-3 step forms"],
              ["2 — Per-step useForm", "One per step", "Medium", "Complex multi-step (recommended)"],
              ["3 — Context Provider", "One per step (via context)", "High", "Large apps, shared step state"],
              ["4 — useFieldArray", "One array schema", "Medium", "Dynamic/configurable steps"],
            ]} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* FULL IMPLEMENTATION */}
            {/* ════════════════════════════════ */}
            <H2 id="implementation" icon={Zap}>Full Implementation — Strategy 2</H2>

            <P>The complete custom hook that powers the multi-step demo in this app.</P>

            <InteractiveCodeBlock label="useMultiStepForm.js — production-ready" code={`"use client"
import { useState, useCallback, useEffect, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { saveToStorage, loadFromStorage, removeFromStorage } from "@/lib/localStorage"

const STORAGE_KEY = "app_multistep_form"

export function useMultiStepForm(stepSchemas, stepTitles) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})
  const [completedSteps, setCompletedSteps] = useState(new Set())
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const isRestored = useRef(false)  // prevent double-restore

  const methods = useForm({
    resolver: zodResolver(stepSchemas[currentStep]),
    defaultValues: formData,
    mode: "onChange",
  })

  // Restore from localStorage on first mount
  useEffect(() => {
    if (isRestored.current) return
    isRestored.current = true
    const saved = loadFromStorage(STORAGE_KEY)
    if (saved?.formData) {
      setFormData(saved.formData)
      setCurrentStep(saved.step || 0)
    }
  }, [])

  // When step changes, repopulate form with accumulated data
  useEffect(() => {
    methods.reset(formData)
  }, [currentStep])

  const goToNext = useCallback(async () => {
    const valid = await methods.trigger()
    if (!valid) return false

    const merged = { ...formData, ...methods.getValues() }
    setFormData(merged)
    setCompletedSteps(prev => new Set([...prev, currentStep]))

    const nextStep = Math.min(currentStep + 1, stepSchemas.length - 1)
    saveToStorage(STORAGE_KEY, { step: nextStep, formData: merged }, 240)  // 4h TTL
    setCurrentStep(nextStep)
    return true
  }, [methods, formData, currentStep, stepSchemas.length])

  const goToPrev = useCallback(() => {
    if (currentStep === 0) return
    const merged = { ...formData, ...methods.getValues() }
    setFormData(merged)
    saveToStorage(STORAGE_KEY, { step: currentStep - 1, formData: merged }, 240)
    setCurrentStep(s => s - 1)
  }, [currentStep, methods, formData])

  const goToStep = useCallback((stepIndex) => {
    // Only allow jumping to completed steps
    if (!completedSteps.has(stepIndex) && stepIndex !== currentStep) return
    const merged = { ...formData, ...methods.getValues() }
    setFormData(merged)
    setCurrentStep(stepIndex)
  }, [completedSteps, currentStep, formData, methods])

  const submitForm = useCallback(async () => {
    const valid = await methods.trigger()
    if (!valid) return null

    setIsSubmitting(true)
    try {
      const finalData = { ...formData, ...methods.getValues() }
      // API call here
      await new Promise(r => setTimeout(r, 1500))
      setIsSubmitted(true)
      removeFromStorage(STORAGE_KEY)
      return finalData
    } finally {
      setIsSubmitting(false)
    }
  }, [methods, formData])

  const resetForm = useCallback(() => {
    setCurrentStep(0)
    setFormData({})
    setCompletedSteps(new Set())
    setIsSubmitted(false)
    methods.reset({})
    removeFromStorage(STORAGE_KEY)
  }, [methods])

  return {
    currentStep,
    totalSteps: stepSchemas.length,
    stepTitle: stepTitles[currentStep],
    stepTitles,
    formData,
    completedSteps,
    isSubmitting,
    isSubmitted,
    methods,
    goToNext,
    goToPrev,
    goToStep,
    submitForm,
    resetForm,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === stepSchemas.length - 1,
    progress: ((currentStep + 1) / stepSchemas.length) * 100,
  }
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* VALIDATION */}
            {/* ════════════════════════════════ */}
            <H2 id="validation">Per-Step Validation</H2>

            <P>The key technique: validate specific fields, not the entire form.</P>

            <InteractiveCodeBlock label="Per-step validation patterns" code={`// ── Strategy 1: trigger specific field names ────────────
const STEP_FIELDS = {
  0: ["firstName", "lastName", "email"],
  1: ["streetAddress", "city", "country"],
  2: ["jobTitle", "skills"],
}

const goNext = async () => {
  const fields = STEP_FIELDS[currentStep]
  const valid = await trigger(fields)  // only these fields
  if (valid) setCurrentStep(s => s + 1)
}

// ── Strategy 2: per-step zodResolver (Strategy 2 pattern) ─
// The entire trigger() validates against the current step's schema only
// because useForm is initialized with STEP_SCHEMAS[currentStep]
const valid = await methods.trigger()  // validates all fields in current schema

// ── Strategy 3: partial Zod validation ──────────────────
// Extract only step fields from a merged schema at validation time
const validate = async (stepIndex, formValues) => {
  const stepSchema = STEP_SCHEMAS[stepIndex]
  const result = await stepSchema.safeParseAsync(formValues)
  return result.success
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* NAVIGATION */}
            {/* ════════════════════════════════ */}
            <H2 id="navigation">Step Navigation & Completion Tracking</H2>

            <InteractiveCodeBlock label="Step indicator component" code={`function StepIndicator({ currentStep, totalSteps, stepTitles, completedSteps, onStepClick }) {
  return (
    <div className="flex items-center">
      {stepTitles.map((title, index) => {
        const isCompleted = completedSteps.has(index)
        const isCurrent = index === currentStep
        // Allow clicking back to completed steps
        const isClickable = isCompleted || index <= currentStep

        return (
          <div key={index} className="flex items-center flex-1 last:flex-none">
            <button
              type="button"
              disabled={!isClickable}
              onClick={() => isClickable && onStepClick(index)}
              className={[
                "h-8 w-8 rounded-full border-2 text-xs font-semibold transition-all",
                isCompleted ? "border-primary bg-primary text-primary-foreground" :
                isCurrent ? "border-primary text-primary" :
                "border-muted text-muted-foreground"
              ].join(" ")}
            >
              {isCompleted ? "✓" : index + 1}
            </button>

            <p className="ml-2 text-xs font-medium truncate">{title}</p>

            {/* Connector line */}
            {index < stepTitles.length - 1 && (
              <div className={"mx-2 h-0.5 w-8 rounded " + (isCompleted ? "bg-primary" : "bg-muted")} />
            )}
          </div>
        )
      })}
    </div>
  )
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* PERSISTENCE */}
            {/* ════════════════════════════════ */}
            <H2 id="persistence" icon={Database}>localStorage Resume</H2>

            <P>The complete persistence layer so users can resume after browser refresh.</P>

            <InteractiveCodeBlock label="localStorage utilities" code={`// lib/localStorage.js

const PREFIX = "app_"

// Save with TTL
export function saveToStorage(key, data, ttlMinutes) {
  try {
    const payload = {
      data,
      savedAt: new Date().toISOString(),
      ...(ttlMinutes && {
        expiresAt: new Date(Date.now() + ttlMinutes * 60 * 1000).toISOString()
      })
    }
    localStorage.setItem(PREFIX + key, JSON.stringify(payload))
  } catch (err) {
    console.warn("Storage save failed:", err)
  }
}

// Load (respects TTL expiry)
export function loadFromStorage(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return null

    const { data, expiresAt } = JSON.parse(raw)

    // Check if expired
    if (expiresAt && new Date(expiresAt) < new Date()) {
      localStorage.removeItem(PREFIX + key)
      return null
    }

    return data
  } catch {
    return null
  }
}

// Clear on submit
export function removeFromStorage(key) {
  try { localStorage.removeItem(PREFIX + key) } catch {}
}

// ── Integration in useMultiStepForm: ─────────────────────
// After each successful step:
saveToStorage(STORAGE_KEY, { step: nextStep, formData: merged }, 240)  // 4h TTL

// On mount (restore):
const saved = loadFromStorage(STORAGE_KEY)
if (saved) {
  setFormData(saved.formData)
  setCurrentStep(saved.step)
}

// On final submit:
removeFromStorage(STORAGE_KEY)  // clean up`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* CONDITIONAL STEPS */}
            {/* ════════════════════════════════ */}
            <H2 id="conditional">Conditional Steps</H2>

            <P>Some steps should be shown only based on previous answers.</P>

            <InteractiveCodeBlock label="Conditional step logic" code={`// Define steps with optional condition function
const STEPS = [
  { id: "personal", title: "Personal Info", component: Step1Personal, schema: step1Schema },
  { id: "address", title: "Address", component: Step2Address, schema: step2Schema },
  {
    id: "international",
    title: "International Details",
    component: Step2bInternational,
    schema: step2bSchema,
    // Show only if user selected a non-US country in step 2
    condition: (formData) => formData.country !== "us",
  },
  { id: "professional", title: "Professional", component: Step3Professional, schema: step3Schema },
]

function useConditionalMultiStep(allSteps) {
  const [formData, setFormData] = useState({})

  // Filter steps based on current formData
  const activeSteps = allSteps.filter(step =>
    !step.condition || step.condition(formData)
  )

  // Re-evaluate which steps are active whenever formData changes
  // This automatically shows/hides steps based on user input

  return { activeSteps, formData, setFormData }
}

// When goNext is called, check if next step is still active:
const goNext = async () => {
  const valid = await methods.trigger()
  if (!valid) return

  const merged = { ...formData, ...methods.getValues() }
  setFormData(merged)

  // Recalculate active steps with new data
  const newActiveSteps = STEPS.filter(s => !s.condition || s.condition(merged))
  const nextIndex = newActiveSteps.findIndex((s, i) => i > currentStepIndex)

  // Skip steps whose conditions are now false
  setCurrentStep(nextIndex)
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* REVIEW STEP */}
            {/* ════════════════════════════════ */}
            <H2 id="review">Review Step Pattern</H2>

            <P>The final step displays all accumulated data for confirmation before submission.</P>

            <InteractiveCodeBlock label="Review step component pattern" code={`// Review step receives the ACCUMULATED formData, not the current form state
function ReviewStep({ formData, isSubmitting }) {
  return (
    <div className="space-y-4">
      {/* Summary of step 1 */}
      <ReviewSection title="Personal Information">
        <ReviewRow label="Name" value={\`\${formData.firstName} \${formData.lastName}\`} />
        <ReviewRow label="Email" value={formData.email} />
        <ReviewRow label="Phone" value={formData.phone} />
        <ReviewRow label="Date of Birth" value={formData.dateOfBirth} />
      </ReviewSection>

      {/* Summary of step 2 */}
      <ReviewSection title="Address">
        <ReviewRow label="Street" value={formData.streetAddress} />
        <ReviewRow label="City" value={\`\${formData.city}, \${formData.state}\`} />
        <ReviewRow label="Country" value={formData.country} />
      </ReviewSection>

      {/* Terms acceptance (the ONLY fields on this step) */}
      <RHFCheckbox
        name="agreeToTerms"
        label="I agree to the Terms and Conditions"
        required
      />
      <RHFInput
        name="electronicSignature"
        label="Electronic Signature"
        placeholder="Type your full name"
        required
      />
    </div>
  )
}

// Helper component for displaying a review row
function ReviewRow({ label, value }) {
  if (!value && value !== 0) return null
  return (
    <div className="flex justify-between py-1 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{String(value)}</span>
    </div>
  )
}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* SUBMISSION */}
            {/* ════════════════════════════════ */}
            <H2 id="submission">Final Submission</H2>

            <InteractiveCodeBlock label="Submit pattern with error handling" code={`const submitForm = async () => {
  // Validate the review step (terms, signature)
  const valid = await methods.trigger()
  if (!valid) return

  setIsSubmitting(true)
  try {
    // Merge all accumulated data with the final step's values
    const finalData = { ...formData, ...methods.getValues() }

    // API call
    const result = await api.submitApplication(finalData)

    // Clean up
    removeFromStorage(STORAGE_KEY)
    setIsSubmitted(true)
    return result

  } catch (err) {
    // Map server errors to RHF field errors
    if (err.fieldErrors) {
      Object.entries(err.fieldErrors).forEach(([field, message]) => {
        methods.setError(field, { type: "server", message })
      })
    } else {
      methods.setError("root.serverError", {
        type: "server",
        message: err.message || "Submission failed. Please try again.",
      })
    }
  } finally {
    setIsSubmitting(false)
  }
}

// In JSX:
{methods.formState.errors.root?.serverError && (
  <div role="alert" className="text-sm text-destructive border border-destructive rounded p-3">
    {methods.formState.errors.root.serverError.message}
  </div>
)}`} />

            <Separator className="my-8" />

            {/* ════════════════════════════════ */}
            {/* UX */}
            {/* ════════════════════════════════ */}
            <H2 id="ux">UX Best Practices</H2>

            <div className="space-y-2">
              {[
                { tip: "Show progress bar or step indicator", detail: "Users need to know how far they've gone and how much is left." },
                { tip: "Allow backward navigation without validation", detail: "Users should be able to review/edit previous steps freely." },
                { tip: "Allow clicking completed steps", detail: "Non-linear navigation for review is expected by users." },
                { tip: "Persist to localStorage from step 1", detail: "Don't wait for final submit — save after each validated step." },
                { tip: "Show 'Draft saved' indicator", detail: "Tell users their progress is being saved automatically." },
                { tip: "Pre-fill fields when navigating back", detail: "When user returns to step 1, their values should still be there." },
                { tip: "Disable Next while submitting", detail: "Prevent double-clicks and double-submissions." },
                { tip: "Show a review step before submission", detail: "Let users verify all their data before the final commit." },
                { tip: "Success screen after submit", detail: "Confirm what was submitted, next steps, reference number." },
                { tip: "Allow starting over cleanly", detail: "Clear all localStorage and reset all form state with one click." },
              ].map(({ tip, detail }) => (
                <div key={tip} className="flex items-start gap-3 rounded-lg border border-border/50 px-4 py-3">
                  <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{tip}</p>
                    <p className="text-xs text-muted-foreground">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
