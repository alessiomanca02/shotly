"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Inferni() {
  return (
    <div className="min-h-screen bg-primary p-6">
      <div className="mx-auto max-w-md space-y-6">
        <Link href="/drago">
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
            <h2 className="text-xl font-bold mb-2">-Numero di giocatori :</h2>
            <p className="text-lg">illimitato</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Cosa è necessario :</h2>
            <p className="text-lg">mazzo di carte, alcol a volontà, bicchierini grandi</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Difficoltà del gioco :</h2>
            <p className="text-lg">difficile</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Come funziona il gioco :</h2>
            <p className="text-lg leading-relaxed">
              {"A turno, un giocatore pesca una carta da 1 a 7.  Il numero della carta = numero di sorsi/shot di una bevanda alcolica.\n\nCarte dispari vs pari\n-Dispari (1,3,5,7) → devi bere tu.\n-Pari (2,4,6) → puoi distribuire i drink ad altri 2 giocatori, MA:\n  -Non puoi dare più di 2 drink allo stesso giocatore.\n  -Devi fare e assegnare tutti i drink entro 10 secondi o li devi fare tu.\n\nNumeri speciali:\n\n3 : “TRIS MALANDRINO”\nIl giocatore deve inventare una regola valida fino alla fine del gioco. Se qualcuno la infrange  beve 1 sorso/shot.\n\n6 : “ESAGONALE”\nLancia un dado:\n-1-2 → bevi 2 shot\n-3-4 → distribuisci 3 shot (non a un singolo giocatore)\n-5-6 → tutti tranne te bevono 1 shot\n\n7 : “SETTE INFERNALE”\nParte la “catena del 7”: ogni giocatore deve dire un numero crescente evitando multipli di 7 e numeri che contengono 7. Chi sbaglia → beve 2 shot + ripesca immediatamente.\n\n-Totem della Sfiga\nMetti un oggetto al centro del tavolo. Chiunque dica la parola “bere” o “shot” deve immediatamente afferrare il Totem: l’ultimo beve 1 shot.\n\nIl gioco finisce quando:\n-Viene pescato un 7 per la quinta volta, oppure\n-Tutti i giocatori hanno infranto almeno una regola personale.\n\n-Boss Finale:\nAlla fine del gioco , ognuno pesca una carta:\n1-3 → bevi 1\n4-6 → dai 2 shot a un altro\n7 → scegli un altro giocatore: lui pesca di nuovo e subisce la carta"}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
