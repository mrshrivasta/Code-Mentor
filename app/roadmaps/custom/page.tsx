import type { Metadata } from "next"

import { ALL_ROADMAPS } from "@/lib/roadmaps"
import { CustomRoadmapBuilder } from "@/components/roadmaps/custom-roadmap-builder"

export const metadata: Metadata = {
  title: "Build your own roadmap · CodeMentor",
  description:
    "Set a goal, pick the topics you want, and we'll generate a personalised week-by-week learning plan.",
}

export default function CustomRoadmapPage() {
  return <CustomRoadmapBuilder roadmaps={ALL_ROADMAPS} />
}
