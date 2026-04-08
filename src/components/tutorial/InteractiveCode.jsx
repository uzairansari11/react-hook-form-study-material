"use client"

import { useState, useRef } from "react"
import { Copy, Check, ChevronDown, ChevronRight, Play } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

/**
 * CopyButton — copy code snippet to clipboard
 */
export function CopyButton({ code, className }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-all",
        "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground",
        copied && "text-green-400",
        className
      )}
      aria-label="Copy code"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" />
          Copy
        </>
      )}
    </button>
  )
}

/**
 * InteractiveCodeBlock — syntax-highlighted code with copy button and labels
 */
export function InteractiveCodeBlock({ code, label, language = "jsx", highlight = [] }) {
  const lines = code.split("\n")

  return (
    <div className="group relative rounded-xl border border-border bg-[#0d1117] overflow-hidden my-4">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#161b22] border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/70" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <div className="h-3 w-3 rounded-full bg-green-500/70" />
          </div>
          {label && (
            <span className="text-xs text-muted-foreground font-mono">{label}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-[10px] py-0 font-mono border-border text-muted-foreground">
            {language}
          </Badge>
          <CopyButton code={code} />
        </div>
      </div>

      {/* Code content */}
      <pre className="overflow-x-auto p-4 text-sm font-mono leading-relaxed">
        {lines.map((line, i) => (
          <div
            key={i}
            className={cn(
              "flex",
              highlight.includes(i + 1) && "bg-primary/10 -mx-4 px-4 border-l-2 border-primary"
            )}
          >
            <span className="w-8 shrink-0 select-none text-right text-xs text-muted-foreground/40 pr-4 pt-px">
              {i + 1}
            </span>
            <span className="text-slate-300 break-words whitespace-pre-wrap">{line}</span>
          </div>
        ))}
      </pre>
    </div>
  )
}

/**
 * Collapsible — expandable/collapsible section
 */
export function Collapsible({ title, children, defaultOpen = false, badge, badgeVariant = "secondary" }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden my-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "flex w-full items-center justify-between px-5 py-4 text-left transition-colors",
          "hover:bg-muted/30",
          open && "bg-muted/20"
        )}
      >
        <div className="flex items-center gap-3">
          {open ? (
            <ChevronDown className="h-4 w-4 shrink-0 text-primary" />
          ) : (
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          )}
          <span className="font-semibold text-sm">{title}</span>
          {badge && (
            <Badge variant={badgeVariant} className="text-[10px] py-0">
              {badge}
            </Badge>
          )}
        </div>
        <span className="text-xs text-muted-foreground">
          {open ? "Collapse" : "Expand"}
        </span>
      </button>

      {open && (
        <div className="border-t border-border px-5 py-4 space-y-3">
          {children}
        </div>
      )}
    </div>
  )
}

/**
 * ApiCard — displays an API method/prop with signature, description, examples
 */
export function ApiCard({ name, signature, description, returns, example, params = [] }) {
  const [showExample, setShowExample] = useState(false)

  return (
    <div className="rounded-lg border border-border bg-card/50 overflow-hidden">
      <div className="flex items-start gap-3 px-4 py-3">
        <code className="shrink-0 text-sm font-mono text-primary bg-primary/10 px-2 py-0.5 rounded">
          {name}
        </code>
        {signature && (
          <code className="text-xs font-mono text-amber-400/80 mt-0.5">{signature}</code>
        )}
      </div>

      {params.length > 0 && (
        <div className="border-t border-border px-4 py-2 bg-muted/10">
          <p className="text-xs font-semibold text-muted-foreground mb-2">Parameters</p>
          <div className="space-y-1">
            {params.map(([pname, ptype, pdesc]) => (
              <div key={pname} className="flex items-start gap-2 text-xs">
                <code className="text-blue-400 font-mono shrink-0">{pname}</code>
                <code className="text-amber-400/70 font-mono shrink-0">{ptype}</code>
                <span className="text-muted-foreground">{pdesc}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="px-4 py-2 border-t border-border">
        <p className="text-sm text-muted-foreground">{description}</p>
        {returns && (
          <p className="text-xs text-muted-foreground mt-1">
            <span className="font-semibold">Returns:</span>{" "}
            <code className="text-green-400 font-mono">{returns}</code>
          </p>
        )}
      </div>

      {example && (
        <div className="border-t border-border">
          <button
            type="button"
            onClick={() => setShowExample(!showExample)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors w-full"
          >
            <Play className="h-3 w-3" />
            {showExample ? "Hide example" : "Show example"}
          </button>
          {showExample && (
            <div className="border-t border-border">
              <InteractiveCodeBlock code={example} language="jsx" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * PropTable — interactive prop reference table
 */
export function PropTable({ rows, title }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-border">
      {title && (
        <div className="bg-muted/30 px-4 py-2 border-b border-border">
          <p className="text-xs font-semibold text-muted-foreground">{title}</p>
        </div>
      )}
      <table className="w-full text-xs border-collapse">
        <thead>
          <tr className="bg-muted/20">
            <th className="text-left p-3 border-b border-border font-semibold text-foreground">Name</th>
            <th className="text-left p-3 border-b border-border font-semibold text-foreground">Type</th>
            <th className="text-left p-3 border-b border-border font-semibold text-foreground">Default</th>
            <th className="text-left p-3 border-b border-border font-semibold text-foreground">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, type, def, desc], i) => (
            <tr key={i} className="border-b border-border/50 hover:bg-muted/10 transition-colors">
              <td className="p-3 font-mono text-primary font-medium">{name}</td>
              <td className="p-3 font-mono text-amber-400/80">{type}</td>
              <td className="p-3 text-muted-foreground font-mono text-[11px]">{def || "—"}</td>
              <td className="p-3 text-muted-foreground leading-relaxed">{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * ConceptHighlight — standout concept callout
 */
export function ConceptHighlight({ title, type = "info", children }) {
  const styles = {
    info: "border-blue-500/30 bg-blue-500/5 text-blue-400",
    warning: "border-yellow-500/30 bg-yellow-500/5 text-yellow-400",
    success: "border-green-500/30 bg-green-500/5 text-green-400",
    danger: "border-red-500/30 bg-red-500/5 text-red-400",
  }

  return (
    <div className={cn("rounded-lg border px-4 py-3 my-3", styles[type])}>
      <p className="text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
      <div className="text-sm text-foreground/80 leading-relaxed">{children}</div>
    </div>
  )
}

/**
 * SectionNav — jump links for tutorial sections
 */
export function SectionNav({ sections }) {
  const [active, setActive] = useState(sections[0]?.id)

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
      setActive(id)
    }
  }

  return (
    <nav className="sticky top-4 space-y-1">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
        On this page
      </p>
      {sections.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => scrollTo(s.id)}
          className={cn(
            "block w-full text-left text-xs px-3 py-1.5 rounded-md transition-colors truncate",
            active === s.id
              ? "bg-primary/20 text-primary font-medium"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
          )}
        >
          {s.label}
        </button>
      ))}
    </nav>
  )
}
