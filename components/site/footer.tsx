import Link from "next/link"
import { Github, Heart, Linkedin, Twitter } from "lucide-react"
import { LANGUAGES } from "@/lib/learn"
import { ReportBugButton } from "@/components/site/report-bug-button"

export function Footer() {
  // Show 6 most representative languages in the footer to keep it tidy
  const footerLanguages = LANGUAGES.filter((l) =>
    ["html", "python", "javascript", "typescript", "react", "sql"].includes(l.slug),
  )

  return (
    <footer className="mt-16 border-t border-border/60 bg-card/30">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 md:px-8">
        <div className="grid gap-8 md:grid-cols-5">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded-lg bg-gradient-to-br from-primary to-accent" />
              <span className="text-base font-semibold">CodeMentor AI</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              An AI-powered learning platform that takes you from beginner to job-ready across 58+ programming
              languages — with real practice, projects, and progress you can see.
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              Made with <Heart className="h-3 w-3 text-rose-400" aria-hidden="true" /> by
              <span className="font-medium text-foreground">Karanam Shrivasta</span>
            </p>
          </div>

          <FooterColumn title="Learn">
            {footerLanguages.map((l) => (
              <FooterLink key={l.slug} href={`/learn/${l.slug}`}>
                {l.name}
              </FooterLink>
            ))}
            <FooterLink href="/dashboard">All tracks</FooterLink>
          </FooterColumn>

          <FooterColumn title="Grow">
            <FooterLink href="/career">Career insights</FooterLink>
            <FooterLink href="/achievements">Achievements</FooterLink>
            <FooterLink href="/leaderboard">Leaderboard</FooterLink>
            <FooterLink href="/challenges">Daily challenges</FooterLink>
            <FooterLink href="/calendar">Learning calendar</FooterLink>
          </FooterColumn>

          <FooterColumn title="Company">
            <FooterLink href="/about">About</FooterLink>
            <FooterLink href="/pricing">Pricing</FooterLink>
            <FooterLink href="/developer">Developers</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/privacy">Privacy</FooterLink>
            <FooterLink href="/terms">Terms</FooterLink>
            <li>
              <ReportBugButton variant="footer-link" />
            </li>
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-4 border-t border-border/60 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CodeMentor AI. Developed by{" "}
            <span className="font-medium text-foreground">Karanam Shrivasta</span>.
          </p>
          <div className="flex items-center gap-3">
            <SocialIcon href="#" label="GitHub">
              <Github className="h-4 w-4" />
            </SocialIcon>
            <SocialIcon href="#" label="Twitter">
              <Twitter className="h-4 w-4" />
            </SocialIcon>
            <SocialIcon href="#" label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">{children}</ul>
    </div>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex items-center gap-1 text-muted-foreground transition-colors duration-150 hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:text-foreground"
      >
        {children}
      </Link>
    </li>
  )
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-all duration-150 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10 hover:text-foreground"
    >
      {children}
    </a>
  )
}
