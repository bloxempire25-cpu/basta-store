"use client"

import { useEffect, useState } from "react"

export default function PixPayment() {
  const [qrCode, setQrCode] = useState("")
  const [pixCode, setPixCode] = useState("")

  useEffect(() => {
    async function gerarPix() {
      const res = await fetch("/api/create-payment", {
        method: "POST",
      })

      const data = await res.json()

      console.log(data)

      if (data.qr_code_base64) {
        setQrCode(data.qr_code_base64)
      }

      if (data.qr_code) {
        setPixCode(data.qr_code)
      }
    }

    gerarPix()
  }, [])

  return (
    <div className="flex flex-col items-center gap-6">
      {qrCode ? (
        <img
          src={`data:image/png;base64,${qrCode}`}
          alt="PIX"
          className="w-72 rounded-2xl border-4 border-yellow-400"
        />
      ) : (
        <p className="text-white text-xl">
          Gerando QR Code...
        </p>
      )}

      <button
        onClick={() => navigator.clipboard.writeText(pixCode)}
        className="bg-green-500 hover:bg-green-400 text-black font-bold py-4 px-10 rounded-2xl text-2xl"
      >
        COPIAR PIX
      </button>
    </div>
  )
}