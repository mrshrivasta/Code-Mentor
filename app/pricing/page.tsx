import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/site/page-header"
import { PricingTable } from "@/components/pricing/pricing-table"

export const metadata: Metadata = {
  title: "Pricing — pick your plan",
  description: "Free for all 58 language tracks. Pro unlocks the AI Tutor, code execution, and mock interviews.",
}

const FAQ = [
  {
    q: "Can I really learn for free?",
    a: "Yes — the Free plan gives you full access to all 58 language tracks, daily challenges, and the community leaderboard, forever. Upgrade only when you want the AI Tutor and execution features.",
  },
  {
    q: "Do you offer student discounts?",
    a: "Verified students get Pro at 50% off. Email us with your .edu address and we'll set it up.",
  },
  {
    q: "What happens to my progress if I downgrade?",
    a: "Nothing is ever deleted. You keep your XP, badges, and history — you just lose access to the Pro-only features until you upgrade again.",
  },
  {
    q: "How does Teams billing work?",
    a: "Pay per seat per month. Add or remove seats anytime; we prorate the difference automatically on your next invoice.",
  },
]

export default function PricingPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-8 md:px-8 md:py-12">
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        eyebrow="Pricing"
        title="Simple plans, real progress"
        description="Start free with everything you need to learn. Upgrade when you want unlimited AI help, code execution, and mock interviews."
      />

      <PricingTable />

      <section className="grid gap-6 lg:grid-cols-2" aria-labelledby="faq-heading">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-primary">FAQ</span>
          <h2 id="faq-heading" className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            Questions, answered
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Still wondering something? Reach out and we&apos;ll get back to you the same day.
          </p>
          <Button asChild variant="outline" className="mt-4 w-fit gap-2">
            <Link href="/contact">
              Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <ul className="flex flex-col gap-4">
          {FAQ.map((item) => (
            <li
              key={item.q}
              className="rounded-2xl border border-border/60 bg-card/50 p-5 transition-colors hover:bg-card/80"
            >
              <h3 className="text-sm font-semibold">{item.q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="guarantee-heading"
        className="gradient-border rounded-2xl border border-border/60 bg-card/40 p-6 md:p-8"
      >
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="guarantee-heading" className="text-base font-semibold">
                14-day money-back guarantee
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Try Pro risk-free. If it isn&apos;t for you, email us within 14 days and we&apos;ll refund every penny.
              </p>
            </div>
          </div>
          <Button asChild className="bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95">
            <Link href="/onboarding">Start free</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
