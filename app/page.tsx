import Image from "next/image";

export default function Home() {
  const produtos = [
    {
      nome: "Contas Premium",
      descricao: "Contas fortes e raras prontas para jogar.",
    },
    {
      nome: "Robux",
      descricao: "Entrega rápida e segura.",
    },
    {
      nome: "Frutas Blox Fruits",
      descricao: "Frutas raras e lendárias.",
    },
    {
      nome: "Serviços",
      descricao: "Farm, level up e muito mais.",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white font-sans">
      {/* HEADER */}
      <header className="flex flex-col md:flex-row items-center justify-between px-8 py-6 border-b border-zinc-800 gap-6">
        <div className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt="Basta Store"
            width={120}
            height={120}
            className="rounded-full border-4 border-red-600 shadow-2xl"
          />

          <div>
            <h1 className="text-4xl font-extrabold text-red-500">
              BASTA STORE
            </h1>

            <p className="text-zinc-400 text-sm">
              Sua loja gamer completa
            </p>
          </div>
        </div>

        <nav className="flex gap-6 text-sm font-semibold">
          <a href="#inicio" className="hover:text-red-500 transition">
            Início
          </a>

          <a href="#produtos" className="hover:text-red-500 transition">
            Produtos
          </a>

          <a href="#sobre" className="hover:text-red-500 transition">
            Sobre
          </a>

          <a href="#contato" className="hover:text-red-500 transition">
            Contato
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        className="text-center py-28 px-6 bg-gradient-to-b from-red-950 via-black to-black"
      >
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          DOMINE O <span className="text-red-500">JOGO</span>
        </h2>

        <p className="text-zinc-300 text-lg max-w-3xl mx-auto leading-relaxed">
          Contas, robux, frutas, serviços e tudo que você precisar
          para evoluir nos jogos.
        </p>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <a
            href="https://discord.com"
            className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-2xl font-bold shadow-xl"
          >
            Entrar no Discord
          </a>

          <a
            href="https://instagram.com"
            className="border border-red-500 hover:bg-red-500/10 transition px-8 py-4 rounded-2xl font-bold"
          >
            Instagram
          </a>
        </div>
      </section>

      {/* PRODUTOS */}
      <section
        id="produtos"
        className="max-w-7xl mx-auto px-8 py-24"
      >
        <h3 className="text-5xl font-extrabold text-center mb-16">
          Produtos & Serviços
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {produtos.map((produto, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-red-500 transition shadow-2xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-600 mb-6"></div>

              <h4 className="text-2xl font-bold mb-4 text-red-500">
                {produto.nome}
              </h4>

              <p className="text-zinc-400 leading-relaxed">
                {produto.descricao}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SOBRE */}
      <section
        id="sobre"
        className="bg-zinc-950 py-24 px-8 text-center"
      >
        <h3 className="text-5xl font-extrabold mb-8">
          Sobre a Basta Store
        </h3>

        <p className="max-w-4xl mx-auto text-zinc-400 text-lg leading-relaxed">
          A Basta Store foi criada para oferecer produtos gamers com
          qualidade, rapidez e confiança. Trabalhamos com contas,
          robux, frutas, serviços e muito mais.
        </p>
      </section>

      {/* CONTATO */}
      <section
        id="contato"
        className="py-24 px-8 text-center"
      >
        <h3 className="text-5xl font-extrabold mb-8">
          Contato
        </h3>

        <p className="text-zinc-400 mb-10 text-lg">
          Entre em contato pelas redes abaixo.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="https://discord.com"
            className="bg-zinc-900 hover:bg-zinc-800 transition px-8 py-4 rounded-2xl border border-zinc-700 font-semibold"
          >
            Discord
          </a>

          <a
            href="https://instagram.com"
            className="bg-zinc-900 hover:bg-zinc-800 transition px-8 py-4 rounded-2xl border border-zinc-700 font-semibold"
          >
            Instagram
          </a>

          <a
            href="https://wa.me/5500000000000"
            className="bg-zinc-900 hover:bg-zinc-800 transition px-8 py-4 rounded-2xl border border-zinc-700 font-semibold"
          >
            WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500 text-sm">
        © 2026 Basta Store — Todos os direitos reservados.
      </footer>
    </main>
  );
}
