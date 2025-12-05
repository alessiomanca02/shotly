"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function RimeAlcoliche() {
  return (
    <div className="min-h-screen bg-primary p-6">
      <div className="mx-auto max-w-md space-y-6">
        <Link href="/sobrio">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-gray-800/20 hover:bg-gray-800/30 text-gray-800"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>

        <div className="space-y-6 text-gray-800">
          <div>
            <h2 className="text-xl font-bold mb-2">-Cosa è necessario :</h2>
            <p className="text-lg">alcol a volontà</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Difficoltà del gioco :</h2>
            <p className="text-lg">facile</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Come funziona il gioco :</h2>
            <p className="text-lg leading-relaxed">
              {"l giocatore sceglie una parola qualsiasi (per esempio, tavolo) e il giro inizia. Ogni giocatore deve nominare una parola che faccia rima con quella scelta (per esempio, paiolo). Il primo che non riesce a trovare una parola\nin rima beve."}
            </p>
          </div>
        </div>

        <div className="pt-8">
          <Link href="/sobrio/rime-alcoliche/gioca">
            
          </Link>
        </div>
      </div>
    </div>
  )
}
