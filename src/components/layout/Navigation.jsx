"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen, FileText, Home, ChevronRight,
  Puzzle, GitBranch, Menu, X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/tutorial", label: "Tutorial Guide", icon: BookOpen, badge: "Theory" },
  { href: "/custom-components", label: "Custom Components", icon: Puzzle, badge: "Guide" },
  { href: "/multistep-guide", label: "Multi-Step Guide", icon: GitBranch, badge: "Guide" },
  {
    label: "Forms",
    icon: FileText,
    children: [
      { href: "/forms/basic", label: "Basic Forms", description: "Validation, types, states" },
      { href: "/forms/advanced", label: "Advanced Features", description: "Watch, effects, arrays" },
      { href: "/forms/profile", label: "Profile Form", description: "All input types" },
      { href: "/forms/settings", label: "Settings Form", description: "Switches & preferences" },
      { href: "/forms/multistep", label: "Multi-Step Form", description: "With localStorage", badge: "Complex" },
    ],
  },
]

export function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close drawer whenever the route changes (user tapped a link)
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Lock body scroll when drawer is open on mobile
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  return (
    <>
      {/* ── Mobile top bar ──────────────────────────────────────────── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex items-center gap-3 px-4 py-3 bg-card/90 backdrop-blur-md border-b border-border">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground font-bold text-[10px]">
            RHF
          </div>
          <span className="text-sm font-semibold">React Hook Form</span>
        </div>
      </div>

      {/* ── Mobile overlay backdrop ──────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Sidebar — desktop: always visible; mobile: drawer ─────────── */}
      <nav
        className={cn(
          // Mobile: off-screen drawer
          "fixed top-0 left-0 z-50 h-full w-72 flex flex-col border-r bg-card/95 backdrop-blur-sm transition-transform duration-300 ease-in-out",
          "md:static md:z-auto md:w-64 md:h-screen md:translate-x-0 md:flex md:shrink-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo row */}
        <div className="relative flex items-center justify-between px-4 py-4">
          {/* Gradient glow behind logo */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />

          <div className="flex items-center gap-3 relative">
            {/* Icon badge */}
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 shadow-lg shadow-primary/30">
              <span className="text-xs font-black tracking-tight text-primary-foreground select-none">RHF</span>
              {/* Subtle inner highlight */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/20 to-white/10" />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold leading-tight text-foreground tracking-tight">
                React Hook Form
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                <p className="text-[11px] text-muted-foreground font-medium">Tutorial &amp; Playground</p>
              </div>
            </div>
          </div>

          {/* Close button — mobile only */}
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="md:hidden relative flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <Separator />

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            if (item.children) {
              return <NavGroup key={item.label} item={item} pathname={pathname} />
            }

            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <Badge
                    className={cn(
                      "text-[10px] py-0 px-1.5 border",
                      isActive
                        ? "bg-primary-foreground/15 text-primary-foreground border-primary-foreground/25"
                        : "bg-muted text-muted-foreground border-border"
                    )}
                  >
                    {item.badge}
                  </Badge>
                )}
              </Link>
            )
          })}
        </div>

        <Separator />
        <div className="px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Built with React Hook Form + Zod + shadcn/ui
          </p>
        </div>
      </nav>
    </>
  )
}

function NavGroup({ item, pathname }) {
  const Icon = item.icon

  return (
    <div className="space-y-0.5">
      <div className="flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3.5 w-3.5" />
        {item.label}
      </div>
      {item.children.map((child) => {
        const isActive = pathname === child.href
        return (
          <Link
            key={child.href}
            href={child.href}
            className={cn(
              "flex items-start gap-2 rounded-md px-3 py-2.5 text-sm transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            <ChevronRight className="h-3.5 w-3.5 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-medium">{child.label}</span>
                {child.badge && (
                  <Badge
                    className={cn(
                      "text-[10px] py-0 px-1.5 border",
                      isActive
                        ? "bg-primary-foreground/15 text-primary-foreground border-primary-foreground/25"
                        : "bg-muted text-muted-foreground border-border"
                    )}
                  >
                    {child.badge}
                  </Badge>
                )}
              </div>
              {child.description && (
                <p className="text-xs opacity-70">{child.description}</p>
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}
