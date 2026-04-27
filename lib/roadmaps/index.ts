import { domainRoadmaps } from "./domain-roadmaps"
import { skillRoadmaps } from "./skill-roadmaps"
import { roadmapsFAQ, roadmapProjectIdeas } from "./meta"
import type { Roadmap } from "./types"

export const ALL_ROADMAPS: Roadmap[] = [...domainRoadmaps, ...skillRoadmaps]

export const ROADMAPS_BY_SLUG: Record<string, Roadmap> = ALL_ROADMAPS.reduce(
  (acc, r) => {
    acc[r.slug] = r
    return acc
  },
  {} as Record<string, Roadmap>,
)

export function getRoadmap(slug: string): Roadmap | undefined {
  return ROADMAPS_BY_SLUG[slug]
}

export function totalNodes(r: Roadmap): number {
  return r.sections.reduce((n, s) => n + s.nodes.length, 0)
}

export { domainRoadmaps, skillRoadmaps, roadmapsFAQ, roadmapProjectIdeas }
export type { Roadmap, RoadmapSection, RoadmapNode, RoadmapFAQ, RoadmapProjectIdea } from "./types"
