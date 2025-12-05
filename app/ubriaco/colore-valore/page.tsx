"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ColoreValore() {
  return (
    <div className="min-h-screen bg-primary p-6">
      <div className="mx-auto max-w-md space-y-6">
        <Link href="/ubriaco">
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
            <p className="text-lg">mazzo di carte, drink pieno</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Difficoltà del gioco :</h2>
            <p className="text-lg">difficile</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Come funziona il gioco :</h2>
            <p className="text-lg leading-relaxed">
              {"Il giocatore pesca una carta coperta.\nPrima di girarla deve indovinare colore (rosso/nero) oppure valore (pari/dispari).\n\nSe sbaglia: uno shot.\nSe indovina: sceglie chi far bere.\n\n\nBONUS:\nSe decide di indovinare sia il valore, sia il colore. Se perde due shot, se vince 3 shot a due persone a scelta."}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
