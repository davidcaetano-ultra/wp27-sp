import { Reveal } from "../Reveal";
import { CtaButton } from "../CtaButton";
import { scrollToOffer } from "../../lib/scrollToOffer";

export function Method() {
  return (
    <section id="metodo" className="relative overflow-hidden bg-ink pb-10 pt-14 sm:pb-12 sm:pt-16">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[400px] w-[400px] rounded-full bg-purple-600/15 blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-purple-600/10" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-14 px-6 sm:px-12 lg:px-16 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <h2 className="text-balance font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]">
            O que é o Workshop Presencial <span className="text-purple-400">Agência Enxuta</span>
          </h2>

          <p className="mt-4 text-balance font-display text-xl font-bold leading-snug text-white sm:text-2xl">
            Mais faturamento não é mais estrutura. É menos.
          </p>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-white/60 sm:text-lg">
            <p>
              A maioria dos donos de agência de marketing acredita que para crescer precisa de
              mais: mais clientes, mais serviços, mais funcionários, mais horas de trabalho.
            </p>
            <p>
              O resultado você conhece: margem apertada, time difícil de gerenciar, cliente de
              ticket baixo reclamando todo dia e você preso no operacional.
            </p>
            <p>
              No Workshop Agência Enxuta, em 5 horas presenciais, você vai entender o caminho
              contrário: como agências chegam aos R$ 100 mil por mês enxugando a operação. Menos
              clientes pagando ticket médio mais alto, time menor com processos que rodam, e
              margem saudável no fim do mês.
            </p>
            <p>
              Não é palestra motivacional. É diagnóstico: você sai com o raio-x da sua agência
              preenchido e sabendo exatamente o que está travando seu crescimento.
            </p>
          </div>

          <div className="mt-9">
            <CtaButton onClick={scrollToOffer}>Quero garantir minha vaga</CtaButton>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-5">
          <div className="relative mx-auto h-full min-h-[360px] w-full max-w-md overflow-visible lg:mx-0 lg:w-[130%] lg:max-w-none">
            <img
              src="/assets/rodrigo-gui-duo.webp"
              alt="Rodrigo Bindes e Gui Cardoso"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
