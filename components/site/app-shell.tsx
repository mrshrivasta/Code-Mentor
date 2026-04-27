"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { Sidebar } from "./sidebar"
import { Topbar } from "./topbar"
import { Footer } from "./footer"
import { Chatbot } from "./chatbot"
import { SkipToContent } from "./skip-to-content"
import { BackToTop } from "./back-to-top"
import { cn } from "@/lib/utils"

const FULLSCREEN_ROUTES = ["/signin", "/signup", "/forgot-password", "/auth"]

const COLLAPSED_KEY = "codementor:sidebar-collapsed"

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()
  const isFullscreen = FULLSCREEN_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`))

  useEffect(() => {
    if (typeof window === "undefined") return
    const saved = localStorage.getItem(COLLAPSED_KEY)
    if (saved === "1") setCollapsed(true)
  }, [])

  function toggleCollapsed() {
    setCollapsed((c) => {
      const next = !c
      if (typeof window !== "undefined") {
        localStorage.setItem(COLLAPSED_KEY, next ? "1" : "0")
      }
      return next
    })
  }

  if (isFullscreen) {
    return (
      <>
        <SkipToContent />
        <div id="main-content" className="min-h-screen w-full">
          {children}
        </div>
      </>
    )
  }

  return (
    <div className="flex min-h-screen w-full">
      <SkipToContent />
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        collapsed={collapsed}
      />
      <div className={cn("flex min-h-screen flex-1 flex-col", collapsed ? "lg:pl-20" : "lg:pl-64")}>
        <Topbar
          onOpenMobileSidebar={() => setMobileOpen(true)}
          onToggleSidebar={toggleCollapsed}
          collapsed={collapsed}
        />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
      </div>
      <BackToTop />
      <Chatbot />
    </div>
  )
}
