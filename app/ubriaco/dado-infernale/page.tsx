"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DadoInfernalePage() {
  const [showGame, setShowGame] = useState(false)

  if (showGame) {
    return (
      <iframe
        src="/dado-infernale.html"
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
            <p className="text-lg">difficile</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">-Come funziona il gioco :</h3>
            <p className="text-lg leading-relaxed">
              {"In questo gioco è presente un dado , a turno ogni giocatore tira il dado e in base al numero che esce bisognerà fare la determinata azione. E’\npossibile inoltre cambiare le azioni da fare in base ai numeri che escono oppure usare delle azioni che vengono generate in modo casuale."}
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
