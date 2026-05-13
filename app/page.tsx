"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const clientes = [
  "Pedro",
  "Lucas",
  "João",
  "Mateus",
  "Gabriel",
  "Felipe",
  "Rafael",
  "Vinicius",
]

const games = [
  {
    title: "BLOX FRUITS",
    image: "/games/bloxfruits.jpg",
    link: "/ofertas",
  },
  {
    title: "SAILOR PIECE",
    image: "/games/sailorpiece.jpg",
    link: "/ofertas",
  },
  {
    title: "ROUBE UM BRAINROT",
    image: "/games/brainrot.jpg",
    link: "/ofertas",
  },
  {
    title: "ADOPT ME",
    image: "/games/adoptme.jpg",
    link: "/ofertas",
  },
  {
    title: "ESCAPE TSUNAMI",
    image: "/games/tsunami.jpg",
    link: "/ofertas",
  },
  {
    title: "99 NOITES NA FLORESTA",
    image: "/games/floresta.jpg",
    link: "/ofertas",
  },
  {
    title: "THE FORGE",
    image: "/games/forge.jpg",
    link: "/ofertas",
  },
]

export default function Home() {
  const [clienteAtual, setClienteAtual] = useState("")
  const [mostrar, setMostrar] = useState(false)

  useEffect(() => {
    const intervalo = setInterval(() => {
      const random =
        clientes[Math.floor(Math.random() * clientes.length)]

      setClienteAtual(random)
      setMostrar(true)

      setTimeout(() => {
        setMostrar(false)
      }, 4000)
    }, 12000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <main className="min-h-screen bg-black text-white">

      {/* NOTIFICAÇÃO */}
      {mostrar && (
        <div className="fixed bottom-5 left-5 bg-zinc-900 border border-green-500 px-5 py-4 rounded-2xl shadow-2xl z-50">

          <p className="text-green-400 font-bold">
            ✅ Compra realizada
          </p>

          <p className="text-zinc-300 text-sm">
            {clienteAtual} acabou de comprar uma conta Blox Fruits
          </p>

        </div>
      )}

      {/* BANNER */}
      <div className="bg-yellow-400 text-black py-2 overflow-hidden whitespace-nowrap text-sm md:text-xl font-black">

        <div className="animate-[marquee_35s_linear_infinite] inline-block">
          🔥 PROMOÇÃO • CONTAS RARAS • ENTREGA RÁPIDA • PAGAMENTO VIA PIX • SUPORTE 24H • BLOX EMPIRE 🔥
        </div>

      </div>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        <div>

          <span className="border border-purple-500 text-purple-300 px-4 py-2 rounded-full text-sm">
            Entrega automática • segura • rápida
          </span>

          <h1 className="text-4xl md:text-7xl font-black leading-none mt-6">
            AS MELHORES
            <br />
            CONTAS DE
            <br />
            <span className="text-yellow-400">
              BLOX FRUITS
            </span>
          </h1>

          <p className="text-zinc-400 text-base md:text-lg mt-6">
            Contas raras, frutas permanentes,
            gamepasses e kits completos.
          </p>

          {/* CONTADORES */}
          <div className="flex gap-6 mt-8 flex-wrap">

            <div className="bg-zinc-900 border border-yellow-500 px-6 py-4 rounded-2xl">
              <p className="text-4xl font-black text-yellow-400">
                127+
              </p>

              <p className="text-zinc-400">
                Contas Vendidas
              </p>
            </div>

            <div className="bg-zinc-900 border border-green-500 px-6 py-4 rounded-2xl">
              <p className="text-4xl font-black text-green-400">
                100%
              </p>

              <p className="text-zinc-400">
                Clientes Satisfeitos
              </p>
            </div>

          </div>

          {/* BOTÕES */}
          <div className="flex gap-4 mt-8 flex-wrap">

            <a
              href="/ofertas"
              className="bg-yellow-400 text-black font-bold px-5 py-3 md:px-8 md:py-4 rounded-2xl hover:scale-105 transition"
            >
              COMPRAR AGORA
            </a>

            <a
              href="#catalogo"
              className="border border-purple-500 px-5 py-3 md:px-8 md:py-4 rounded-2xl hover:bg-purple-500/20 transition"
            >
              VER CATÁLOGO
            </a>

          </div>

        </div>

        {/* HERO IMAGE */}
        <div className="relative h-[350px] md:h-[450px] rounded-3xl overflow-hidden border border-yellow-500">

          <Image
            src="/hero.jpg"
            alt="Hero"
            fill
            className="object-cover"
          />

        </div>

      </section>

      {/* AVALIAÇÕES */}
      <section className="max-w-7xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-black text-yellow-400 mb-10 text-center">
          ⭐ Avaliações dos Clientes
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-zinc-900 border border-yellow-500 p-6 rounded-3xl">
            <p className="text-yellow-400 text-2xl">
              ⭐⭐⭐⭐⭐
            </p>

            <p className="text-zinc-300 mt-4">
              “Entrega muito rápida, conta veio certinha!”
            </p>

            <p className="text-zinc-500 mt-4">
              — Pedro
            </p>
          </div>

          <div className="bg-zinc-900 border border-green-500 p-6 rounded-3xl">
            <p className="text-green-400 text-2xl">
              ⭐⭐⭐⭐⭐
            </p>

            <p className="text-zinc-300 mt-4">
              “Peguei kit completo e chegou em minutos.”
            </p>

            <p className="text-zinc-500 mt-4">
              — Rafael
            </p>
          </div>

          <div className="bg-zinc-900 border border-purple-500 p-6 rounded-3xl">
            <p className="text-purple-400 text-2xl">
              ⭐⭐⭐⭐⭐
            </p>

            <p className="text-zinc-300 mt-4">
              “Melhor loja de contas que já comprei.”
            </p>

            <p className="text-zinc-500 mt-4">
              — Lucas
            </p>
          </div>

        </div>

      </section>

      {/* CATÁLOGO */}
      <section
        id="catalogo"
        className="max-w-7xl mx-auto px-6 pb-20"
      >

        <h2 className="text-4xl md:text-5xl font-black mb-10">
          ESCOLHA SEU JOGO
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {games.map((game, index) => (

            <div
              key={index}
              className="relative h-[260px] rounded-3xl overflow-hidden group border border-zinc-800"
            >

              <Image
                src={game.image}
                alt={game.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6">

                <h3 className="text-3xl font-black">
                  {game.title}
                </h3>

                

                <a
                  href={game.link}
                  className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-2xl mt-4 text-center hover:scale-105 transition"
                >
                  COMPRAR AGORA
                </a>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* TERMOS */}
      <section className="max-w-5xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-black text-yellow-400 mb-8 text-center">
          🔒 Termos e Garantia
        </h2>

        <div className="bg-zinc-900 border border-yellow-500 rounded-3xl p-8 space-y-4">

          <p>
            ✅ Entrega rápida após confirmação do pagamento.
          </p>

          <p>
            ✅ Suporte disponível via WhatsApp.
          </p>

          <p>
            ✅ Contas verificadas antes da entrega.
          </p>

          <p>
            ✅ Garantia contra dados incorretos.
          </p>

        </div>

      </section>
{/* REDES SOCIAIS */}
<div className="fixed right-6 bottom-6 flex flex-col gap-4 z-50">

  <a
    href="https://discord.gg/bwqSUp6qx"
    target="_blank"
    className="bg-indigo-500 px-5 py-3 rounded-2xl font-bold hover:scale-110 transition"
  >
    Discord
  </a>

  <a
    href="https://instagram.com/bloxempire25"
    target="_blank"
    className="bg-gradient-to-r from-pink-500 to-orange-500 px-5 py-3 rounded-2xl font-bold hover:scale-110 transition"
  >
    Instagram
  </a>

</div>


    </main>
  )
}