"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { PageWrapper, PageHeader, SectionCard, ConceptBox, CodeBlock } from "@/components/layout/PageWrapper"
import { BasicContactForm } from "@/components/forms/BasicForm"
import { FormProvider, RHFInput, RHFCheckbox } from "@/components/rhf"
import { loginSchema, registrationSchema } from "@/lib/validations/basicForm"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, EyeOff, Lock, Mail, User, AlertCircle, CheckCircle2 } from "lucide-react"

// ─── Login Form Demo ──────────────────────────────────────────────────────────
function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const methods = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: false },
    mode: "onTouched",
  })

  const { formState: { isSubmitting, errors } } = methods

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 600))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-green-500" />
        <p className="font-medium">Login successful!</p>
        <Button variant="outline" size="sm" onClick={() => { setSubmitted(false); methods.reset() }}>
          Try again
        </Button>
      </div>
    )
  }

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <RHFInput
        name="email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        required
        startAdornment={<Mail className="h-4 w-4" />}
      />
      <RHFInput
        name="password"
        label="Password"
        type={showPassword ? "text" : "password"}
        placeholder="Min 8 chars, upper/lower/number/symbol"
        required
        startAdornment={<Lock className="h-4 w-4" />}
        endAdornment={
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        }
      />
      <RHFCheckbox name="rememberMe" label="Remember me for 30 days" />
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
    </FormProvider>
  )
}

// ─── Registration Form Demo ───────────────────────────────────────────────────
function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false)

  const methods = useForm({
    resolver: zodResolver(registrationSchema),
    defaultValues: { username: "", email: "", password: "", confirmPassword: "", age: "" },
    mode: "onChange", // live validation as you type
  })

  const { formState: { isSubmitting, isValid } } = methods

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 800))
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-green-500" />
        <p className="font-medium">Account created!</p>
        <Button variant="outline" size="sm" onClick={() => { setSubmitted(false); methods.reset() }}>
          Try again
        </Button>
      </div>
    )
  }

  return (
    <FormProvider methods={methods} onSubmit={onSubmit}>
      <div className="flex items-center gap-2 mb-2">
        <Badge variant="outline" className="text-xs font-mono">mode: onChange</Badge>
        <Badge variant={isValid ? "default" : "secondary"} className="text-xs">
          {isValid ? "All valid" : "Fix errors"}
        </Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <RHFInput
          name="username"
          label="Username"
          placeholder="john_doe"
          required
          startAdornment={<User className="h-4 w-4" />}
          helperText="3-20 chars: letters, numbers, underscores"
        />
        <RHFInput
          name="age"
          label="Age"
          type="number"
          placeholder="18"
          required
          helperText="Must be 13 or older"
        />
      </div>

      <RHFInput
        name="email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        required
      />
      <RHFInput
        name="password"
        label="Password"
        type="password"
        placeholder="Strong password"
        required
        helperText="Min 8 chars, 1 upper, 1 lower, 1 number, 1 symbol"
      />
      <RHFInput
        name="confirmPassword"
        label="Confirm Password"
        type="password"
        placeholder="Repeat password"
        required
        helperText="Must match the password above (cross-field validation)"
      />

      <Button type="submit" className="w-full" disabled={isSubmitting || !isValid}>
        {isSubmitting ? "Creating account..." : "Create Account"}
      </Button>
    </FormProvider>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BasicFormsPage() {
  return (
    <PageWrapper>
      <PageHeader
        title="Basic Forms"
        badge="Beginner"
        description="Learn the fundamentals: useForm, zodResolver, validation modes, error states, and form reset."
      />

      <div className="space-y-6">
        <ConceptBox title="How React Hook Form works">
          RHF uses an uncontrolled strategy by default — inputs are managed by the DOM via refs,
          not React state. This avoids re-renders on every keystroke. Only on validation triggers
          (blur, submit, change — depending on the mode) does React state update with errors.
          The result: forms that are orders of magnitude faster than controlled approaches.
        </ConceptBox>

        <Tabs defaultValue="contact">
          <TabsList>
            <TabsTrigger value="contact">Contact Form</TabsTrigger>
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Registration</TabsTrigger>
          </TabsList>

          <TabsContent value="contact">
            <SectionCard
              title="Contact Form"
              description="Demonstrates useForm + zodResolver + custom FormProvider + all basic inputs"
            >
              <BasicContactForm />
            </SectionCard>
          </TabsContent>

          <TabsContent value="login">
            <SectionCard
              title="Login Form"
              description="Password toggle, strict Zod regex rules, onTouched validation mode"
            >
              <LoginForm />
            </SectionCard>
          </TabsContent>

          <TabsContent value="register">
            <SectionCard
              title="Registration Form"
              description="Cross-field validation (password === confirmPassword), onChange mode, coerce.number()"
            >
              <RegistrationForm />
            </SectionCard>
          </TabsContent>
        </Tabs>

        {/* Concept explainers */}
        <SectionCard title="Key Concepts Demonstrated">
          <div className="space-y-4">
            <ConceptBox title="Validation Modes">
              <ul className="space-y-1 mt-1">
                <li><strong>onSubmit</strong> (default) — only validate when form is submitted</li>
                <li><strong>onBlur</strong> — validate when a field loses focus</li>
                <li><strong>onTouched</strong> — validate on blur, then on change once touched</li>
                <li><strong>onChange</strong> — validate on every keystroke (live feedback)</li>
                <li><strong>all</strong> — validate on both change and blur simultaneously</li>
              </ul>
            </ConceptBox>

            <ConceptBox title="zodResolver + cross-field validation">
              Use z.object().refine() or .superRefine() to validate one field against another.
              The .path property tells RHF which field gets the error message.
              Example: confirmPassword must equal password.
            </ConceptBox>

            <ConceptBox title="Custom FormProvider wrapper">
              Our FormProvider wraps RHF&apos;s FormProvider and renders the form element.
              Every RHF component inside uses useFormContext() to access the shared form state
              without prop drilling. This is the core pattern for scalable form architecture.
            </ConceptBox>
          </div>
        </SectionCard>

        <SectionCard title="Code Pattern">
          <CodeBlock code={`// 1. Define schema
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

// 2. Init form
const methods = useForm({
  resolver: zodResolver(schema),
  defaultValues: { email: "", password: "" },
  mode: "onTouched",
})

// 3. Wrap with FormProvider
<FormProvider methods={methods} onSubmit={onSubmit}>
  <RHFInput name="email" label="Email" type="email" />
  <RHFInput name="password" label="Password" type="password" />
  <Button type="submit">Submit</Button>
</FormProvider>`} />
        </SectionCard>
      </div>
    </PageWrapper>
  )
}
