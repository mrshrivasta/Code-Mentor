"use client"

import { useState } from "react"
import { Bug, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

type Variant = "footer-link" | "ghost-button"

export function ReportBugButton({ variant = "footer-link" }: { variant?: Variant }) {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [details, setDetails] = useState("")
  const { toast } = useToast()

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!details.trim() || submitting) return
    setSubmitting(true)
    // UI-only — simulate a quick send.
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
      toast({
        title: "Thanks for the report",
        description: "We've logged the issue and will take a look soon.",
      })
      window.setTimeout(() => {
        setOpen(false)
        // Reset on close so the next open is clean.
        window.setTimeout(() => {
          setSubmitted(false)
          setDetails("")
        }, 200)
      }, 800)
    }, 400)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {variant === "footer-link" ? (
          <button
            type="button"
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors duration-150 hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:text-foreground"
          >
            Report a bug
          </button>
        ) : (
          <Button variant="outline" size="sm" className="gap-2">
            <Bug className="h-4 w-4" aria-hidden="true" />
            Report a bug
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bug className="h-4 w-4 text-primary" aria-hidden="true" />
            Report a bug
          </DialogTitle>
          <DialogDescription>
            Saw something broken or confusing? Tell us what happened and we&apos;ll take a look.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm font-medium">Report sent — thank you.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="bug-details">What went wrong?</Label>
              <Textarea
                id="bug-details"
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Steps to reproduce, what you expected, and what actually happened…"
                rows={5}
                className="resize-y"
              />
              <p className="text-[11px] text-muted-foreground">
                We&apos;ll receive the page URL automatically — no need to include it.
              </p>
            </div>

            <DialogFooter className="gap-2 sm:gap-2">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!details.trim() || submitting}
                className={cn(
                  "gap-2 bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95",
                )}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  "Send report"
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
