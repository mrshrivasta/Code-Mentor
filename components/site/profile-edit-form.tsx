"use client"

import { useRef, useState } from "react"
import { Camera, Check, Save, Trash2 } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { PasswordInput } from "@/components/auth/password-input"
import { PasswordStrength } from "@/components/auth/password-strength"
import { learner } from "@/lib/learner-data"

export function ProfileEditForm() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [avatar, setAvatar] = useState<string | undefined>(learner.avatar)
  const [savedProfile, setSavedProfile] = useState(false)
  const [savedPassword, setSavedPassword] = useState(false)

  const initials = learner.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  function handleAvatarPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setAvatar(url)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Personal info that appears across your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSavedProfile(true)
              setTimeout(() => setSavedProfile(false), 2000)
            }}
            className="space-y-6"
          >
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Avatar className="h-20 w-20 border border-border">
                {avatar ? <AvatarImage src={avatar} alt={learner.name} /> : null}
                <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-base font-semibold text-primary-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => inputRef.current?.click()}
                  className="gap-2 bg-transparent"
                >
                  <Camera className="h-4 w-4" />
                  Upload new
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setAvatar(undefined)}
                  className="gap-2 text-muted-foreground"
                >
                  <Trash2 className="h-4 w-4" />
                  Remove
                </Button>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarPick}
                />
                <p className="basis-full text-xs text-muted-foreground">PNG, JPG up to 2 MB. Square images look best.</p>
              </div>
            </div>

            <Separator />

            <FieldGroup className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="full-name">Full name</FieldLabel>
                <Input id="full-name" name="name" defaultValue={learner.name} required />
              </Field>
              <Field>
                <FieldLabel htmlFor="username">Username</FieldLabel>
                <Input id="username" name="username" defaultValue={learner.username} required />
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" name="email" type="email" defaultValue={`${learner.username}@codementor.ai`} required />
                <FieldDescription>You&apos;ll need to verify the address if you change it.</FieldDescription>
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="title">Title</FieldLabel>
                <Input id="title" name="title" defaultValue={learner.title} />
                <FieldDescription>Shown on your profile and leaderboard cards.</FieldDescription>
              </Field>
              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="bio">Bio</FieldLabel>
                <Textarea
                  id="bio"
                  name="bio"
                  rows={3}
                  defaultValue="Frontend dev learning Python on weekends. Big fan of small daily wins."
                />
              </Field>
            </FieldGroup>

            <div className="flex items-center justify-end gap-3">
              {savedProfile && (
                <span className="flex items-center gap-1.5 text-sm text-emerald-400">
                  <Check className="h-4 w-4" />
                  Saved
                </span>
              )}
              <Button type="submit" className="gap-2">
                <Save className="h-4 w-4" />
                Save changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
          <CardDescription>Use a strong, unique password.</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSavedPassword(true)
              setTimeout(() => setSavedPassword(false), 2000)
            }}
            className="space-y-5"
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="current-password">Current password</FieldLabel>
                <PasswordInput id="current-password" autoComplete="current-password" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="new-password">New password</FieldLabel>
                <PasswordInput id="new-password" autoComplete="new-password" required />
                <PasswordStrength fieldId="new-password" />
              </Field>
              <Field>
                <FieldLabel htmlFor="confirm-password">Confirm new password</FieldLabel>
                <PasswordInput id="confirm-password" autoComplete="new-password" required />
              </Field>
            </FieldGroup>

            <div className="flex items-center justify-end gap-3">
              {savedPassword && (
                <span className="flex items-center gap-1.5 text-sm text-emerald-400">
                  <Check className="h-4 w-4" />
                  Updated
                </span>
              )}
              <Button type="submit" className="gap-2">
                <Save className="h-4 w-4" />
                Update password
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
