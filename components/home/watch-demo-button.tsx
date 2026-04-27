"use client"

import { useState } from "react"
import { PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

// A widely-known coding tutorial used as a placeholder preview video.
const VIDEO_ID = "rfscVS0vtbw"
const VIDEO_TITLE = "A 60-second tour of CodeMentor AI"

export function WatchDemoButton() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="gap-2">
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
          Watch Demo
        </Button>
      </DialogTrigger>
      <DialogContent className="overflow-hidden p-0 sm:max-w-3xl">
        <DialogHeader className="p-5 pb-3">
          <DialogTitle>See how it works</DialogTitle>
          <DialogDescription>
            A short walkthrough of the dashboard, AI tutor, and how a typical lesson feels.
          </DialogDescription>
        </DialogHeader>
        <div className="relative aspect-video w-full bg-black">
          {/* Only mount the iframe while the dialog is open so we never autoplay in the background. */}
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
              title={VIDEO_TITLE}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
              className="absolute inset-0 h-full w-full"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
