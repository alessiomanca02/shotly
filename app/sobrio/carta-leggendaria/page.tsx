"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CartaLeggendaria() {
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
            <p className="text-lg">mazzo di carte, alcol a volontà</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Difficoltà del gioco :</h2>
            <p className="text-lg">facile</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Come funziona il gioco :</h2>
            <p className="text-lg leading-relaxed">
              {"A turno , ogni giocatore deve pescare una carta ,\nil giocatore che pescherà la carta con il valore più alto (dall’asso in su) sarà il giocatore che dovrà bere mentri tutti gli altri sono salvi.\nsono presenti 2 carte speciali che hanno una specifica funzione:\n-se un giocatore trova un asso può scegliere un giovatore che dovrà bere.\n-se un giocatore trova un jolly , pesca un altra carta . il jolly viene messo da parte e nel caso in cui il giocatore pesca la carta più alta può utilizzare il jolly per non bere , altrimenti può decidere di bere e tenersi il jolly per un altro turno."}
            </p>
          </div>
        </div>

        <div className="pt-8">
          <Link href="/sobrio/carta-leggendaria/gioca">
            
          </Link>
        </div>
      </div>
    </div>
  )
}
