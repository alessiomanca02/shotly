"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Follofolia() {
  const [showGame, setShowGame] = useState(false)

  if (showGame) {
    return (
      <iframe
        src="/follofolia.html"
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
            <p className="text-lg">alcol a volontà</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Difficoltà del gioco :</h2>
            <p className="text-lg">Drago</p>
          </div>

          <div>
            <h2 className="text-xl font-bold mb-2">-Come funziona il gioco :</h2>
            <p className="text-lg leading-relaxed">
              {"ogni giocatore sceglie un numero (il numero si sceglie da 1 fino al numero di giocatori presenti) , successivamente si clicca su gioca e si imposta il range di numeri (da 1 a n.giocatori). \n\nOgni volta che si genera un numero , in base al numero che esce il giocatore che ha scelto quel numero deve fare uno shot , il numero di shot aumenta in base alle volte che esce il numero da te scelto , ad esempio:\nil gioco inizia , scelgo il numero 1 , il gioco genera il numero ed esce l’1 così io devo fare uno shot . \n\nAl turno successivo , se riesce il numero 1 dovrò fare 2 shot , e così via fino alla quinta volte che esce il mio numero\n(totale 15 shot). \n\nIl gioco può terminare se e solo se il giocatore che arriva al 5 round termina di bere tutti gli shot , se il giocatore si rifiuta di finire gli ultimi shot allora deve obbligatoriamente scegliere tra : \n-un drink alla goccia fatto da uno dei giocatori \n-penitenza scelta dai giocatori (fuori tema alcol)\nGli shot si fanno lisci fino al raggiungimento del 3 round, da lì in poi si possono leggermente diluire."}
            </p>
          </div>
        </div>

        <div className="pt-8">
          <Button 
            onClick={() => setShowGame(true)}
            className="w-full rounded-full bg-accent hover:bg-accent/90 text-gray-800 font-bold py-8 text-2xl shadow-lg"
          >
            Gioca
          </Button>
        </div>
      </div>
    </div>
  )
}
