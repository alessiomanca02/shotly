import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function CoppiaFortunataPage() {
  return (
    <div className="min-h-screen bg-primary p-6">
      <div className="mx-auto max-w-md">
        {/* Back button */}
        <Link href="/sobrio">
          <Button variant="ghost" size="icon" className="mb-6 rounded-full bg-gray-800/20 hover:bg-gray-800/30">
            <ArrowLeft className="h-6 w-6 text-gray-800" />
          </Button>
        </Link>

        {/* Game details in cyan background */}
        <div className="space-y-6 text-gray-900">
          <div>
            <h3 className="text-xl font-bold mb-2">-Cosa è necessario :</h3>
            <p className="text-lg">mazzo di carte, alcol a volontà</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">-Difficoltà del gioco :</h3>
            <p className="text-lg">facile</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-2">-Come funziona il gioco :</h3>
            <p className="text-lg leading-relaxed">
              {"ogni round i giocatori pescano due carte, se le carte pescate formano \nuna coppia , quindi due valori uguali , allora il giocatore può decidere chi far bere.\nSe non si pesca una coppia non succede nulla e il gioco continua.\nAlla coppia di figure (J, Q, K): chi pesca può dare 2 sorsi totali.\n"}
            </p>
          </div>

          {/* Gioca button */}
          
        </div>
      </div>
    </div>
  )
}
