import { cn } from "@/lib/utils"

export function PageWrapper({ children, className }) {
  return (
    <main className={cn("flex-1 overflow-y-auto p-6 md:p-8", className)}>
      <div className="mx-auto max-w-4xl">{children}</div>
    </main>
  )
}

export function PageHeader({ title, description, badge }) {
  return (
    <div className="mb-8 space-y-1">
      {badge && (
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      {description && (
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      )}
    </div>
  )
}

export function SectionCard({ title, description, children, className }) {
  return (
    <div className={cn("rounded-xl border bg-card p-6 shadow-sm", className)}>
      {(title || description) && (
        <div className="mb-5">
          {title && <h2 className="text-base font-semibold">{title}</h2>}
          {description && (
            <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
          )}
        </div>
      )}
      {children}
    </div>
  )
}

export function CodeBlock({ code, language = "jsx" }) {
  return (
    <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-sm">
      <code className={`language-${language} text-foreground`}>{code}</code>
    </pre>
  )
}

export function ConceptBox({ title, children }) {
  return (
    <div className="rounded-lg border-l-4 border-primary bg-primary/5 px-4 py-3 space-y-1">
      <p className="text-sm font-semibold text-primary">{title}</p>
      <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
    </div>
  )
}
