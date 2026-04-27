import { notFound } from "next/navigation"
import type { Metadata } from "next"
import {
  LANGUAGES,
  TOPICS,
  TOPIC_BY_SLUG,
  getLanguage,
  getNextTopic,
  getPrevTopic,
  getTopicContent,
} from "@/lib/learn"
import { LearnShell } from "@/components/learn/learn-shell"
import { TopicView } from "@/components/learn/topic-view"
import { PageBreadcrumb } from "@/components/site/page-breadcrumb"

type Params = { lang: string; topic: string }

export async function generateStaticParams() {
  return LANGUAGES.flatMap((l) => TOPICS.map((t) => ({ lang: l.slug, topic: t.slug })))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lang, topic } = await params
  const l = getLanguage(lang)
  const t = TOPIC_BY_SLUG[topic]
  if (!l || !t) return { title: "Lesson · CodeMentor AI" }
  const title = `${l.name} ${t.title} · CodeMentor AI`
  return {
    title,
    description: `Learn ${l.name} ${t.title.toLowerCase()} with hands-on examples and a friendly AI mentor. ${t.short}.`,
  }
}

export default async function TopicPage({ params }: { params: Promise<Params> }) {
  const { lang, topic } = await params
  const language = getLanguage(lang)
  const t = TOPIC_BY_SLUG[topic]
  if (!language || !t) notFound()

  const content = getTopicContent(lang, topic)
  if (!content) notFound()

  const prev = getPrevTopic(topic)
  const next = getNextTopic(topic)
  const topicIndex = TOPICS.findIndex((x) => x.slug === topic)

  return (
    <LearnShell language={language} activeTopic={topic}>
      <div className="px-4 pt-6 md:px-8">
        <PageBreadcrumb
          items={[
            { label: "Learn", href: "/dashboard" },
            { label: language.name, href: `/learn/${language.slug}` },
            { label: t.title },
          ]}
        />
      </div>
      <TopicView
        language={language}
        topic={t}
        content={content}
        prev={prev}
        next={next}
        topicIndex={topicIndex}
        totalTopics={TOPICS.length}
      />
    </LearnShell>
  )
}
