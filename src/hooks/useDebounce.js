"use client"

import { useState, useEffect, useCallback, useRef } from "react"

/**
 * useDebounce — debounces a value by a given delay.
 * Useful for search inputs to avoid firing on every keystroke.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

/**
 * useDebouncedCallback — returns a debounced version of a callback.
 */
export function useDebouncedCallback(callback, delay = 300) {
  const timerRef = useRef(null)

  return useCallback(
    (...args) => {
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => callback(...args), delay)
    },
    [callback, delay]
  )
}
