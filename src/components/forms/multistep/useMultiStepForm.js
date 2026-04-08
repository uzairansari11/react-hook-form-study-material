"use client"

import { useState, useCallback, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { STEP_SCHEMAS, STEP_TITLES } from "@/lib/validations/multiStepForm"
import { useMultiStepPersist } from "@/hooks/useFormPersist"

const STORAGE_KEY = "multistep_form"
const TOTAL_STEPS = STEP_SCHEMAS.length

/**
 * useMultiStepForm — orchestrates a multi-step form with:
 *  - Per-step Zod validation (only validate the current step's fields)
 *  - Accumulated form data across steps
 *  - localStorage persistence (auto-restore on page reload)
 *  - Step navigation with completion tracking
 */
export function useMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})
  const [completedSteps, setCompletedSteps] = useState(new Set())
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const { save, load, clear } = useMultiStepPersist(STORAGE_KEY)

  // Per-step form instance — resolver changes when step changes
  const methods = useForm({
    resolver: zodResolver(STEP_SCHEMAS[currentStep]),
    defaultValues: formData,
    mode: "onChange",
  })

  // Restore from localStorage on mount
  useEffect(() => {
    const saved = load()
    if (saved) {
      setCurrentStep(saved.step || 0)
      setFormData(saved.formData || {})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // When step changes, repopulate form with accumulated data for that step
  useEffect(() => {
    methods.reset(formData)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep])

  const goToNext = useCallback(async () => {
    const valid = await methods.trigger()
    if (!valid) return false

    const stepValues = methods.getValues()
    const merged = { ...formData, ...stepValues }

    setFormData(merged)
    setCompletedSteps((prev) => new Set([...prev, currentStep]))

    // Persist to localStorage
    save(Math.min(currentStep + 1, TOTAL_STEPS - 1), merged)

    if (currentStep < TOTAL_STEPS - 1) {
      setCurrentStep((s) => s + 1)
    }

    return true
  }, [methods, formData, currentStep, save])

  const goToPrev = useCallback(() => {
    if (currentStep > 0) {
      // Save current step values without validating
      const stepValues = methods.getValues()
      const merged = { ...formData, ...stepValues }
      setFormData(merged)
      save(currentStep - 1, merged)
      setCurrentStep((s) => s - 1)
    }
  }, [currentStep, methods, formData, save])

  const goToStep = useCallback(
    (stepIndex) => {
      if (stepIndex < 0 || stepIndex >= TOTAL_STEPS) return
      // Can only navigate to completed steps or current step
      if (stepIndex <= currentStep || completedSteps.has(stepIndex - 1)) {
        const stepValues = methods.getValues()
        const merged = { ...formData, ...stepValues }
        setFormData(merged)
        setCurrentStep(stepIndex)
      }
    },
    [currentStep, completedSteps, methods, formData]
  )

  const submitForm = useCallback(async () => {
    const valid = await methods.trigger()
    if (!valid) return

    setIsSubmitting(true)

    try {
      const finalStepValues = methods.getValues()
      const finalData = { ...formData, ...finalStepValues }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      console.log("Form submitted:", finalData)
      setIsSubmitted(true)
      clear()

      return finalData
    } finally {
      setIsSubmitting(false)
    }
  }, [methods, formData, clear])

  const resetForm = useCallback(() => {
    setCurrentStep(0)
    setFormData({})
    setCompletedSteps(new Set())
    setIsSubmitted(false)
    methods.reset({})
    clear()
  }, [methods, clear])

  return {
    // State
    currentStep,
    totalSteps: TOTAL_STEPS,
    stepTitle: STEP_TITLES[currentStep],
    stepTitles: STEP_TITLES,
    formData,
    completedSteps,
    isSubmitting,
    isSubmitted,

    // Form
    methods,

    // Actions
    goToNext,
    goToPrev,
    goToStep,
    submitForm,
    resetForm,

    // Computed
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === TOTAL_STEPS - 1,
    progress: ((currentStep + 1) / TOTAL_STEPS) * 100,
  }
}
