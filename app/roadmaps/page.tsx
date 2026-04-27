import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Compass, Sparkles, Target } from "lucide-react"

import { domainRoadmaps, roadmapsFAQ, roadmapProjectIdeas, skillRoadmaps } from "@/lib/roadmaps"
import { RoadmapsBrowser } from "@/components/roadmaps/roadmaps-browser"
import { RoadmapsFAQ } from "@/components/roadmaps/roadmaps-faq"
import { RoadmapsHero } from "@/components/roadmaps/roadmaps-hero"
import { RoadmapProjects } from "@/components/roadmaps/roadmap-projects"

export const metadata: Metadata = {
  title: "Roadmaps · CodeMentor",
  description:
    "Step-by-step learning paths for every developer role — from frontend to AI/ML. Pick a roadmap, follow the nodes, ship the projects.",
}

export default function RoadmapsHubPage() {
  return (
    <div className="space-y-12 pb-16">
      <RoadmapsHero
        domainCount={domainRoadmaps.length}
        skillCount={skillRoadmaps.length}
      />

      <RoadmapsBrowser domainRoadmaps={domainRoadmaps} skillRoadmaps={skillRoadmaps} />

      <section className="rounded-2xl border border-border/60 bg-card/30 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <Sparkles className="h-5 w-5 text-primary" />
              Build your own roadmap
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Mix and match topics from across CodeMentor. Add your goal, set a weekly pace, drag in
              the lessons that matter to you and we&apos;ll generate a personalised plan.
            </p>
          </div>
          <Link
            href="/roadmaps/custom"
            className="hidden shrink-0 items-center gap-2 rounded-xl bg-gradient-to-br from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Open the builder
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Target, title: "Pick a goal", body: "A role, a deadline, or a project you want to ship." },
            { icon: Compass, title: "Curate nodes", body: "Drag in topics from any track on CodeMentor." },
            { icon: Sparkles, title: "Get a weekly plan", body: "We turn it into a week-by-week schedule that fits your life." },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-border/60 bg-card/40 p-4">
              <item.icon className="h-4 w-4 text-primary" />
              <h3 className="mt-2 text-sm font-medium text-foreground">{item.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
        <Link
          href="/roadmaps/custom"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-primary to-accent px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:hidden"
        >
          Open the builder
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <RoadmapProjects ideas={roadmapProjectIdeas} />

      <RoadmapsFAQ items={roadmapsFAQ} />
    </div>
  )
}
