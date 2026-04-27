import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that govern your use of CodeMentor AI.",
}

const sections = [
  {
    title: "1. Using the service",
    body: [
      "By creating an account you agree to follow these terms. Be respectful in any community spaces, don't try to break the platform, and don't use it for anything illegal. That covers most situations honestly.",
    ],
  },
  {
    title: "2. Your account",
    body: [
      "You're responsible for keeping your password safe and for activity that happens under your account. If you spot something suspicious, contact us right away and we'll help you secure things.",
    ],
  },
  {
    title: "3. Content",
    body: [
      "Lessons, code samples, and AI-generated explanations are provided as educational material. You're free to use what you learn in your own projects. Please don't redistribute the lesson content itself without permission.",
    ],
  },
  {
    title: "4. Subscriptions and refunds",
    body: [
      "If we offer paid plans in the future, you can cancel anytime from your settings. Refund details will be made clear at checkout.",
    ],
  },
  {
    title: "5. Service availability",
    body: [
      "We aim to keep the platform running smoothly, but we can't promise 100% uptime. If something goes wrong, we'll work to fix it quickly and communicate honestly.",
    ],
  },
  {
    title: "6. Changes",
    body: [
      "These terms may evolve as the platform grows. We'll let you know if anything important changes, and continued use means you accept the latest version.",
    ],
  },
]

export default function TermsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-8 md:px-8 md:py-12">
      <PageHeader
        breadcrumbs={[{ label: "Terms" }]}
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The basic ground rules for using CodeMentor AI. Written to be read, not skimmed."
      />
      <p className="text-sm text-muted-foreground">Last updated: April 26, 2026</p>

      <article className="flex flex-col gap-8">
        {sections.map((s) => (
          <section key={s.title} className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
            {s.body.map((p, i) => (
              <p key={i} className="leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>
    </div>
  )
}
