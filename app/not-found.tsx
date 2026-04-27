import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft, Compass, Home, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Page not found",
  description: "Sorry, we couldn't find the page you were looking for.",
}

const suggestions = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "All learning tracks", href: "/learn" },
  { label: "Roadmaps", href: "/roadmaps" },
  { label: "Daily challenges", href: "/challenges" },
  { label: "Career insights", href: "/career" },
  { label: "Pricing", href: "/pricing" },
]

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-10 px-4 py-16 text-center md:py-24">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-3xl"
        />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-border/60 bg-card/60 text-primary shadow-lg shadow-primary/10">
          <Compass className="h-9 w-9" aria-hidden="true" />
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <span className="font-mono text-sm uppercase tracking-[0.4em] text-primary">404</span>
        <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
          We can&apos;t find that page
        </h1>
        <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          The link may be broken, the page might have moved, or you may have mistyped the URL. Either way,
          let&apos;s get you back on track.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          asChild
          size="lg"
          className="bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95"
        >
          <Link href="/" className="flex items-center gap-2">
            <Home className="h-4 w-4" aria-hidden="true" />
            Go home
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/dashboard" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Open dashboard
          </Link>
        </Button>
      </div>

      <section
        aria-labelledby="suggestions-heading"
        className="w-full rounded-2xl border border-border/60 bg-card/40 p-6 text-left"
      >
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Search className="h-4 w-4 text-primary" aria-hidden="true" />
          <h2 id="suggestions-heading">Try one of these instead</h2>
        </div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {suggestions.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="flex items-center justify-between gap-2 rounded-lg border border-transparent px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-border/60 hover:bg-card hover:text-foreground"
              >
                <span>{s.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
