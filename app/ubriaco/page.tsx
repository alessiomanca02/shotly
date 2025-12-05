"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Dice1, Target, Zap, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LevelInfoDialog } from "@/components/level-info-dialog"

const ubriacoGames = [
  {
    id: "dado-infernale",
    title: "Dado Infernale",
    icon: Dice1,
  },
  {
    id: "roulette-tonic",
    title: "Roulette Tonic",
    icon: Target,
  },
  {
    id: "reaction-royale",
    title: "Reaction Royale",
    icon: Zap,
  },
  {
    id: "colore-valore",
    title: "Colore o Valore",
    icon: "colore-valore",
  },
  {
    id: "soffia-bevi",
    title: "Soffia e Bevi",
    icon: "soffia-bevi",
  },
]

export default function UbriacoPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
      
      <div className="mx-auto max-w-md space-y-6 relative z-10">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <button 
            onClick={() => setIsDialogOpen(true)}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_3s_infinite]"></div>
            <span className="text-xl font-bold text-gray-800 relative z-10">Ubriaco</span>
          </button>
        </div>

        <div className="grid gap-4">
          {ubriacoGames.map((game) => (
            <Link key={game.id} href={`/ubriaco/${game.id}`}>
              <div className="flex items-center gap-4 rounded-3xl bg-primary hover:bg-primary/90 p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 border-2 border-primary/20">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent overflow-hidden">
                  {game.icon === "colore-valore" ? (
                    <Image src="/colore valore.png" alt={game.title} width={56} height={56} className="object-contain" />
                  ) : game.icon === "soffia-bevi" ? (
                    <Image src="/soffia e bevi.png" alt={game.title} width={56} height={56} className="object-contain" />
                  ) : (
                    <game.icon className="h-8 w-8 text-gray-800" strokeWidth={2} />
                  )}
                </div>
                <span className="text-xl font-bold text-gray-800">{game.title}</span>
              </div>
            </Link>
          ))}
        </div>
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
            
            <h2 className="mb-4 text-2xl font-bold text-gray-800">Livello Ubriaco</h2>
            
            <div className="text-gray-700 leading-relaxed space-y-3">
              <p className="font-bold text-red-600">+18 ATTENZIONE!!</p>
              
              <p>
                Per questo livello di gioco sono consigliati i seguenti alcolici:
              </p>
              
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>vodka</li>
                <li>gin</li>
                <li>amaro del capo</li>
                <li>jagermaister</li>
                <li>qualunque altro tipo di alcolico che non superi i 40 gradi</li>
              </ul>
              
              <p className="font-semibold">
                Ricordati di bere responsabilmente ricordandoti di fermarti se non sei più in grado di continuare.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
