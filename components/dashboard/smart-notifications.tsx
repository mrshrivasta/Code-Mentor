import Link from "next/link"
import { AlertTriangle, ArrowRight, Bell, CheckCircle2, Info } from "lucide-react"
import { smartNotifications } from "@/lib/learner-data"
import { cn } from "@/lib/utils"

const toneToIcon = {
  warning: AlertTriangle,
  info: Info,
  success: CheckCircle2,
}

const toneToColor = {
  warning: "border-chart-4/40 bg-chart-4/5 text-chart-4",
  info: "border-chart-1/40 bg-chart-1/5 text-chart-1",
  success: "border-chart-3/40 bg-chart-3/5 text-chart-3",
}

export function SmartNotifications() {
  return (
    <article
      aria-labelledby="smart-notifications-heading"
      className="gradient-border rounded-2xl border border-border/60 bg-card/60 p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 id="smart-notifications-heading" className="text-base font-semibold">
            Smart notifications
          </h3>
          <p className="text-xs text-muted-foreground">Nudges based on your goals, streaks and quiz results.</p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Bell className="h-4 w-4" />
        </span>
      </div>

      <ul className="mt-5 flex flex-col gap-2.5">
        {smartNotifications.map((n) => {
          const Icon = toneToIcon[n.tone]
          return (
            <li
              key={n.id}
              className={cn(
                "flex items-start gap-3 rounded-xl border p-3 transition-all hover:shadow-sm",
                toneToColor[n.tone],
              )}
            >
              <span className="mt-0.5 shrink-0">
                <Icon className="h-4 w-4" />
              </span>
              <div className="flex-1">
                <p className="text-sm leading-snug text-foreground">{n.message}</p>
                {n.cta && (
                  <Link
                    href={n.cta.href}
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium hover:underline"
                  >
                    {n.cta.label} <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
