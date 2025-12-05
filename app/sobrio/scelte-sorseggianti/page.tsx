"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ScelteSorseggianti() {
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
              {"Il giocatore sceglie un genere (per esempio, tipi di frutta, marche di bevande.....)\n e nomina un termine appartenente a quel genere (per esempio, mela). Gli altri giocatori a turno devono \nnominare altre cose a tema (per esempio, pera, pesca, banana, ecc.). Il primo giocatore a cui non viene in\n mente un termine adatto o che menziona un termine già menzionato deve bere."}
            </p>
          </div>
        </div>

        <div className="pt-8">
          <Link href="/sobrio/scelte-sorseggianti/gioca">
            
          </Link>
        </div>
      </div>
    </div>
  )
}
