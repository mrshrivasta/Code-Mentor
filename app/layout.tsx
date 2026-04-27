import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

import { AppShell } from "@/components/site/app-shell"
import { TopRouteProgress } from "@/components/site/top-route-progress"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
})
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

const SITE_URL = "https://v0-codementor.vercel.app"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CodeMentor AI — Master Programming with AI Guidance",
    template: "%s · CodeMentor AI",
  },
  description:
    "CodeMentor AI teaches 58+ programming languages with adaptive AI guidance, hands-on practice, and clear progress tracking — Python, JavaScript, TypeScript, React, SQL, and many more.",
  generator: "v0.app",
  applicationName: "CodeMentor AI",
  manifest: "/manifest.webmanifest",
  keywords: [
    "learn programming",
    "AI tutor",
    "coding practice",
    "Python tutorial",
    "JavaScript tutorial",
    "TypeScript",
    "React",
    "SQL",
    "interview prep",
    "developer roadmap",
    "CodeMentor AI",
  ],
  authors: [{ name: "Karanam Shrivasta" }],
  creator: "Karanam Shrivasta",
  publisher: "CodeMentor AI",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: "CodeMentor AI — Master Programming with AI Guidance",
    description:
      "Adaptive AI lessons, hands-on practice, and clear progress tracking across 58+ programming languages.",
    type: "website",
    url: SITE_URL,
    siteName: "CodeMentor AI",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CodeMentor AI — Master programming with AI guidance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CodeMentor AI — Master Programming with AI Guidance",
    description:
      "Adaptive AI lessons, hands-on practice, and clear progress tracking across 58+ programming languages.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a14" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased min-h-screen">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Suspense fallback={null}>
            <TopRouteProgress />
          </Suspense>
          <AppShell>{children}</AppShell>
          <Toaster />
          {process.env.NODE_ENV === "production" && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
