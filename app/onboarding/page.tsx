import type { Metadata } from "next"
import { OnboardingWizard } from "@/components/onboarding/onboarding-wizard"

export const metadata: Metadata = {
  title: "Welcome to CodeMentor AI",
  description: "Tell us a little about your goals so we can pick the right starting point for you.",
}

export default function OnboardingPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10 md:py-16">
      <header className="flex flex-col items-center gap-3 text-center">
        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary">
          Welcome
        </span>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Let&apos;s set up your learning path
        </h1>
        <p className="max-w-xl text-pretty text-muted-foreground">
          Three quick questions and we&apos;ll point you to your first lesson. You can change all of this
          later in Settings.
        </p>
      </header>

      <OnboardingWizard />
    </div>
  )
}
