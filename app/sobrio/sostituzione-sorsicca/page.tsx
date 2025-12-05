"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SostituzioneSorsicca() {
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
              {"Il giocatore sceglie un numero tra 2 e 9 e lo comunica agli altri giocatori. Ora inizia il giro e \ni giocatori contano. Ogni volta che il numero scelto (o un suo multiplo o un numero di cui fa parte) \ndeve essere pronunciato, al posto del numero bisogna dire una parola scelta in precedenza (per esempio, ca**o). \nQuindi, nel caso in cui il giocatore scelga il numero 3, la sequenza sarà così: 1, 2, ca**o, 4, 5, ca**o, 7, 8, ca**o, 10, 11, ca**o, ca**o, 14… ecc. \nChi sbaglia, in qualunque modo, deve bere."}
            </p>
          </div>
        </div>

        <div className="pt-8">
          <Link href="/sobrio/sostituzione-sorsicca/gioca">
            
          </Link>
        </div>
      </div>
    </div>
  )
}
