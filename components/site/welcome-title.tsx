"use client"

import { useEffect, useState } from "react"
import { useSupabaseUser } from "@/hooks/use-supabase-user"

function timeGreeting(d = new Date()) {
  const h = d.getHours()
  if (h < 5) return "Still up"
  if (h < 12) return "Good morning"
  if (h < 17) return "Good afternoon"
  if (h < 21) return "Good evening"
  return "Good night"
}

export function WelcomeTitle({ fallbackName = "there" }: { fallbackName?: string }) {
  const { user } = useSupabaseUser()
  const [greeting, setGreeting] = useState("Welcome back")

  useEffect(() => {
    setGreeting(timeGreeting())
  }, [])

  const fullName =
    (user?.user_metadata?.full_name as string | undefined) ?? user?.email?.split("@")[0] ?? fallbackName
  const first = fullName.split(" ")[0] || fallbackName

  return (
    <>
      {greeting}, {first}
    </>
  )
}
