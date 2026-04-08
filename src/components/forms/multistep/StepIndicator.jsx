"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { Progress } from "@/components/ui/progress"

export function StepIndicator({ currentStep, totalSteps, stepTitles, completedSteps, onStepClick, progress }) {
  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Step {currentStep + 1} of {totalSteps}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Step pills — desktop */}
      <div className="hidden md:flex items-center">
        {stepTitles.map((title, index) => {
          const isCompleted = completedSteps.has(index)
          const isCurrent = index === currentStep
          const isClickable = isCompleted || index < currentStep

          return (
            <div key={index} className="flex items-center flex-1 last:flex-none">
              {/* Step circle */}
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => isClickable && onStepClick(index)}
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all",
                  isCompleted
                    ? "border-primary bg-primary text-primary-foreground cursor-pointer"
                    : isCurrent
                    ? "border-primary bg-background text-primary"
                    : "border-muted-foreground/30 bg-background text-muted-foreground",
                  isClickable && !isCurrent && "hover:border-primary/60 cursor-pointer"
                )}
              >
                {isCompleted ? <Check className="h-4 w-4" /> : <span>{index + 1}</span>}
              </button>

              {/* Label */}
              <div className="ml-2 min-w-0 flex-1">
                <p
                  className={cn(
                    "text-xs font-medium truncate",
                    isCurrent
                      ? "text-foreground"
                      : isCompleted
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  {title}
                </p>
              </div>

              {/* Connector line */}
              {index < stepTitles.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-0.5 w-8 shrink-0 rounded-full",
                    isCompleted ? "bg-primary" : "bg-muted-foreground/20"
                  )}
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Mobile: just show current step title */}
      <div className="md:hidden">
        <p className="text-sm font-medium">{stepTitles[currentStep]}</p>
      </div>
    </div>
  )
}
