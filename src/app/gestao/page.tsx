import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";

export default function Gestao() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-meta-light py-16">
          <div className="container mx-auto px-4">

            <h1 className="text-4xl font-bold mb-12">
              Gestão de Negócios
            </h1>

            <p className="text-lg max-w-2xl mb-12">
              A gestão de negócios envolve planejamento estratégico,
              organização de processos e tomada de decisões baseadas
              em dados para impulsionar o crescimento das empresas.
            </p>

          </div>
        </section>

        <section className="pt-16 pb-16">
          <div className="container mx-auto px-4 flex justify-center">

            <img
              src="/assets/gestao.jpg"
              alt="Gestão de negócios"
              className="rounded-lg shadow-lg w-48"
            />

          </div>
        </section>

// Desisto, n consigo alterar a distancia do botao entre a img e o footer

        <div className="container mx-auto px-4 text-center mt-16 pb-24">
          <a
            href="/#servicos"
            className="inline-block border border-primary text-primary px-6 py-2 rounded-md hover:bg-primary hover:text-white transition"
          >
            ← Voltar para serviços
         </a>
        </div>

      </main>

      <Footer />
    </>
  );
}