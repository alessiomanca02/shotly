"use client"

import { useState, useRef, useEffect } from "react"

export default function DadoInfernaleGame() {
  const defaultActions = [
    "Bevi uno shot",
    "Sasso carte forbice con qualcuno , chi perde beve",
    "Scegli un giocatore che beve",
    "Racconta una barzelletta: se nessuno ride bevi , chi ride beve",
    "Salta il prossimo turno",
    "tutti bevono",
  ]

  const fun = [
    "Bevi uno shot",
    "Fai 3 ginocchia sul pavimento",
    "Scegli un giocatore che racconta un segreto",
    "Ballare per 10 secondi",
    "Fai una dichiarazione a cuore aperto",
    "Scegli due persone che brindano insieme",
  ]

  const [actions, setActions] = useState([...defaultActions])
  const [editing, setEditing] = useState(false)
  const [result, setResult] = useState("Pronto per lanciare...")
  const [isRolling, setIsRolling] = useState(false)
  const [formValues, setFormValues] = useState([...defaultActions])
  
  const pipsGroupRef = useRef<SVGGElement | null>(null)
  const dieSvgRef = useRef<SVGSVGElement | null>(null)
  const rollBtnRef = useRef<HTMLButtonElement | null>(null)

  const positions: Record<string, [number, number]> = {
    TL: [25, 25], TC: [50, 25], TR: [75, 25],
    ML: [25, 50], MC: [50, 50], MR: [75, 50],
    BL: [25, 75], BC: [50, 75], BR: [75, 75],
  }

  const faces: Record<number, string[]> = {
    1: ["MC"],
    2: ["TL", "BR"],
    3: ["TL", "MC", "BR"],
    4: ["TL", "TR", "BL", "BR"],
    5: ["TL", "TR", "MC", "BL", "BR"],
    6: ["TL", "ML", "BL", "TR", "MR", "BR"],
  }

  const drawFace = (n: number) => {
    const g = pipsGroupRef.current
    if (!g) return

    g.innerHTML = ""
    faces[n].forEach((key) => {
      const [cx, cy] = positions[key]
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle")
      circle.setAttribute("cx", String(cx))
      circle.setAttribute("cy", String(cy))
      circle.setAttribute("r", "6.5")
      g.appendChild(circle)
    })
  }

  const rollDice = () => {
    if (isRolling || !rollBtnRef.current || !dieSvgRef.current) return

    setIsRolling(true)
    rollBtnRef.current.disabled = true
    dieSvgRef.current.classList.add("rolling")
    setResult("Lancio...")

    setTimeout(() => {
      const value = Math.floor(Math.random() * 6) + 1
      drawFace(value)
      setResult(`${value} — ${actions[value - 1]}`)
      
      if (dieSvgRef.current) {
        dieSvgRef.current.classList.remove("rolling")
      }
      if (rollBtnRef.current) {
        rollBtnRef.current.disabled = false
      }
      setIsRolling(false)
    }, 900)
  }

  const saveActions = () => {
    const newActions = formValues.map((v, i) => (v.trim().length ? v : defaultActions[i]))
    setActions(newActions)
    setEditing(false)
    setResult("Azioni aggiornate — pronto per lanciare!")
  }

  const randomize = () => {
    setActions([...fun])
    setResult("Azioni casuali impostate.")
  }

  const toggleEdit = () => {
    setFormValues([...actions])
    setEditing(!editing)
  }

  useEffect(() => {
    drawFace(1)
  }, [])

  return (
    <>
      <style jsx global>{`
        :root {
          --bg: #0f1724;
          --card: #0b1220;
          --accent: #7dd3fc;
          --muted: #94a3b8;
        }
        * {
          box-sizing: border-box;
          font-family: Inter, ui-sans-serif, system-ui, Arial;
        }
        body {
          margin: 0;
          min-height: 100vh;
          background: linear-gradient(180deg, #051124 0%, #081226 60%);
          color: #e6eef8;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }
        .app {
          width: 100%;
          max-width: 760px;
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.01));
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 8px 30px rgba(2, 6, 23, 0.7);
        }
        header {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        h1 {
          margin: 0;
          font-size: 1.3rem;
        }
        p.lead {
          margin: 6px 0 18px;
          color: var(--muted);
        }
        .board {
          display: flex;
          gap: 24px;
          align-items: center;
          flex-wrap: wrap;
        }
        .die-wrap {
          width: 220px;
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 900px;
        }
        svg.die {
          width: 160px;
          height: 160px;
          border-radius: 12px;
          filter: drop-shadow(0 8px 18px rgba(2, 6, 23, 0.6));
          background: linear-gradient(180deg, #fff 0%, #f3f7fb 100%);
        }
        .rolling {
          animation: shake 900ms cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        @keyframes shake {
          0% {
            transform: rotate(0deg) scale(1);
          }
          20% {
            transform: rotate(60deg) scale(1.05);
          }
          40% {
            transform: rotate(-30deg) scale(0.98);
          }
          60% {
            transform: rotate(20deg) scale(1.02);
          }
          80% {
            transform: rotate(-10deg) scale(0.99);
          }
          100% {
            transform: rotate(0deg) scale(1);
          }
        }
        .controls {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .actions {
          background: rgba(255, 255, 255, 0.02);
          padding: 14px;
          border-radius: 8px;
          min-width: 320px;
        }
        .result {
          font-weight: 700;
          font-size: 1.2rem;
          margin: 6px 0;
        }
        button {
          background: var(--accent);
          border: none;
          padding: 10px 14px;
          border-radius: 8px;
          font-weight: 600;
          color: #022633;
          cursor: pointer;
        }
        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        button.secondary {
          background: transparent;
          color: var(--accent);
          border: 1px solid rgba(125, 211, 252, 0.15);
        }
        .small {
          padding: 6px 10px;
          font-size: 0.9rem;
        }
        .edit-form {
          display: none;
          flex-direction: column;
          gap: 8px;
          margin-top: 10px;
        }
        .edit-form.show {
          display: flex;
        }
        .edit-form input {
          width: 100%;
          padding: 8px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          background: transparent;
          color: inherit;
        }
        .note {
          font-size: 0.85rem;
          color: var(--muted);
        }
        footer {
          margin-top: 16px;
          color: var(--muted);
          font-size: 0.85rem;
        }
        @media (max-width: 640px) {
          .board {
            flex-direction: column;
            align-items: center;
          }
          .actions {
            min-width: unset;
            width: 100%;
          }
        }
      `}</style>

      <main className="app">
        <header>
          <div>
            <h1>Gioco del Dado — 6 facce</h1>
            <p className="lead">
              Clicca <strong>Lancia dado</strong> per tirare. Ogni faccia mostra un&apos;azione (personalizzabile).
            </p>
          </div>
        </header>

        <section className="board">
          <div className="die-wrap">
            <svg className="die" viewBox="0 0 100 100" ref={dieSvgRef} role="img" aria-labelledby="dieLabel">
              <title id="dieLabel">Dado a 6 facce</title>
              <rect x="5" y="5" width="90" height="90" rx="8" ry="8" fill="white" stroke="#e6eef8" strokeOpacity="0.06" />
              <g id="pips" ref={pipsGroupRef} fill="#022633"></g>
            </svg>
          </div>

          <div className="controls">
            <div className="actions">
              <div className="result">{result}</div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button ref={rollBtnRef} onClick={rollDice}>
                  Lancia dado
                </button>
                <button className="secondary small" onClick={toggleEdit}>
                  Personalizza azioni
                </button>
                <button className="secondary small" onClick={randomize}>
                  Azioni casuali
                </button>
              </div>

              <form className={`edit-form ${editing ? "show" : ""}`}>
                <div className="note">Inserisci le azioni per ciascuna faccia (1...6). Lascia vuoto per usare il valore predefinito.</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px", marginTop: "8px" }}>
                  {formValues.map((value, i) => (
                    <input
                      key={i}
                      placeholder={`${i + 1} → ${defaultActions[i]}`}
                      value={value}
                      onChange={(e) => {
                        const updated = [...formValues]
                        updated[i] = e.target.value
                        setFormValues(updated)
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
                  <button type="button" onClick={saveActions}>
                    Salva
                  </button>
                  <button type="button" className="secondary" onClick={() => setEditing(false)}>
                    Annulla
                  </button>
                </div>
              </form>
            </div>

            <div className="note">Consiglio: giocate responsabilmente. Non suggeriremo azioni illegali o pericolose.</div>
          </div>
        </section>

        <footer>Vuoi modifiche (colore, suono, animazione)? Dimmi cosa preferisci.</footer>
      </main>
    </>
  )
}
