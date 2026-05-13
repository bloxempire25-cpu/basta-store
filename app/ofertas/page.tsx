import PixPayment from "../components/PixPayment"
import Image from "next/image";


export default function Ofertas() {
  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-5xl font-bold text-center mb-10">
        CONTAS DISPONÍVEIS
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="bg-zinc-900 border border-yellow-500 rounded-3xl p-5">

          <Image
            src="/games/conta1.png"
            alt="Conta Blox Fruits"
            width={800}
            height={500}
            className="rounded-2xl mb-4"
          />

          <h2 className="text-3xl font-bold mb-4 text-yellow-400">
            CONTA BLOX FRUITS MAX
          </h2>

          <div className="space-y-2 text-zinc-300 text-lg">
            <p>✅ Level 2800 MAX</p>
            <p>✅ Hallow Scythe</p>
            <p>✅ Yama</p>
            <p>✅ Saber</p>
            <p>✅ Dragon Trident</p>
            <p>✅ Acidum Rifle</p>
            <p>✅ Frutas: Creation, Dark e Ice</p>
            <p>✅ Muitos acessórios raros</p>
            <p>✅ 18 Milhões de Money</p>
          </div>

          <div className="mt-6">
            <p className="text-4xl font-bold text-green-400 mb-4">
              R$ 20,00
            </p>
<p className="text-red-500 font-bold text-lg animate-pulse">
  ⚠ Restam apenas 2 contas disponíveis
</p>
<div className="flex gap-4 mt-6">

  <button
    className="bg-zinc-800 border border-yellow-400 text-yellow-400 font-bold px-6 py-3 rounded-xl hover:scale-105 transition-all"
  >
    🛒 Adicionar ao Carrinho
  </button>

  <a
    href="/payment"
    target="_blank"
    className="bg-yellow-400 text-black font-bold px-6 py-3 rounded-xl hover:scale-105 transition-all"
  >
    COMPRAR AGORA
  </a>

</div>
          </div>
        </div>

      </div>{/* TERMOS */}
<div className="max-w-5xl mx-auto px-6 py-20">

  <h2 className="text-4xl font-black text-yellow-400 mb-8 text-center">
    🔒 Termos e Garantia
  </h2>

  <div className="bg-zinc-900 border border-yellow-500 rounded-3xl p-8 space-y-4 text-zinc-300">

    <p>
      ✅ Entrega rápida após confirmação do pagamento.
    </p>

    <p>
      ✅ Todas as contas são verificadas antes da venda.
    </p>

    <p>
      ✅ Garantia contra recuperação por 7 dias.
    </p>

    <p>
      ✅ Suporte disponível pelo WhatsApp.
    </p>

    <p>
      ⚠ Após alterar email e senha, a responsabilidade da conta passa para o comprador.
    </p>

    <p>
      ✅ Garantimos suporte total após a entrega da conta.
    </p>

  </div>

</div>
    <section className="py-10 flex justify-center">
  <PixPayment />
</section>

    </main>
  );
}