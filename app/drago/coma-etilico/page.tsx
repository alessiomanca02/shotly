"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ComaEtilicoPage() {
  return (
    <div className="min-h-screen bg-primary p-6">
      <div className="mx-auto max-w-md space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/drago">
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-200 hover:bg-gray-300 text-gray-800">
              <ArrowLeft className="h-6 w-6" />
            </Button>
          </Link>
          <Image src="/Drago.gif" alt="Drago" width={350} height={80} className="object-contain" />
        </div>

        <div className="bg-primary rounded-3xl p-6 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">Cosa è necessario:</h2>
          <p className="text-gray-800 leading-relaxed">
            mazzo di carte, alcol a volontà, bicchiere grande
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-6">Come funziona il gioco:</h2>
          <p className="text-gray-800 leading-relaxed">
            A turno, ogni giocatore pesca una carta dal mazzo e in base a ciò che esce bisogna:
          </p>
          <ul className="list-disc list-inside text-gray-800 space-y-2">
            <li>1 : bere 3 sorsi di alcol dalla bottiglia , successivamente aggiungere una quantità di alcol a piacere all’interno del bicchiere grande</li>
            <li>2 : bere 5 sorsi di alcol dalla bottiglia , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>3 : fare tutti una catena di gemiti , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>4 : fare un obbligo o verità a qualcuno a tua scelta , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>5 : fare un hai mai , a qualcuno a tua scelta , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>6 : inventa una nuova regola che tutti dovranno rispettare fino alla fine del gioco , successivamente riempire il bicchere grande con una quantità di alcol a scelta</li>
            <li>7 : fai 4 sorsi di alcol dalla bottiglia , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>8 : scegliere un giocatore a cui far fare 3 shot , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>9 : tutti bevono uno shot , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>10 : puoi distribuire 10 shot a chi vuoi , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>j : sei salvo , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>q : scegli una persona da salvare per un turno , successivamente riempire il bicchiere grande con una quantità di alcol a scelta</li>
            <li>k : i primi 3 k che escono non ti fanno bere , ma dovrai riempire il bicchiere grande con una grossa quantità di alcol. Chi pesca l’ultimo k deve bere tutto il bicchiere grande</li>
            <li>La persona SFORTUNATA che si dovra bere il bicchierono , puoi scegliere un tipo di analcolico da mettere all’interno del bicchierono per diluire un po’ , se sei un vero uomo , non utilizzerai nessun analcolico. 
                Buon Divertimento!</li>
          </ul>

          <div className="mt-6 flex justify-center">
            <Image src="/Vomit.png" alt="Vomit" width={150} height={150} className="object-contain" />
          </div>
        </div>
      </div>
    </div>
  )
}
