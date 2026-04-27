import type { Metadata } from "next"
import { PageHeader } from "@/components/site/page-header"
import { ProfileEditForm } from "@/components/site/profile-edit-form"

export const metadata: Metadata = {
  title: "Edit profile",
  description: "Update your profile, avatar, and password.",
}

export default function ProfileEditPage() {
  return (
    <div className="container max-w-4xl py-8">
      <PageHeader
        eyebrow="Account"
        title="Edit profile"
        description="Update your name, avatar, contact info, and password."
      />
      <div className="pt-8">
        <ProfileEditForm />
      </div>
    </div>
  )
}
