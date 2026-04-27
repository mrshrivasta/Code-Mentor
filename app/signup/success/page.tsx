import Link from "next/link"
import { MailCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AuthShell } from "@/components/auth/auth-shell"

export const metadata = {
  title: "Check your email",
}

export default function SignUpSuccessPage() {
  return (
    <AuthShell
      title="Check your email"
      subtitle="We sent you a verification link to confirm your account."
      footer={
        <Link href="/signin" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      }
    >
      <div className="flex flex-col items-center gap-4 rounded-xl border border-border/60 bg-card/40 p-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
          <MailCheck className="h-6 w-6" />
        </span>
        <div className="space-y-1">
          <p className="text-sm font-medium">Almost there!</p>
          <p className="text-sm text-muted-foreground">
            Click the link we just sent to your inbox to activate your CodeMentor account. You can close this tab once
            you&apos;re verified.
          </p>
        </div>
        <Button asChild variant="outline" className="w-full bg-transparent">
          <Link href="/signin">Go to sign in</Link>
        </Button>
      </div>
    </AuthShell>
  )
}
