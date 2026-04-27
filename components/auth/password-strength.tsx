"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

function score(pw: string) {
  let s = 0
  if (pw.length >= 8) s++
  if (pw.length >= 12) s++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++
  if (/\d/.test(pw)) s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  return Math.min(s, 4)
}

const labels = ["Too short", "Weak", "Okay", "Strong", "Excellent"]
const colors = ["bg-muted", "bg-destructive", "bg-yellow-500", "bg-emerald-500", "bg-emerald-400"]

export function PasswordStrength({ fieldId }: { fieldId: string }) {
  const [value, setValue] = useState("")

  useEffect(() => {
    const el = document.getElementById(fieldId) as HTMLInputElement | null
    if (!el) return
    const onInput = () => setValue(el.value)
    el.addEventListener("input", onInput)
    return () => el.removeEventListener("input", onInput)
  }, [fieldId])

  const s = score(value)
  const filled = value.length === 0 ? 0 : s + 1

  return (
    <div className="space-y-1.5 pt-1">
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-colors",
              i < filled ? colors[s] : "bg-muted",
            )}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground">
        {value.length === 0
          ? "At least 8 characters with a mix of letters, numbers, and symbols."
          : labels[s]}
      </p>
    </div>
  )
}
