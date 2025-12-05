"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ArrowLeft, Wine } from "lucide-react"

interface LevelInfoDialogProps {
  levelName: string
  alcohols: string[]
  description?: string
}

export function LevelInfoDialog({ levelName, alcohols, description }: LevelInfoDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-3 rounded-full bg-primary px-6 py-2 shadow-md hover:bg-primary/90 transition-colors"
      >
        <Wine className="h-5 w-5 text-gray-800" />
        <div className="text-gray-800 font-bold text-lg">{levelName}</div>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-primary border-none max-w-sm mx-4">
          <DialogHeader className="space-y-4">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                className="rounded-full hover:bg-accent"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <DialogTitle className="text-2xl font-bold text-gray-900">+18 ATTENZIONE!!</DialogTitle>
            </div>
          </DialogHeader>

          <div className="space-y-4 text-gray-900">
            {description && <p className="font-medium leading-relaxed">{description}</p>}

            <div className="space-y-2">
              <p className="font-semibold">Per questo livello di gioco sono consigliati i seguenti alcolici:</p>
              <ul className="space-y-1">
                {alcohols.map((alcohol, index) => (
                  <li key={index} className="ml-4">
                    - {alcohol}
                  </li>
                ))}
              </ul>
            </div>

            <p className="font-semibold pt-2">Ricordati di bere responsabilmente.</p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
