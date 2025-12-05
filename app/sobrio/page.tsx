"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Globe, Calculator, BookOpen, Crown, Spade, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LevelInfoDialog } from "@/components/level-info-dialog"

const sobrioGames = [
  {
    id: "scelte-sorseggianti",
    title: "Scelte Sorseggianti",
    icon: Globe,
    description:
      "Il giocatore sceglie una parola qualsiasi (per esempio, tipi di frutta, marche di banane, o nomina un termine appartenente ad un tema). I giocatori cantano. Ogni volta che il numero si ottiene (o un suo multiplo o un numero che lo contiene), devono dire quella parola e nominare una delle cose a tema.",
  },
  {
    id: "sostituzione-sorsicca",
    title: "Sostituzione Sorsicca",
    icon: Calculator,
    description:
      "Il giocatore sceglie un numero tra 2 e 9 e in base a ciò si nomina una parola. A turno, i giocatori cantano i numeri in ordine crescente (1,2,3...). Ogni volta che il numero prescelto si presenta, o un suo multiplo, il giocatore deve pronunciare la parola scelta al posto del numero.",
  },
  {
    id: "rime-alcoliche",
    title: "Rime Alcoliche",
    icon: BookOpen,
    description:
      "Il giocatore sceglie una parola qualsiasi (per esempio, tipoi di frutta, bevande). Ogni giocatore deve nominare una cosa che faccia rima con quella parola (per esempio, uva potrebbe rimessere con una, buna, duna, ecc.). Il giocatore che non riesce a trovare una parola rimane a bocca asciutta e ha un turno.",
  },
  {
    id: "carta-leggendaria",
    title: "Carta Leggendaria",
    icon: Crown,
    description:
      "A turno, ogni giocatore deve pescare una carta. Il giocatore che pesca la carta leggendaria (dall'asso in su) sarà il giocatore che dovrà bere. Infatti tutti gli altri sono salvi!",
  },
  {
    id: "coppia-fortunata",
    title: "Coppia Fortunata",
    icon: Spade,
    description:
      "Ogni round i giocatori pescano due carte; le carte pescate formano una coppia. Se non si pesca una coppia: fare bere.",
  },
]

export default function SobrioPage() {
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
            <span className="text-xl font-bold text-gray-800 relative z-10">Sobrio</span>
          </button>
        </div>

        <div className="grid gap-4">
          {sobrioGames.map((game) => (
            <Link key={game.id} href={`/sobrio/${game.id}`}>
              <div className="flex items-center gap-4 rounded-3xl bg-primary hover:bg-primary/90 p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 border-2 border-primary/20">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
                  <game.icon className="h-8 w-8 text-gray-800" strokeWidth={2} />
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
            
            <h2 className="mb-4 text-2xl font-bold text-gray-800">Livello Sobrio</h2>
            
            <div className="text-gray-700 leading-relaxed space-y-3">
              <p className="font-bold text-red-600">+18 ATTENZIONE!!</p>
              
              <p>
                Questo livello è stato creato come riscaldamento del nostro fegato, sono consigliati i seguenti alcolici:
              </p>
              
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>vodka/gin</li>
                <li>amaro del capo</li>
                <li>jager</li>
                <li>mirto</li>
                <li>vodka con gusto</li>
                <li>alcol di gradazione bassa</li>
              </ul>
              
              <p className="font-semibold">
                Ricordati di bere responsabilmente.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
