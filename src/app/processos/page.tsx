import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";

export default function Processos() {
  return (
    <>
      <Navbar />

      <main>

        <section className="bg-meta-light py-16">
          <div className="container mx-auto px-4">

            <h1 className="text-4xl font-bold mb-12">
              Otimização de Processos
            </h1>

            <p className="text-lg max-w-2xl mb-12">
              A otimização de processos busca melhorar a eficiência das
              operações empresariais, reduzindo desperdícios e aumentando
              a produtividade. Através de análise estratégica e
              reorganização de fluxos de trabalho, empresas conseguem
              utilizar melhor seus recursos e alcançar melhores resultados.
            </p>

          </div>
        </section>

        <section className="pt-16 pb-16">
          <div className="container mx-auto px-4 flex justify-center">

            <img
              src="/assets/processos.jpg"
              alt="Otimização de processos"
              className="rounded-lg shadow-lg w-32 mt-20"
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