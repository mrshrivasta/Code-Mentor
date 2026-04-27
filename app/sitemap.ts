import type { MetadataRoute } from "next"
import { LANGUAGES, TOPICS } from "@/lib/learn"

const SITE_URL = "https://v0-codementor.vercel.app"

const STATIC_ROUTES = [
  "",
  "/dashboard",
  "/learn",
  "/roadmaps",
  "/roadmaps/custom",
  "/challenges",
  "/practice",
  "/missions",
  "/leaderboard",
  "/calendar",
  "/career",
  "/achievements",
  "/bookmarks",
  "/streak",
  "/labs",
  "/editor",
  "/about",
  "/developer",
  "/contact",
  "/privacy",
  "/terms",
  "/pricing",
  "/onboarding",
  "/signin",
  "/signup",
  "/forgot-password",
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "daily" : "weekly",
    priority: path === "" ? 1 : 0.7,
  }))

  // Top-level language pages
  const languageEntries: MetadataRoute.Sitemap = LANGUAGES.map((lang) => ({
    url: `${SITE_URL}/learn/${lang.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  // Per-language topic pages — capped to a sensible subset to keep the sitemap quick
  // Search engines will discover deeper pages via internal links once they reach a topic page.
  const topicEntries: MetadataRoute.Sitemap = LANGUAGES.flatMap((lang) =>
    TOPICS.slice(0, 8).map((topic) => ({
      url: `${SITE_URL}/learn/${lang.slug}/${topic.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  )

  return [...staticEntries, ...languageEntries, ...topicEntries]
}
