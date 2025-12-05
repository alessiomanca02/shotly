"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SoffiaBevi() {
  const [showGame, setShowGame] = useState(false)

  if (showGame) {
    return (
      <div className="min-h-screen bg-primary p-6">
        <div className="mx-auto max-w-md space-y-8">
          <Link href="/ubriaco/soffia-bevi">
            <Button variant="ghost" size="icon" className="rounded-full bg-accent hover:bg-accent/90">
              <ArrowLeft className="h-6 w-6 text-gray-800" />
            </Button>
          </Link>

          <div className="text-center space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Soffia e Bevi</h1>

            <div className="bg-white/20 rounded-3xl p-8 space-y-4">
              <p className="text-lg text-gray-800">Soffia su un bicchiere con dentro una carta coperta.</p>
              <p className="text-lg text-gray-800">
                Se la carta scelta, a turno i giocatori soffiano sul bicchiere con dentro una carta scelta.
              </p>
              <p className="text-lg text-gray-800">Il giocatore che fa cadere la carta deve bere!</p>
            </div>

            <div className="text-6xl animate-pulse">🍺</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary p-6">
      <div className="mx-auto max-w-md space-y-8">
        <Link href="/ubriaco">
          <Button variant="ghost" size="icon" className="rounded-full bg-accent hover:bg-accent/90">
            <ArrowLeft className="h-6 w-6 text-gray-800" />
          </Button>
        </Link>

        <div className="space-y-8 text-gray-800">
          <div className="space-y-2">
            <h2 className="text-xl font-bold">-Numero di giocatori :</h2>
            <p className="text-lg">illimitato</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold">-Cosa è necessario :</h2>
            <p className="text-lg">mazzo di carte, drink pieno</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold">-Difficoltà del gioco :</h2>
            <p className="text-lg">difficile</p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold">-Come funziona il gioco :</h2>
            <p className="text-lg">
              Soffia su un bicchiere con dentro una carta coperta, a turno ogni giocatore soffia sul bicchiere. Il
              giocatore che fa cadere la carta deve bere tutto il bicchiere!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
