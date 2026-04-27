import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ALL_ROADMAPS, getRoadmap } from "@/lib/roadmaps"
import { RoadmapDetail } from "@/components/roadmaps/roadmap-detail"

type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return ALL_ROADMAPS.map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const roadmap = getRoadmap(slug)
  if (!roadmap) return { title: "Roadmap not found · CodeMentor" }
  return {
    title: `${roadmap.title} roadmap · CodeMentor`,
    description: roadmap.description,
  }
}

export default async function RoadmapDetailPage({
  params,
}: {
  params: Promise<Params>
}) {
  const { slug } = await params
  const roadmap = getRoadmap(slug)
  if (!roadmap) notFound()
  return <RoadmapDetail roadmap={roadmap} />
}
