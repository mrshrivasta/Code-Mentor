import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import { RevisionDeck } from "@/components/practice/revision-deck"
import { flashcards } from "@/lib/practice-data"

export const metadata: Metadata = {
  title: "Revision",
  description: "No-pressure flashcards to refresh recently learned concepts.",
}

export default function RevisionPage() {
  return (
    <div className="container max-w-3xl py-8">
      <PageHeader
        eyebrow="Practice / Revision"
        title="Revision mode"
        description="No timer, no scoring — just calm, spaced flashcards. Tap the card to reveal the answer."
        breadcrumbs={[{ href: "/practice", label: "Practice" }, { label: "Revision" }]}
      />
      <div className="pt-8">
        <RevisionDeck cards={flashcards} />
      </div>
    </div>
  )
}
