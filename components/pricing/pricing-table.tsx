"use client"

import Link from "next/link"
import { useState } from "react"
import { Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Tier = {
  id: "free" | "pro" | "teams"
  name: string
  tagline: string
  monthlyUsd: number
  monthlyInr: number
  features: string[]
  ctaLabel: string
  ctaHref: string
  highlighted?: boolean
}

const TIERS: Tier[] = [
  {
    id: "free",
    name: "Free",
    tagline: "Everything you need to start.",
    monthlyUsd: 0,
    monthlyInr: 0,
    features: [
      "All 58 language tracks",
      "Basic practice modes",
      "Daily challenges",
      "Community leaderboard",
      "Public roadmaps",
    ],
    ctaLabel: "Get started",
    ctaHref: "/onboarding",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "For serious learners going job-ready.",
    monthlyUsd: 12,
    monthlyInr: 999,
    features: [
      "Everything in Free",
      "AI Tutor (unlimited questions)",
      "Code editor with execution",
      "Mock interview simulator",
      "Certificate on completion",
      "Priority support",
    ],
    ctaLabel: "Upgrade to Pro",
    ctaHref: "/signup?plan=pro",
    highlighted: true,
  },
  {
    id: "teams",
    name: "Teams",
    tagline: "For coding bootcamps and squads.",
    monthlyUsd: 29,
    monthlyInr: 2400,
    features: [
      "Everything in Pro",
      "Team dashboard",
      "Progress reports",
      "Custom learning paths",
      "Dedicated support",
      "SSO & invoicing",
    ],
    ctaLabel: "Talk to sales",
    ctaHref: "/contact?topic=teams",
  },
]

const YEARLY_DISCOUNT = 0.2 // 20% off

function formatUsd(amount: number) {
  if (amount === 0) return "$0"
  return `$${amount}`
}
function formatInr(amount: number) {
  if (amount === 0) return "₹0"
  return `₹${amount.toLocaleString("en-IN")}`
}

export function PricingTable() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly")

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-center">
        <BillingToggle value={billing} onChange={setBilling} />
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {TIERS.map((tier) => {
          const monthlyUsd =
            billing === "yearly" ? Math.round(tier.monthlyUsd * (1 - YEARLY_DISCOUNT)) : tier.monthlyUsd
          const monthlyInr =
            billing === "yearly" ? Math.round(tier.monthlyInr * (1 - YEARLY_DISCOUNT)) : tier.monthlyInr
          const perSeat = tier.id === "teams"

          return (
            <article
              key={tier.id}
              className={cn(
                "relative flex flex-col gap-6 rounded-2xl border bg-card/50 p-6 transition-all",
                tier.highlighted
                  ? "border-primary shadow-lg shadow-primary/10 md:-translate-y-2"
                  : "border-border/60 hover:bg-card/80",
              )}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border border-primary/40 bg-gradient-to-br from-primary to-accent px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary-foreground shadow">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Most popular
                </span>
              )}

              <header className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold">{tier.name}</h3>
                <p className="text-sm text-muted-foreground">{tier.tagline}</p>
              </header>

              <div className="flex flex-col gap-1">
                {tier.monthlyUsd === 0 ? (
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-semibold tracking-tight">$0</span>
                    <span className="text-sm text-muted-foreground">forever</span>
                  </p>
                ) : (
                  <>
                    <p className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-semibold tracking-tight">{formatUsd(monthlyUsd)}</span>
                      <span className="text-sm text-muted-foreground">/ month{perSeat ? " · seat" : ""}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      or {formatInr(monthlyInr)} / month{perSeat ? " per seat" : ""} ·{" "}
                      <span className="text-foreground/80">
                        billed {billing === "yearly" ? "yearly (save 20%)" : "monthly"}
                      </span>
                    </p>
                  </>
                )}
              </div>

              <ul className="flex flex-col gap-2.5 text-sm">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                asChild
                size="lg"
                variant={tier.highlighted ? "default" : "outline"}
                className={cn(
                  "mt-auto w-full",
                  tier.highlighted &&
                    "bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95",
                )}
              >
                <Link href={tier.ctaHref}>{tier.ctaLabel}</Link>
              </Button>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function BillingToggle({
  value,
  onChange,
}: {
  value: "monthly" | "yearly"
  onChange: (v: "monthly" | "yearly") => void
}) {
  return (
    <div
      role="tablist"
      aria-label="Billing frequency"
      className="inline-flex items-center gap-1 rounded-full border border-border/60 bg-card/60 p-1"
    >
      <button
        type="button"
        role="tab"
        aria-selected={value === "monthly"}
        onClick={() => onChange("monthly")}
        className={cn(
          "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
          value === "monthly" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
        )}
      >
        Monthly
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={value === "yearly"}
        onClick={() => onChange("yearly")}
        className={cn(
          "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
          value === "yearly" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
        )}
      >
        Yearly
        <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
          -20%
        </span>
      </button>
    </div>
  )
}
