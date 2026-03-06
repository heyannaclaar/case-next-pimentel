import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";

export default function Planejamento() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-meta-light py-16">
          <div className="container mx-auto px-4">

            <h1 className="text-4xl font-bold mb-12">
              Planejamento Financeiro
            </h1>

            <p className="text-lg max-w-2xl mb-12">
              O planejamento financeiro é essencial para garantir decisões
              estratégicas seguras. Ele permite analisar investimentos,
              prever cenários e estruturar o crescimento sustentável de
              uma empresa, reduzindo riscos e aumentando o retorno
              financeiro ao longo do tempo.
            </p>

          </div>
        </section>

        <section className="pt-16 pb-16">
          <div className="container mx-auto px-4 flex justify-center">

            <img
              src="/assets/planejamento.jpg"
              alt="Planejamento financeiro"
              className="rounded-lg shadow-lg w-48"
            />

          </div>
        </section>

        <div className="container mx-auto px-4 text-center mt-16 pb-24">
          <a
            href="/#servicos"
            className="text-primary hover:underline text-lg"
          >
            ← Voltar para serviços
          </a>
        </div>

      </main>

      <Footer />
    </>
  );
}