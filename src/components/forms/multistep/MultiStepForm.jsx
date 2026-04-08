"use client"

import { FormProvider } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { StepIndicator } from "./StepIndicator"
import { Step1Personal } from "./steps/Step1Personal"
import { Step2Address } from "./steps/Step2Address"
import { Step3Professional } from "./steps/Step3Professional"
import { Step4Preferences } from "./steps/Step4Preferences"
import { Step5Review } from "./steps/Step5Review"
import { useMultiStepForm } from "./useMultiStepForm"
import { SectionCard } from "@/components/layout/PageWrapper"
import { ChevronLeft, ChevronRight, Send, RotateCcw, CheckCircle2, Database } from "lucide-react"
import { loadFromStorage, getStorageMeta } from "@/lib/localStorage"
import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const STEPS = [Step1Personal, Step2Address, Step3Professional, Step4Preferences, Step5Review]

export function MultiStepForm() {
  const {
    currentStep,
    totalSteps,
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
    isFirstStep,
    isLastStep,
    progress,
    stepTitle,
  } = useMultiStepForm()

  const [storageMeta, setStorageMeta] = useState(null)

  useEffect(() => {
    const meta = getStorageMeta("multistep_form")
    if (meta) setStorageMeta(meta)
  }, [currentStep])

  if (isSubmitted) {
    return <SuccessScreen onReset={resetForm} formData={formData} />
  }

  const StepComponent = STEPS[currentStep]

  return (
    <div className="space-y-6">
      {/* localStorage status badge */}
      {storageMeta && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 px-3 py-2 rounded-lg">
          <Database className="h-3.5 w-3.5" />
          <span>
            Progress auto-saved • Last saved:{" "}
            {new Date(storageMeta.savedAt).toLocaleTimeString()}
          </span>
          {storageMeta.expiresAt && (
            <Badge variant="outline" className="text-[10px] py-0 px-1.5 ml-auto">
              Expires {new Date(storageMeta.expiresAt).toLocaleDateString()}
            </Badge>
          )}
        </div>
      )}

      {/* Step indicator */}
      <SectionCard>
        <StepIndicator
          currentStep={currentStep}
          totalSteps={totalSteps}
          stepTitles={stepTitles}
          completedSteps={completedSteps}
          onStepClick={goToStep}
          progress={progress}
        />
      </SectionCard>

      {/* Step content */}
      <FormProvider {...methods}>
        <div className="space-y-6">
          <StepComponent formData={formData} isSubmitting={isSubmitting} />

          {/* Navigation */}
          <div
            className={cn(
              "flex items-center gap-3 pt-2",
              isFirstStep ? "justify-end" : "justify-between"
            )}
          >
            {!isFirstStep && (
              <Button
                type="button"
                variant="outline"
                onClick={goToPrev}
                disabled={isSubmitting}
                className="gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </Button>
            )}

            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetForm}
                disabled={isSubmitting}
                className="gap-1.5 text-muted-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>

              {isLastStep ? (
                <Button
                  type="button"
                  onClick={submitForm}
                  disabled={isSubmitting}
                  className="gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Application
                    </>
                  )}
                </Button>
              ) : (
                <Button type="button" onClick={goToNext} disabled={isSubmitting} className="gap-2">
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </FormProvider>
    </div>
  )
}

function SuccessScreen({ onReset, formData }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center space-y-6">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
        <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Application Submitted!</h2>
        <p className="text-muted-foreground max-w-md">
          Thank you, <strong>{formData.firstName}</strong>! Your application has been received.
          We&apos;ll review it and get back to you at{" "}
          <strong>{formData.email}</strong> within 3-5 business days.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 text-left w-full max-w-sm">
        {[
          ["Name", `${formData.firstName} ${formData.lastName}`],
          ["Job Title", formData.jobTitle],
          ["Industry", formData.industry],
          ["Remote Work", formData.remoteWork ? "Yes" : "No"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg bg-muted/50 px-4 py-3">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="text-sm font-medium mt-0.5">{value}</p>
          </div>
        ))}
      </div>

      <Button onClick={onReset} variant="outline" className="gap-2 mt-4">
        <RotateCcw className="h-4 w-4" />
        Start a New Application
      </Button>
    </div>
  )
}
