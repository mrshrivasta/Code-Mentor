import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import { SettingsPanel } from "@/components/site/settings-panel"

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your CodeMentor AI account, theme, and learning preferences.",
}

export default function SettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-8 md:px-8 md:py-12">
      <PageHeader
        breadcrumbs={[{ label: "Settings" }]}
        eyebrow="Account"
        title="Settings"
        description="Tune the platform to fit your style. Your preferences sync across devices."
      />
      <SettingsPanel />
    </div>
  )
}
