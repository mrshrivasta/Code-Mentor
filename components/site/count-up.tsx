"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  to: number
  /** Optional starting value. Defaults to 0. */
  from?: number
  /** Duration in ms. */
  duration?: number
  /** Decimal places for the rendered number. */
  decimals?: number
  /** Use locale-aware grouping (e.g. 4,820). Defaults to true. */
  group?: boolean
  prefix?: string
  suffix?: string
  className?: string
  /** Re-trigger when this prop changes (e.g. when a section becomes visible). */
  trigger?: unknown
  /** Aria label. Falls back to the final formatted value. */
  ariaLabel?: string
}

/**
 * Animates a number from `from` -> `to` once it scrolls into view.
 * Honors prefers-reduced-motion and skips the animation in that case.
 */
export function CountUp({
  to,
  from = 0,
  duration = 1200,
  decimals = 0,
  group = true,
  prefix = "",
  suffix = "",
  className,
  trigger,
  ariaLabel,
}: Props) {
  const [val, setVal] = useState<number>(from)
  const ref = useRef<HTMLSpanElement | null>(null)
  const startedRef = useRef(false)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setVal(to)
      return
    }

    function start() {
      if (startedRef.current) return
      startedRef.current = true
      const startTs = performance.now()
      const delta = to - from
      function tick(now: number) {
        const t = Math.min(1, (now - startTs) / Math.max(1, duration))
        // ease-out cubic — finishes briskly, decelerates softly at the end
        const eased = 1 - Math.pow(1 - t, 3)
        setVal(from + delta * eased)
        if (t < 1) rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            start()
            obs.disconnect()
            break
          }
        }
      },
      { threshold: 0.35 },
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [to, from, duration, trigger])

  const formatted = val.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: group,
  })

  const finalLabel = `${prefix}${to.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: group })}${suffix}`

  return (
    <span ref={ref} className={cn("tabular-nums", className)} aria-label={ariaLabel ?? finalLabel}>
      <span aria-hidden="true">
        {prefix}
        {formatted}
        {suffix}
      </span>
    </span>
  )
}
