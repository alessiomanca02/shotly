"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ReactionRoyalePage() {
  const [showGame, setShowGame] = useState(false)
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [isStarted, setIsStarted] = useState(false)
  const [savedTimes, setSavedTimes] = useState<string[]>([])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 10)
      }, 10)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  const handleStart = () => {
    setTime(0)
    setIsRunning(true)
    setIsStarted(true)
  }

  const handleStop = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setTime(0)
    setIsRunning(false)
    setIsStarted(false)
  }

  const handleSaveTime = () => {
    const formattedTime = formatTime(time)
    setSavedTimes([...savedTimes, formattedTime])
  }

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    const milliseconds = Math.floor((ms % 1000) / 10)

    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${milliseconds.toString().padStart(2, "0")}`
  }

  if (showGame) {
    return (
      <div className="min-h-screen bg-primary p-6">
        <div className="flex gap-6">
          {/* Storico tempi a sinistra */}
          <div className="w-48 bg-gray-800/30 rounded-lg p-4 text-gray-900">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Storico Tempi</h2>
              {savedTimes.length > 0 && (
                <Button
                  onClick={() => setSavedTimes([])}
                  className="rounded-full bg-red-500 hover:bg-red-600 px-3 py-1 text-xs font-bold text-white"
                >
                  Reset
                </Button>
              )}
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {savedTimes.length === 0 ? (
                <p className="text-gray-600 text-sm">Nessun tempo salvato</p>
              ) : (
                savedTimes.map((t, index) => (
                  <div key={index} className="bg-white/20 p-2 rounded text-center font-mono font-bold">
                    {index + 1}. {t}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Cronometro al centro */}
          <div className="mx-auto flex-1 space-y-6">
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setShowGame(false)}
                variant="ghost"
                size="icon"
                className="rounded-full bg-gray-800/20 hover:bg-gray-800/30"
              >
                <ArrowLeft className="h-6 w-6 text-gray-800" />
              </Button>
              <h1 className="text-2xl font-bold text-gray-800">Reaction Royale</h1>
            </div>

            <div className="flex flex-col items-center justify-center space-y-12 py-12">
              <div className="text-7xl font-mono font-bold text-gray-800 tracking-wider">{formatTime(time)}</div>

              <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                  {!isStarted ? (
                    <Button
                      onClick={handleStart}
                      className="rounded-full bg-green-500 hover:bg-green-600 px-12 py-6 text-xl font-bold text-white"
                    >
                      Start
                    </Button>
                  ) : (
                    <>
                      {isRunning ? (
                        <Button
                          onClick={handleStop}
                          className="rounded-full bg-red-500 hover:bg-red-600 px-12 py-6 text-xl font-bold text-white"
                        >
                          Stop
                        </Button>
                      ) : (
                        <Button
                          onClick={handleStart}
                          className="rounded-full bg-green-500 hover:bg-green-600 px-12 py-6 text-xl font-bold text-white"
                        >
                          Riprendi
                        </Button>
                      )}
                      <Button
                        onClick={handleReset}
                        className="rounded-full bg-gray-600 hover:bg-gray-700 px-12 py-6 text-xl font-bold text-white"
                      >
                        Reset
                      </Button>
                    </>
                  )}
                </div>
                
                {!isRunning && isStarted && (
                  <Button
                    onClick={handleSaveTime}
                    className="rounded-full bg-blue-500 hover:bg-blue-600 px-12 py-6 text-xl font-bold text-white"
                  >
                    Salva Tempo
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-primary p-6">
      <div className="mx-auto max-w-md">
        <Link href="/ubriaco">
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
              Un giocatore sceglie un tempo ,es 5 secondi,e attiva il cronometro(in fondo alla pagina), gli altri giocatori a turno devono dire “STOP”, quindi uno alla volta viene registrato il tempo di ogni singolo giocatore. Infine chi ha tenuto il tempo di tutti i giocatori rivela chi c’è andato più vicino vince, tutti gli altri bevono.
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
