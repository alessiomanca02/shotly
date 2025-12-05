"use client"

import Link from "next/link"
import Image from "next/image"
import { Wine, Info } from "lucide-react"
import { useState, useEffect } from "react"
import { InfoDialog } from "@/components/info-dialog"

const warningsContent = {
  sobrio: {
    title: "+18 ATTENZIONE!!",
    description: `Se hai molta voglia di bere alcol ma non hai i coponi degni dell'ubriaco, allora sei nel verso livello!! Una via di mezzo completo dove consigliare senza importare limiti importa delle categorie minori. In questo viaggio, tanti Limiti ti sono dati e questo grande ritila.

Buona fortuna a chi l'abbia ha sei non sei in questo grande ritila.`,
    footer: "Cornia ethica!",
  },
  ubriaco: {
    title: "+18 ATTENZIONE!!",
    description: `per questo livello di gioco sono consigliati i seguenti alcolici:
-vodka
-gin
-amaro del capo
-jägermeister
-qualunque altro tipo di alcolico che non superi i 40 gradi

ricordati di bere responsabilmente ricordandoti di fermarti se non sei più in grado di continuare`,
    footer: "Cornia ethica!",
  },
  drago: {
    title: "+18 ATTENZIONE!!",
    description: `Cosa è necessario :
mazzo di carte alcol a volontà
bicchierini grandi

A turno, ogni giocatore pesca una carta da 1 a 7 e 
solo lui esce beignuno
il bene 3 bicni di alcol
in caso di 5/6 di uno
della bottiglia
successivamente si impone
raggiunto una qualità`,
    footer: "Come ethica!",
  },
}

export default function HomePage() {
  const [showWarnings, setShowWarnings] = useState(false)
  const [isAdult, setIsAdult] = useState<boolean | null>(null)
  const [showAgeVerification, setShowAgeVerification] = useState(false)

  useEffect(() => {
    // Check if user has already verified age in this session
    const ageVerified = sessionStorage.getItem('ageVerified')
    if (!ageVerified) {
      setShowAgeVerification(true)
    } else {
      setIsAdult(true)
    }
  }, [])

  const handleAgeVerification = (isAdultUser: boolean) => {
    setIsAdult(isAdultUser)
    if (isAdultUser) {
      sessionStorage.setItem('ageVerified', 'true')
      setShowAgeVerification(false)
    }
  }

  if (showAgeVerification) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 p-6 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        
        <div className="w-full max-w-md relative z-10">
          <div className="rounded-3xl bg-primary p-8 shadow-2xl border-2 border-primary/20">
            <div className="text-center space-y-6">
              <h1 className="text-3xl font-bold text-gray-800">Verifica Età</h1>
              <div className="space-y-3">
                <p className="text-lg font-semibold text-red-600">+18 ATTENZIONE!!</p>
                <p className="text-gray-700 leading-relaxed">
                  Questo sito contiene contenuti relativi al consumo di bevande alcoliche.
                </p>
                <p className="text-gray-700 font-medium">
                  Hai almeno 18 anni?
                </p>
              </div>
              
              {isAdult === false && (
                <div className="bg-red-100 border-2 border-red-400 rounded-2xl p-4">
                  <p className="text-red-700 font-semibold">
                    Ci dispiace, devi avere almeno 18 anni per accedere a questo sito.
                  </p>
                </div>
              )}
              
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => handleAgeVerification(true)}
                  className="flex-1 rounded-full bg-green-500 hover:bg-green-600 px-8 py-4 text-xl font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Sì, ho 18+ anni
                </button>
                <button
                  onClick={() => handleAgeVerification(false)}
                  className="flex-1 rounded-full bg-red-500 hover:bg-red-600 px-8 py-4 text-xl font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (isAdult === false) {
    return null
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-cyan-50 via-blue-50 to-teal-50 p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center justify-center">
            <Image src="/home1.png" alt="Shotly Logo" width={200} height={80} className="object-contain drop-shadow-2xl" />
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8">
          <Link
            href="/sobrio"
            className="flex flex-row items-center gap-4 rounded-3xl bg-primary hover:bg-primary/90 p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 border-2 border-primary/20"
          >
            <div className="flex items-center w-full">
              <Wine className="h-8 w-8 text-gray-800 mr-4" strokeWidth={2.5} />
              <span className="text-2xl font-bold text-gray-800 text-left min-w-[120px]">Sobrio</span>
            </div>
          </Link>

          <Link
            href="/ubriaco"
            className="flex flex-row items-center gap-4 rounded-3xl bg-primary hover:bg-primary/90 p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 border-2 border-primary/20"
          >
            <div className="flex items-center w-full">
              <div className="flex items-center mr-4">
                <Wine className="h-8 w-8 text-gray-800" strokeWidth={2.5} />
                <Wine className="h-8 w-8 text-gray-800" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold text-gray-800 text-left min-w-[120px]">Ubriaco</span>
            </div>
          </Link>

          <Link
            href="/drago"
            className="flex flex-row items-center gap-4 rounded-3xl bg-primary hover:bg-primary/90 p-6 shadow-xl hover:shadow-2xl transition-all hover:scale-105 border-2 border-primary/20"
          >
            <div className="flex items-center w-full">
              <div className="flex items-center mr-4">
                <Wine className="h-8 w-8 text-gray-800" strokeWidth={2.5} />
                <Wine className="h-8 w-8 text-gray-800" strokeWidth={2.5} />
                <Wine className="h-8 w-8 text-gray-800" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold text-gray-800 text-left min-w-[120px]">Drago</span>
            </div>
          </Link>
        </div>
      </div>

      <InfoDialog
        open={showWarnings}
        onOpenChange={setShowWarnings}
        title={warningsContent.ubriaco.title}
        description={warningsContent.ubriaco.description}
        footer={warningsContent.ubriaco.footer}
      />
    </div>
  )
}
