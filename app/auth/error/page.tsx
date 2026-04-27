import Link from "next/link"
import { AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AuthShell } from "@/components/auth/auth-shell"

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const params = await searchParams
  return (
    <AuthShell
      title="Something went wrong"
      subtitle="We couldn't complete that authentication step."
      footer={
        <Link href="/signin" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      }
    >
      <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-4 w-4 text-destructive" />
          <div>
            <p className="font-medium text-destructive">Authentication error</p>
            <p className="mt-1 text-muted-foreground">
              {params?.error ?? "An unexpected error occurred. Please try again."}
            </p>
          </div>
        </div>
      </div>
      <div className="mt-5 flex gap-2">
        <Button asChild className="flex-1">
          <Link href="/signin">Try signing in</Link>
        </Button>
        <Button asChild variant="outline" className="flex-1 bg-transparent">
          <Link href="/signup">Create account</Link>
        </Button>
      </div>
    </AuthShell>
  )
}
