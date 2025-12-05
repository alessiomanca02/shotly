"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SlotPage() {
  const [showGame, setShowGame] = useState(false)

  if (showGame) {
    return (
      <iframe
        src="/slot-machine.html"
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
        <Link href="/drago">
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
              {"A turno ogni giocatore gira la ruota , se non esce nessuna combinazione vincente allora bisogna bere uno \nshot/sorso drink . \nSe esce una combinazione vincente si hanno le diverse funzionalità:\n\n-Campana(🔔🔔🔔) : scegli un giocatore che dovrà fare 5 giri su se stesso e poi bere uno shot\n\n-Limone(🍋🍋🍋) : scegli un giocatore che dovrà leccare un oggetto (ho una persona se consenziente) , altrimenti dovrà berfe 1 shot\n\n-Ciliege(🍒🍒🍒) : scegli un argomento generale  , poi indica un giocatore a tua scelta che avrà 5 secondi per dire una parola inerente a quell’argomento , altrimenti dovrà bere uno shot\n\n-Bar(BARBARBAR) : tutti i giocatori preparano un drink da farti bere alla goccia\n\n-Triplo 7 (777) : entri in GOD MODE , da questo momento in poi , fino al tuo prossimo turno vieni esonerato dal bere e puoi:\n  -decidere di far bere uno shot a tutti\n  -decidere un giocatore che deve bere per tutti (shot pari al numero di giocatori)\n  -puoi scegliere di far bere a tutti una quantità di shot a tua scelta ma dovrai berla anche tu"}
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
