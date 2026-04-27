import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import { QuickQuiz } from "@/components/practice/quick-quiz"
import { quizQuestions } from "@/lib/practice-data"

export const metadata: Metadata = {
  title: "Quick quiz",
  description: "Five mixed questions in three minutes. Great for a daily warm-up.",
}

export default function QuizPage() {
  return (
    <div className="container max-w-3xl py-8">
      <PageHeader
        eyebrow="Practice / Quick quiz"
        title="Quick quiz"
        description="Five mixed questions across the languages you're learning. Aim for accuracy first, speed second."
        breadcrumbs={[{ href: "/practice", label: "Practice" }, { label: "Quick quiz" }]}
      />
      <div className="pt-8">
        <QuickQuiz allQuestions={quizQuestions} count={5} />
      </div>
    </div>
  )
}
