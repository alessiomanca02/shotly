"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface WarningsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  footer?: string
}

export function WarningsDialog({ open, onOpenChange, title, description, footer }: WarningsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md bg-primary border-none rounded-3xl p-6">
        <DialogHeader className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute -left-2 -top-2 h-8 w-8 text-gray-800 hover:bg-primary/80"
            onClick={() => onOpenChange(false)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <DialogTitle className="text-2xl font-bold text-gray-800 text-center pt-6">{title}</DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <p className="text-gray-800 font-semibold whitespace-pre-line leading-relaxed">{description}</p>
          {footer && <p className="mt-6 text-gray-800 font-bold text-center">{footer}</p>}
        </div>
      </DialogContent>
    </Dialog>
  )
}
