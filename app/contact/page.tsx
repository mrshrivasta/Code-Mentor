import type { Metadata } from "next"
import { Mail, MapPin, MessageSquare } from "lucide-react"
import { PageHeader } from "@/components/site/page-header"
import { ContactForm } from "@/components/site/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the CodeMentor AI team.",
}

export default function ContactPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 md:px-8 md:py-12">
      <PageHeader
        breadcrumbs={[{ label: "Contact" }]}
        eyebrow="Say hi"
        title="We'd love to hear from you"
        description="Questions, feedback, partnership ideas — drop us a message and we'll get back within a couple of working days."
      />

      <div className="grid gap-8 md:grid-cols-5">
        <aside className="md:col-span-2 flex flex-col gap-4">
          <ContactCard icon={Mail} title="Email">
            <a href="mailto:hello@codementor.ai" className="text-foreground hover:text-primary">
              hello@codementor.ai
            </a>
          </ContactCard>
          <ContactCard icon={MessageSquare} title="Live chat">
            Tap the AI assistant in the bottom-right corner — it&apos;s always on.
          </ContactCard>
          <ContactCard icon={MapPin} title="Studio">
            Hyderabad, India · Working remotely worldwide
          </ContactCard>
        </aside>

        <div className="md:col-span-3 gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8">
          <h2 className="text-lg font-semibold">Send a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Fill out the form and we&apos;ll reply as soon as we can.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}

function ContactCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  children: React.ReactNode
}) {
  return (
    <article className="flex items-start gap-3 rounded-2xl border border-border/60 bg-card/40 p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="mt-1 text-sm leading-relaxed text-muted-foreground">{children}</div>
      </div>
    </article>
  )
}
