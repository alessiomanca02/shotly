"use client"

import { useState } from "react"
import { Info, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface InfoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  footer: string
}

export function InfoDialog({ open, onOpenChange, title, description, footer }: InfoDialogProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-6 bg-black/50">
      <div className="relative w-full max-w-md mt-20">
        <Button
          onClick={() => onOpenChange(false)}
          variant="ghost"
          size="icon"
          className="absolute -top-4 -right-4 rounded-full bg-gray-800 hover:bg-gray-700 text-white h-10 w-10"
        >
          <X className="h-5 w-5" />
        </Button>
        <div className="rounded-3xl bg-primary p-6 shadow-2xl">
          <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>
          <p className="text-gray-800 leading-relaxed whitespace-pre-line">{description}</p>
          <div className="mt-6 flex justify-center">
            <Button
              onClick={() => onOpenChange(false)}
              className="rounded-full bg-accent hover:bg-accent/90 text-gray-800 font-semibold px-8"
            >
              {footer}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
