"use client"

import { useCallback, useEffect, useState } from "react"

const KEY = "codementor.roadmaps.v1"

type ProgressShape = Record<string, string[]> // roadmapSlug -> array of completed nodeIds

function read(): ProgressShape {
  if (typeof window === "undefined") return {}
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as ProgressShape) : {}
  } catch {
    return {}
  }
}

function write(p: ProgressShape) {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(KEY, JSON.stringify(p))
    window.dispatchEvent(new CustomEvent("codementor.roadmaps.update"))
  } catch {
    // ignore
  }
}

export function useRoadmapProgress(roadmapSlug: string) {
  const [completed, setCompleted] = useState<Set<string>>(() => new Set())
  const [hydrated, setHydrated] = useState(false)

  // Hydrate from localStorage after mount to avoid SSR mismatch.
  useEffect(() => {
    const all = read()
    setCompleted(new Set(all[roadmapSlug] ?? []))
    setHydrated(true)

    function onUpdate() {
      const next = read()
      setCompleted(new Set(next[roadmapSlug] ?? []))
    }
    window.addEventListener("codementor.roadmaps.update", onUpdate)
    window.addEventListener("storage", onUpdate)
    return () => {
      window.removeEventListener("codementor.roadmaps.update", onUpdate)
      window.removeEventListener("storage", onUpdate)
    }
  }, [roadmapSlug])

  const toggle = useCallback(
    (nodeId: string) => {
      setCompleted((prev) => {
        const next = new Set(prev)
        if (next.has(nodeId)) next.delete(nodeId)
        else next.add(nodeId)
        const all = read()
        all[roadmapSlug] = Array.from(next)
        write(all)
        return next
      })
    },
    [roadmapSlug],
  )

  const reset = useCallback(() => {
    const all = read()
    delete all[roadmapSlug]
    write(all)
    setCompleted(new Set())
  }, [roadmapSlug])

  return { completed, toggle, reset, hydrated }
}

/** Read-only helper for the hub page so we can show progress on each card. */
export function useAllRoadmapProgress() {
  const [map, setMap] = useState<ProgressShape>({})
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setMap(read())
    setHydrated(true)
    function onUpdate() {
      setMap(read())
    }
    window.addEventListener("codementor.roadmaps.update", onUpdate)
    window.addEventListener("storage", onUpdate)
    return () => {
      window.removeEventListener("codementor.roadmaps.update", onUpdate)
      window.removeEventListener("storage", onUpdate)
    }
  }, [])

  return { map, hydrated }
}
