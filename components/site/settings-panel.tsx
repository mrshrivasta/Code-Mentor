"use client"

import { useState } from "react"
import { Bell, Globe, Lock, Moon, Palette, Save, Sun, User, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

export function SettingsPanel() {
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark")
  const [accent, setAccent] = useState<"blue" | "purple" | "emerald">("blue")

  const accentOptions: { id: typeof accent; label: string; gradient: string }[] = [
    { id: "blue", label: "Cosmic Blue", gradient: "from-primary to-accent" },
    { id: "purple", label: "Aurora", gradient: "from-fuchsia-500 to-violet-500" },
    { id: "emerald", label: "Forest", gradient: "from-emerald-500 to-teal-500" },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      <nav aria-label="Settings sections" className="lg:sticky lg:top-20 lg:self-start">
        <ul className="flex flex-row flex-wrap gap-1 lg:flex-col">
          <SettingsNavItem icon={User} label="Profile" href="#profile" active />
          <SettingsNavItem icon={Palette} label="Appearance" href="#appearance" />
          <SettingsNavItem icon={Bell} label="Notifications" href="#notifications" />
          <SettingsNavItem icon={Lock} label="Privacy" href="#privacy" />
        </ul>
      </nav>

      <div className="flex flex-col gap-6">
        {/* Profile */}
        <section
          id="profile"
          aria-labelledby="profile-heading"
          className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 id="profile-heading" className="text-lg font-semibold">
              Profile
            </h2>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-base font-semibold text-primary-foreground">
                KS
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">Karanam Shrivasta</p>
              <p className="text-xs text-muted-foreground">karanam@codementor.ai</p>
              <Button variant="outline" size="sm" className="mt-2">
                Change avatar
              </Button>
            </div>
          </div>

          <FieldGroup className="mt-6">
            <Field>
              <FieldLabel htmlFor="name">Full name</FieldLabel>
              <Input id="name" defaultValue="Karanam Shrivasta" />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input id="email" type="email" defaultValue="karanam@codementor.ai" />
            </Field>
            <Field>
              <FieldLabel htmlFor="bio">Short bio</FieldLabel>
              <Input id="bio" placeholder="Tell us a bit about yourself" />
              <FieldDescription>Visible on your public learner profile.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="lang">Interface language</FieldLabel>
              <Select defaultValue="en">
                <SelectTrigger id="lang" className="w-full md:w-72">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">Hindi</SelectItem>
                  <SelectItem value="te">Telugu</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
        </section>

        {/* Appearance */}
        <section
          id="appearance"
          aria-labelledby="appearance-heading"
          className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8"
        >
          <h2 id="appearance-heading" className="text-lg font-semibold">
            Appearance
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Choose how CodeMentor AI looks on your devices.</p>

          <FieldSet className="mt-6">
            <FieldLegend className="text-sm font-medium">Theme</FieldLegend>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <ThemeCard
                active={theme === "light"}
                onSelect={() => setTheme("light")}
                title="Light"
                icon={Sun}
                preview="bg-zinc-100"
              />
              <ThemeCard
                active={theme === "dark"}
                onSelect={() => setTheme("dark")}
                title="Dark"
                icon={Moon}
                preview="bg-zinc-900"
              />
              <ThemeCard
                active={theme === "system"}
                onSelect={() => setTheme("system")}
                title="System"
                icon={Palette}
                preview="bg-gradient-to-br from-zinc-100 to-zinc-900"
              />
            </div>
          </FieldSet>

          <FieldSet className="mt-6">
            <FieldLegend className="text-sm font-medium">Accent color</FieldLegend>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {accentOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAccent(opt.id)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border bg-background/40 p-3 text-left transition-colors",
                    accent === opt.id ? "border-primary/60 bg-primary/10" : "border-border/60 hover:bg-card/60",
                  )}
                  aria-pressed={accent === opt.id}
                >
                  <span className={`h-8 w-8 rounded-lg bg-gradient-to-br ${opt.gradient}`} />
                  <span className="text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </FieldSet>

          <FieldGroup className="mt-6">
            <Field orientation="horizontal">
              <FieldLabel htmlFor="reduced-motion">Reduced motion</FieldLabel>
              <Switch id="reduced-motion" />
            </Field>
            <Field orientation="horizontal">
              <FieldLabel htmlFor="dense">Compact spacing</FieldLabel>
              <Switch id="dense" />
            </Field>
          </FieldGroup>
        </section>

        {/* Notifications */}
        <section
          id="notifications"
          aria-labelledby="notifications-heading"
          className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8"
        >
          <h2 id="notifications-heading" className="text-lg font-semibold">
            Notifications
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Decide what we ping you about.</p>

          <FieldGroup className="mt-6">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="daily-streak">Daily streak reminders</FieldLabel>
                <FieldDescription>One friendly reminder if you haven&apos;t studied yet.</FieldDescription>
              </FieldContent>
              <Switch id="daily-streak" defaultChecked />
            </Field>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="new-content">New lessons &amp; tracks</FieldLabel>
                <FieldDescription>Hear about new content, max once a week.</FieldDescription>
              </FieldContent>
              <Switch id="new-content" defaultChecked />
            </Field>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="sound">Sound effects</FieldLabel>
                <FieldDescription>Subtle sounds for completed lessons.</FieldDescription>
              </FieldContent>
              <div className="flex items-center gap-2">
                <Volume2 className="h-4 w-4 text-muted-foreground" />
                <Switch id="sound" />
              </div>
            </Field>
          </FieldGroup>
        </section>

        {/* Privacy */}
        <section
          id="privacy"
          aria-labelledby="privacy-heading"
          className="gradient-border rounded-2xl border border-border/60 bg-card/50 p-6 md:p-8"
        >
          <h2 id="privacy-heading" className="text-lg font-semibold">
            Privacy
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Control how your data is used and shared.</p>

          <FieldGroup className="mt-6">
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="public-profile">Public profile</FieldLabel>
                <FieldDescription>Let others see your learning streak and badges.</FieldDescription>
              </FieldContent>
              <Switch id="public-profile" defaultChecked />
            </Field>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="anon-analytics">Anonymous analytics</FieldLabel>
                <FieldDescription>Help us improve the platform without sharing personal data.</FieldDescription>
              </FieldContent>
              <Switch id="anon-analytics" defaultChecked />
            </Field>
          </FieldGroup>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button variant="outline">Export my data</Button>
            <Button variant="outline" className="text-destructive hover:text-destructive">
              Delete account
            </Button>
          </div>
        </section>

        <div className="flex justify-end gap-3 pb-6">
          <Button variant="outline">Cancel</Button>
          <Button className="gap-2 bg-gradient-to-br from-primary to-accent text-primary-foreground hover:opacity-95">
            <Save className="h-4 w-4" />
            Save changes
          </Button>
        </div>
      </div>
    </div>
  )
}

function SettingsNavItem({
  icon: Icon,
  label,
  href,
  active = false,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href: string
  active?: boolean
}) {
  return (
    <li>
      <a
        href={href}
        className={cn(
          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
          active ? "bg-card text-foreground" : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
        )}
      >
        <Icon className="h-4 w-4" />
        {label}
      </a>
    </li>
  )
}

function ThemeCard({
  active,
  onSelect,
  title,
  icon: Icon,
  preview,
}: {
  active: boolean
  onSelect: () => void
  title: string
  icon: React.ComponentType<{ className?: string }>
  preview: string
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex flex-col items-start gap-3 rounded-xl border p-3 text-left transition-colors",
        active ? "border-primary/60 bg-primary/10" : "border-border/60 hover:bg-card/60",
      )}
      aria-pressed={active}
    >
      <span className={cn("h-16 w-full rounded-lg border border-border/60", preview)} />
      <span className="flex items-center gap-2 text-sm font-medium">
        <Icon className="h-4 w-4" />
        {title}
      </span>
    </button>
  )
}
