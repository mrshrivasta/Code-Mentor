import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CodeMentor AI collects, uses, and protects your data.",
}

const sections = [
  {
    title: "1. What we collect",
    body: [
      "When you create an account we collect your name, email address, and the password hash. As you use the platform we also store your lesson progress, completed exercises, and high-level usage stats so we can show you your dashboard.",
      "We don't collect anything we don't need. We never sell your personal data.",
    ],
  },
  {
    title: "2. How we use your data",
    body: [
      "Your data is used to personalize your learning path, show your progress, send important account emails, and improve the platform. The AI tutor uses your recent lesson context to give relevant answers — that context isn't shared with other users.",
    ],
  },
  {
    title: "3. Cookies",
    body: [
      "We use a small number of cookies to keep you signed in and remember your preferences. We don't use third-party advertising trackers.",
    ],
  },
  {
    title: "4. Third-party services",
    body: [
      "We rely on a handful of trusted providers for hosting, email delivery, analytics, and AI inference. Each is bound by their own privacy policy and only receives the minimum data needed to do their job.",
    ],
  },
  {
    title: "5. Your rights",
    body: [
      "You can export your data, correct it, or delete your account at any time from your settings. If you have questions, reach out via the contact page and we'll respond within seven days.",
    ],
  },
  {
    title: "6. Updates to this policy",
    body: [
      "If we change anything material, we'll let you know by email and post a notice on this page. The date below tells you when this version became effective.",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-8 md:px-8 md:py-12">
      <PageHeader
        breadcrumbs={[{ label: "Privacy" }]}
        eyebrow="Legal"
        title="Privacy Policy"
        description="A plain-English summary of how we handle your data. No dark patterns, no fine print."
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
