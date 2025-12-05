"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LevelInfoDialog } from "@/components/level-info-dialog"

const dragoGames = [
  {
    id: "follofolia",
    title: "Follofolia",
    icon: "image",
  },
  {
    id: "7inferni",
    title: "7inferni",
    icon: "7inferni",
  },
  {
    id: "slot-della-morte",
    title: "Slot della morte",
    icon: "slot",
  },
]

export default function DragoPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="mx-auto max-w-md space-y-6 relative z-10">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <button 
            onClick={() => setIsDialogOpen(true)}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_3s_infinite]"></div>
            <span className="text-xl font-bold text-gray-800 relative z-10">Drago</span>
          </button>
        </div>

        <div className="grid gap-4">
          {dragoGames.map((game) => (
            <Link key={game.id} href={`/drago/${game.id}`}>
              <div className="flex items-center gap-4 rounded-3xl bg-primary hover:bg-primary/90 p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 border-2 border-primary/20">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent overflow-hidden">
                  {game.icon === "image" ? (
                    <Image src="/follo.png" alt={game.title} width={56} height={56} className="object-contain" />
                  ) : game.icon === "7inferni" ? (
                    <Image src="/7 inferni.png" alt={game.title} width={56} height={56} className="object-contain" />
                  ) : game.icon === "slot" ? (
                    <Image src="/slot.png" alt={game.title} width={56} height={56} className="object-contain" />
                  ) : (
                    <game.icon className="h-8 w-8 text-gray-800" strokeWidth={2} />
                  )}
                </div>
                <span className="text-xl font-bold text-gray-800">{game.title}</span>
              </div>
            </Link>
          ))}
        </div>

        <Link href="/drago/coma-etilico">
          <div className="flex items-center justify-center rounded-3xl bg-primary hover:bg-primary/90 p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 border-2 border-primary/20">
            <span className="text-xl font-bold text-gray-800">Coma etilico!</span>
          </div>
        </Link>
      </div>

      {/* Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setIsDialogOpen(false)}>
          <div className="relative mx-4 max-w-md rounded-3xl bg-primary p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setIsDialogOpen(false)}
              className="absolute right-4 top-4 rounded-full p-2 hover:bg-black/10 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            
            <h2 className="mb-4 text-2xl font-bold text-gray-800">Livello Drago</h2>
            
            <div className="text-gray-700 leading-relaxed space-y-3">
              <p className="font-bold text-red-600">+18 ATTENZIONE!!</p>
              
              <p>
                Se hai avuto le p4lle di entrare in questa livello del gioco, allora sei un vero GOAT dell'alcol. In questo livello è consigliato avere coraggio per superare i proprio limiti, o meglio, superare i limiti imposti dalla scienza. Non c'è alcol che vi consigliamo, solo prendete cose con almeno 40 gradi in su. Buona fortuna e che l'alcol sia con voi, in questa grande sfida.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
