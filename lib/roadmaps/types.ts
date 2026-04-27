export type RoadmapLevel = "Beginner" | "Intermediate" | "Advanced"

export type RoadmapNode = {
  /** Unique within the roadmap. */
  id: string
  title: string
  /** Short, plain-English explanation shown under the title. */
  note?: string
  level?: RoadmapLevel
  /** Optional href into an existing learn/practice page. */
  href?: string

  // ---- Optional fields used by the UI when present. ---- //
  /** Categorisation pill. Falls back to deriving from `level` when missing. */
  type?: "core" | "recommended" | "optional" | "project"
  /** Longer expandable summary. Falls back to `note` in the UI. */
  summary?: string
  /** Estimated minutes — used by the custom builder. */
  estMinutes?: number
  resources?: {
    label: string
    href: string
    kind: "lesson" | "video" | "article" | "exercise" | "project" | "external"
  }[]
}

export type RoadmapSectionKind =
  | "Fundamentals"
  | "Core Skills"
  | "Intermediate Skills"
  | "Advanced Topics"
  | "Real-world Projects"
  | "Tools & Ecosystem"
  | "Career Preparation"

export type RoadmapSection = {
  kind: RoadmapSectionKind
  /** Optional plain-English summary of the section. */
  summary?: string
  nodes: RoadmapNode[]

  // Optional aliases — components fall back to `kind` / `summary` / a derived id
  // when these are missing.
  id?: string
  title?: string
  description?: string
}

export type RoadmapKind = "domain" | "skill"

export type Roadmap = {
  slug: string
  title: string
  tagline: string
  description: string
  /** Tailwind gradient pair used in card / hero accents. */
  accent: string
  /** Single-character or short label for the icon tile. */
  icon: string
  /** Approximate hours to comfortably finish the path. */
  hours: number
  /** "domain" = career path, "skill" = single-technology deep-dive. */
  kind: RoadmapKind
  /** Section ordering follows the `sections` array. */
  sections: RoadmapSection[]

  // ---- Optional metadata used by the UI when present. ---- //
  level?: RoadmapLevel
  audience?: string
  outcomes?: string[]
  roles?: string[]
  prerequisites?: string[]
  tags?: string[]
}

export type RoadmapFAQ = {
  q: string
  a: string
}

export type RoadmapProjectIdea = {
  title: string
  blurb: string
  skills: string[]
  level: RoadmapLevel
  hours: number
}
