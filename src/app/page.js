import Link from "next/link"
import { PageWrapper } from "@/components/layout/PageWrapper"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  BookOpen,
  Code2,
  Layers,
  Zap,
  Shield,
  Database,
  ArrowRight,
  Star,
  CheckCircle2,
} from "lucide-react"

const FEATURES = [
  {
    icon: Code2,
    title: "17+ Custom RHF Components",
    description:
      "Input, Select, Checkbox, Switch, DatePicker, DateRangePicker, Combobox, MultiSelect, Slider, TagInput, OTP, Rating, ColorPicker, FileUpload.",
  },
  {
    icon: Shield,
    title: "Zod Schema Validation",
    description:
      "Every form has full Zod schemas. Learn refinements, cross-field validation, custom error maps, and coerce.",
  },
  {
    icon: Layers,
    title: "Multi-Step Form",
    description:
      "5-step complex form with per-step validation, step navigation, completion tracking, and localStorage persistence.",
  },
  {
    icon: Database,
    title: "localStorage Persistence",
    description:
      "Custom useFormPersist hook auto-saves to localStorage with TTL expiry so users never lose progress.",
  },
  {
    icon: Zap,
    title: "Advanced RHF Features",
    description:
      "useFieldArray, useWatch, setValue, getValues, setError, conditional fields, dependent validation.",
  },
  {
    icon: BookOpen,
    title: "Full Tutorial Guide",
    description:
      "Comprehensive theory + code for every concept. Perfect for learning or reference.",
  },
]

const FORM_DEMOS = [
  {
    href: "/forms/basic",
    title: "Basic Forms",
    badge: "Beginner",
    badgeVariant: "secondary",
    description: "Contact, login, registration forms. Covers validation modes, error display, reset.",
    concepts: ["useForm", "zodResolver", "handleSubmit", "validation modes"],
  },
  {
    href: "/forms/advanced",
    title: "Advanced Features",
    badge: "Intermediate",
    badgeVariant: "default",
    description: "Dynamic arrays, live field watchers, programmatic control, conditional fields.",
    concepts: ["useFieldArray", "useWatch", "setValue", "conditional rendering"],
  },
  {
    href: "/forms/profile",
    title: "Profile Form",
    badge: "All Inputs",
    badgeVariant: "outline",
    description: "Every input type in one form. Uses every custom RHF component we built.",
    concepts: ["DatePicker", "MultiSelect", "FileUpload", "Slider", "ColorPicker"],
  },
  {
    href: "/forms/settings",
    title: "Settings Form",
    badge: "UX Patterns",
    badgeVariant: "secondary",
    description: "Notifications, privacy, appearance settings. Grouped switches and toggles.",
    concepts: ["Switch groups", "nested fields", "auto-save"],
  },
  {
    href: "/forms/multistep",
    title: "Multi-Step Form",
    badge: "Complex",
    badgeVariant: "destructive",
    description: "5-step job application. Per-step validation, browser storage, step navigation.",
    concepts: ["Step management", "localStorage", "accumulated state", "resume"],
  },
]

export default function HomePage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <div className="mb-12 space-y-4">
        <Badge variant="outline" className="text-xs">
          Production-Grade Architecture
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">
          React Hook Form
          <br />
          <span className="text-primary">Complete Tutorial</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          A comprehensive playground covering every React Hook Form concept — from basic validation to
          complex multi-step forms with localStorage persistence. Built with Next.js, shadcn/ui,
          and Zod.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild size="lg" className="gap-2">
            <Link href="/tutorial">
              <BookOpen className="h-4 w-4" />
              Read Tutorial
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link href="/forms/basic">
              Start with Basics
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <Separator className="my-8" />

      {/* Features grid */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-6">What&apos;s Covered</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="rounded-xl border bg-card p-5 space-y-3 hover:shadow-md transition-shadow"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <Separator className="my-8" />

      {/* Form demos */}
      <div>
        <h2 className="text-xl font-semibold mb-6">Form Demos</h2>
        <div className="space-y-3">
          {FORM_DEMOS.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="group flex items-start gap-4 rounded-xl border bg-card p-5 hover:border-primary/50 hover:shadow-sm transition-all"
            >
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold">{demo.title}</span>
                  <Badge variant={demo.badgeVariant} className="text-xs">
                    {demo.badge}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{demo.description}</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {demo.concepts.map((c) => (
                    <code
                      key={c}
                      className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono"
                    >
                      {c}
                    </code>
                  ))}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 mt-1 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-xl bg-primary/5 border border-primary/20 p-6 text-center space-y-3">
        <Star className="h-8 w-8 text-primary mx-auto" />
        <h3 className="font-semibold">Ready to learn?</h3>
        <p className="text-sm text-muted-foreground">
          Start with the Tutorial Guide to understand the theory, then explore the form demos.
        </p>
        <Button asChild>
          <Link href="/tutorial">Open Tutorial Guide</Link>
        </Button>
      </div>
    </PageWrapper>
  )
}
