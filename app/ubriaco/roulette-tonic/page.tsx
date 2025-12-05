"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RoulettePage() {
  const [showGame, setShowGame] = useState(false)

  if (showGame) {
    return (
      <iframe
        src="/roulette-tonic.html"
        style={{
          width: '100%',
          height: '100vh',
          border: 'none',
          borderRadius: '10px'
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-primary p-6">
      <div className="mx-auto max-w-md">
        <Link href="/ubriaco">
          <Button variant="ghost" size="icon" className="mb-6 rounded-full bg-gray-800/20 hover:bg-gray-800/30">
            <ArrowLeft className="h-6 w-6 text-gray-800" />
          </Button>
        </Link>

        <div className="space-y-6 text-gray-900">
          <div>
            <h3 className="text-xl font-bold mb-2">-Cosa è necessario :</h3>
            <p className="text-lg">alcol a volontà</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">-Difficoltà del gioco :</h3>
            <p className="text-lg">facile</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">-Come funziona il gioco :</h3>
            <p className="text-lg leading-relaxed">
              In questo gioco , a turno , ogni giocatore deve scegliere un colore tra rosso , verde , nero oppure scegliere tra numeri pari o dispari e infine scegliere un numero specifico.
-Se indovini il colore non bevi , se sbagli bevi.
-Se indovini il colore verde non bevi e scegli a chi far bere un drink alla goccia.
-Se indovini il pari o il dispari non bevi , se sbagli bevi. 
-Se indovini un numero specifico (Sei il GOAT) se tutti bevono 2 shot tranne te oppure una sola persona deve bere una quantità di alcol a tua scelta.
            </p>
          </div>

          <Button
            onClick={() => setShowGame(true)}
            className="w-full bg-accent/80 hover:bg-accent text-gray-900 font-bold text-2xl py-8 rounded-3xl mt-12"
          >
            Gioca
          </Button>
        </div>
      </div>
    </div>
  )
}
