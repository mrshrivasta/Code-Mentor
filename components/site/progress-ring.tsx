"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  /** 0-100 */
  value: number
  size?: number
  stroke?: number
  className?: string
  trackClassName?: string
  /** Class for the moving stroke (use a text-* color). Defaults to text-primary. */
  indicatorClassName?: string
  children?: React.ReactNode
  ariaLabel?: string
}

/**
 * Lightweight, accessible circular progress with a soft animation when it
 * scrolls into view. Honors prefers-reduced-motion.
 */
export function ProgressRing({
  value,
  size = 96,
  stroke = 8,
  className,
  trackClassName,
  indicatorClassName,
  children,
  ariaLabel,
}: Props) {
  const target = Math.max(0, Math.min(100, value))
  const [shown, setShown] = useState(0)
  const ref = useRef<HTMLDivElement | null>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setShown(target)
      return
    }

    function start() {
      if (startedRef.current) return
      startedRef.current = true
      const startTs = performance.now()
      const duration = 900
      function tick(now: number) {
        const t = Math.min(1, (now - startTs) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setShown(target * eased)
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            start()
            obs.disconnect()
            break
          }
        }
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [target])

  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const dash = (shown / 100) * circumference

  return (
    <div
      ref={ref}
      className={cn("relative inline-flex items-center justify-center", className)}
      role="img"
      aria-label={ariaLabel ?? `${Math.round(target)} percent complete`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          className={cn("fill-none stroke-current text-muted/40", trackClassName)}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeLinecap="round"
          className={cn("fill-none stroke-current text-primary transition-[stroke-dasharray] duration-300", indicatorClassName)}
          strokeDasharray={`${dash} ${circumference - dash}`}
        />
      </svg>
      {children ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center">
          {children}
        </div>
      ) : null}
    </div>
  )
}
