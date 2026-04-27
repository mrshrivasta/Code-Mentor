"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AlertCircle, CheckCircle2, ShieldCheck } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { PasswordInput } from "./password-input"
import { PasswordStrength } from "./password-strength"

export function ResetPasswordForm() {
  const router = useRouter()
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [authed, setAuthed] = useState(false)

  // The user must arrive here with an active session created by /auth/callback
  // after they clicked the password reset link. If not, send them to /forgot-password.
  useEffect(() => {
    const supabase = createClient()
    let cancelled = false
    async function check() {
      const { data } = await supabase.auth.getUser()
      if (cancelled) return
      setAuthed(Boolean(data.user))
      setChecking(false)
    }
    check()
    return () => {
      cancelled = true
    }
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    if (password.length < 8) {
      setError("Password must be at least 8 characters.")
      return
    }
    if (password !== confirm) {
      setError("Passwords don't match. Re-enter them and try again.")
      return
    }
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.updateUser({ password })
      if (error) {
        setError(error.message)
        return
      }
      setDone(true)
      setTimeout(() => {
        router.push("/dashboard")
        router.refresh()
      }, 1600)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  if (checking) {
    return (
      <div className="flex items-center justify-center py-10 text-sm text-muted-foreground">
        <Spinner className="mr-2 size-4" /> Verifying your reset link...
      </div>
    )
  }

  if (!authed) {
    return (
      <div className="space-y-4">
        <div className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <p className="text-destructive">
            This password reset link is invalid or has expired. Please request a new one.
          </p>
        </div>
        <Button asChild className="w-full" size="lg">
          <Link href="/forgot-password">Request a new reset link</Link>
        </Button>
      </div>
    )
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
          <CheckCircle2 className="h-5 w-5" />
        </span>
        <div className="space-y-1">
          <p className="text-sm font-medium">Password updated</p>
          <p className="text-sm text-muted-foreground">
            You&apos;re all set. Redirecting you to your dashboard&hellip;
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="flex items-start gap-2 rounded-lg border border-border/60 bg-card/40 px-3 py-2 text-sm text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <p>Choose a strong, unique password. We&apos;ll sign you in automatically afterwards.</p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <p className="text-destructive">{error}</p>
        </div>
      )}

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="new-password">New password</FieldLabel>
          <PasswordInput
            id="new-password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordStrength fieldId="new-password" />
        </Field>

        <Field>
          <FieldLabel htmlFor="confirm-password">Confirm password</FieldLabel>
          <PasswordInput
            id="confirm-password"
            autoComplete="new-password"
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter your new password"
          />
          <FieldDescription>Both passwords must match.</FieldDescription>
        </Field>
      </FieldGroup>

      <Button type="submit" className="w-full" size="lg" disabled={loading}>
        {loading ? <Spinner className="size-4" /> : null}
        {loading ? "Saving..." : "Update password"}
      </Button>
    </form>
  )
}
