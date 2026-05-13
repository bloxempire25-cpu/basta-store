"use client"

import { useEffect, useState } from "react"
import PixPayment from "../components/PixPayment"

export default function PaymentPage() {
  const [timeLeft, setTimeLeft] = useState(86400)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const hours = Math.floor(timeLeft / 3600)
  const minutes = Math.floor((timeLeft % 3600) / 60)
  const seconds = timeLeft % 60

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="border border-purple-500 rounded-3xl p-10 w-full max-w-4xl">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          <div>
            <p className="text-zinc-400 mb-2">Total:</p>

            <h1 className="text-6xl font-black text-green-400 mb-10">
              R$ 20,00
            </h1>

            <h2 className="text-4xl font-black mb-4">
              CONTA DE GAME
            </h2>

            <p className="text-yellow-400 text-2xl font-bold">
              Conta Premium Blox Fruits
            </p>
          </div>

          <div className="flex flex-col items-center">
            <p className="text-zinc-400 mb-2">
              Tempo restante
            </p>

            <h1 className="text-5xl font-black text-purple-400 mb-8">
              {String(hours).padStart(2, "0")}:
              {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </h1>

            <PixPayment />
          </div>

        </div>
      </div>
    </main>
  )
}