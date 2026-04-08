"use client"

import { useEffect, useCallback, useRef } from "react"
import { useWatch } from "react-hook-form"
import { saveToStorage, loadFromStorage, removeFromStorage } from "@/lib/localStorage"

/**
 * useFormPersist — persists form values to localStorage automatically.
 *
 * Usage:
 *   const { clearPersistedData, lastSaved } = useFormPersist({
 *     storageKey: "my-form",
 *     control,
 *     setValue,
 *     ttlMinutes: 60,
 *   })
 *
 * @param {object} options
 * @param {string} options.storageKey - Unique key for this form
 * @param {object} options.control - RHF control object
 * @param {function} options.setValue - RHF setValue function
 * @param {number} [options.ttlMinutes=120] - How long to keep data (default 2h)
 * @param {string[]} [options.exclude=[]] - Field names to exclude from persistence
 */
export function useFormPersist({ storageKey, control, setValue, ttlMinutes = 120, exclude = [] }) {
  const watchedValues = useWatch({ control })
  const lastSavedRef = useRef(null)
  const isFirstLoad = useRef(true)

  // Restore from storage on mount
  useEffect(() => {
    if (!isFirstLoad.current) return
    isFirstLoad.current = false

    const saved = loadFromStorage(storageKey)
    if (!saved) return

    Object.entries(saved).forEach(([key, value]) => {
      if (!exclude.includes(key)) {
        setValue(key, value, { shouldValidate: false, shouldDirty: false })
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey])

  // Auto-save on value changes
  useEffect(() => {
    if (isFirstLoad.current) return

    const dataToSave = { ...watchedValues }
    exclude.forEach((field) => delete dataToSave[field])

    saveToStorage(storageKey, dataToSave, ttlMinutes)
    lastSavedRef.current = new Date()
  }, [watchedValues, storageKey, ttlMinutes, exclude])

  const clearPersistedData = useCallback(() => {
    removeFromStorage(storageKey)
    lastSavedRef.current = null
  }, [storageKey])

  return {
    clearPersistedData,
    lastSaved: lastSavedRef.current,
  }
}

/**
 * useMultiStepPersist — manages multi-step form data across sessions.
 *
 * Stores { step, formData } so users can resume exactly where they left off.
 */
export function useMultiStepPersist(storageKey) {
  const save = useCallback(
    (step, formData) => {
      saveToStorage(storageKey, { step, formData }, 240) // 4h TTL
    },
    [storageKey]
  )

  const load = useCallback(() => {
    return loadFromStorage(storageKey)
  }, [storageKey])

  const clear = useCallback(() => {
    removeFromStorage(storageKey)
  }, [storageKey])

  return { save, load, clear }
}
