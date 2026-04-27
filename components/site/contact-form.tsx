"use client"

import { useState } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setDone(true)
    }, 1100)
  }

  if (done) {
    return (
      <div className="mt-6 flex flex-col items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
        <CheckCircle2 className="h-8 w-8 text-emerald-400" />
        <h3 className="text-base font-semibold">Message sent</h3>
        <p className="text-sm text-muted-foreground">
          Thanks for reaching out. We&apos;ll get back to you shortly.
        </p>
        <Button variant="outline" onClick={() => setDone(false)}>
          Send another
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="contact-name">Your name</FieldLabel>
          <Input id="contact-name" name="name" placeholder="Jane Doe" required autoComplete="name" />
        </Field>
        <Field>
          <FieldLabel htmlFor="contact-email">Email</FieldLabel>
          <Input
            id="contact-email"
            name="email"
            type="email"
            placeholder="you@email.com"
            required
            autoComplete="email"
          />
          <FieldDescription>We&apos;ll only use this to reply to you.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
          <Input id="contact-subject" name="subject" placeholder="How can we help?" required />
        </Field>
        <Field>
          <FieldLabel htmlFor="contact-message">Message</FieldLabel>
          <Textarea
            id="contact-message"
            name="message"
            placeholder="Tell us a bit about what you're working on…"
            rows={5}
            required
          />
        </Field>
        <div className="flex items-center justify-end gap-2">
          <Button
            type="submit"
            disabled={submitting}
            className="gap-2 bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95"
          >
            {submitting ? (
              <>
                <Spinner className="h-4 w-4" />
                Sending…
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send message
              </>
            )}
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
