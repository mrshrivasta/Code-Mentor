"use client"

import { useCallback, useEffect, useState } from "react"

const STORAGE_KEY = "codementor:completed-lessons"

type Store = Record<string, true>

function lessonId(langSlug: string, topicSlug: string) {
  return `${langSlug}:${topicSlug}`
}

function read(): Store {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === "object" ? (parsed as Store) : {}
  } catch {
    return {}
  }
}

function write(store: Store) {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    // Notify other components in the same tab.
    window.dispatchEvent(new CustomEvent("codementor:progress-update"))
  } catch {
    /* quota or disabled storage; ignore */
  }
}

/**
 * Per-(language, topic) completion state, persisted in localStorage and synced
 * across tabs / components in the same tab. Returns the boolean and a stable
 * `setComplete(value)` setter.
 */
export function useLessonProgress(langSlug: string, topicSlug: string) {
  const id = lessonId(langSlug, topicSlug)
  const [done, setDone] = useState(false)

  // Hydrate after mount so SSR + client agree.
  useEffect(() => {
    setDone(Boolean(read()[id]))
  }, [id])

  // Sync across tabs and across components in the same tab.
  useEffect(() => {
    function refresh() {
      setDone(Boolean(read()[id]))
    }
    window.addEventListener("storage", refresh)
    window.addEventListener("codementor:progress-update", refresh as EventListener)
    return () => {
      window.removeEventListener("storage", refresh)
      window.removeEventListener("codementor:progress-update", refresh as EventListener)
    }
  }, [id])

  const setComplete = useCallback(
    (value: boolean) => {
      const next = read()
      if (value) next[id] = true
      else delete next[id]
      write(next)
      setDone(value)
    },
    [id],
  )

  return { done, setComplete }
}

/**
 * Total completed lessons (for badges / dashboard). Reads from the same store.
 */
export function useCompletedLessonCount() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    function refresh() {
      setCount(Object.keys(read()).length)
    }
    refresh()
    window.addEventListener("storage", refresh)
    window.addEventListener("codementor:progress-update", refresh as EventListener)
    return () => {
      window.removeEventListener("storage", refresh)
      window.removeEventListener("codementor:progress-update", refresh as EventListener)
    }
  }, [])
  return count
}
