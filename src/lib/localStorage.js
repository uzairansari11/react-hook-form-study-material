/**
 * localStorage utilities for form persistence
 * Handles serialization, error boundaries, and TTL (time-to-live)
 */

const PREFIX = "rhf_tutorial_"

/**
 * Save data to localStorage with optional TTL
 * @param {string} key - Storage key
 * @param {*} data - Data to store
 * @param {number} [ttlMinutes] - Time to live in minutes (optional)
 */
export function saveToStorage(key, data, ttlMinutes) {
  try {
    const payload = {
      data,
      savedAt: new Date().toISOString(),
      ...(ttlMinutes && { expiresAt: new Date(Date.now() + ttlMinutes * 60 * 1000).toISOString() }),
    }
    localStorage.setItem(PREFIX + key, JSON.stringify(payload))
  } catch (err) {
    console.warn("[Storage] Failed to save:", key, err)
  }
}

/**
 * Load data from localStorage, respecting TTL
 * @param {string} key - Storage key
 * @returns {*} Stored data or null
 */
export function loadFromStorage(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return null

    const { data, expiresAt } = JSON.parse(raw)

    if (expiresAt && new Date(expiresAt) < new Date()) {
      localStorage.removeItem(PREFIX + key)
      return null
    }

    return data
  } catch (err) {
    console.warn("[Storage] Failed to load:", key, err)
    return null
  }
}

/**
 * Remove a specific key from localStorage
 */
export function removeFromStorage(key) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch (err) {
    console.warn("[Storage] Failed to remove:", key, err)
  }
}

/**
 * Clear all app-prefixed keys from localStorage
 */
export function clearAllStorage() {
  try {
    const keys = Object.keys(localStorage).filter((k) => k.startsWith(PREFIX))
    keys.forEach((k) => localStorage.removeItem(k))
  } catch (err) {
    console.warn("[Storage] Failed to clear:", err)
  }
}

/**
 * Get metadata about a stored item (when saved, when expires)
 */
export function getStorageMeta(key) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return null
    const { data: _data, ...meta } = JSON.parse(raw)
    return meta
  } catch {
    return null
  }
}
