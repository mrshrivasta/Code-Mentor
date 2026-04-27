import type { Metadata } from "next"
import Link from "next/link"
import { AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/signup-form"

export const metadata: Metadata = {
  title: "Create account",
  description: "Create your CodeMentor AI account and start learning today.",
}

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Start your learning journey in under a minute. No credit card required."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/signin" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm />
    </AuthShell>
  )
}
