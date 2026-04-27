import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import { SpeedRun } from "@/components/practice/speed-run"
import { speedDrills } from "@/lib/practice-data"

export const metadata: Metadata = {
  title: "Speed learning",
  description: "Timed sprints that drill core vocabulary into muscle memory.",
}

export default function SpeedPage() {
  return (
    <div className="container max-w-3xl py-8">
      <PageHeader
        eyebrow="Practice / Speed learning"
        title="Speed learning"
        description="Race the clock. Type the answer, hit enter, repeat. Build instant recall on the fundamentals."
        breadcrumbs={[{ href: "/practice", label: "Practice" }, { label: "Speed learning" }]}
      />
      <div className="pt-8">
        <SpeedRun drills={speedDrills} />
      </div>
    </div>
  )
}
