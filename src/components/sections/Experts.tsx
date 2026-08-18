import { Reveal } from "../Reveal";
import { CtaButton } from "../CtaButton";
import { scrollToOffer } from "../../lib/scrollToOffer";
import { INSTAGRAM } from "../../data/content";

export function Experts() {

  return (
    <section id="especialistas" className="relative overflow-hidden bg-ink pb-24 pt-10 sm:pb-32 sm:pt-12">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[160px]" />

      <div className="mx-auto max-w-6xl px-6 sm:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            Você vai estar frente a frente com os dois <span className="text-gold-400">maiores</span>{" "}
            especialistas em <span className="text-gold-400">agências de marketing digital</span> do
            Brasil.
          </h2>
        </Reveal>

        {/* Rodrigo — both photo and text hug the right side */}
        <Reveal delay={0.1} className="mt-20">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-end lg:gap-10">
            <div className="order-2 max-w-sm text-center lg:order-1 lg:text-right">
              <p className="font-display text-2xl font-bold text-gold-400">Rodrigo Bindes</p>
              <a
                href={INSTAGRAM.rodrigo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs text-white/45 transition hover:text-gold-400"
              >
                @rodrigobindes
              </a>
              <p className="mt-3 text-base leading-relaxed text-white/60">
                Depois de construir uma agência do zero e, em apenas três anos, atingir múltiplos
                sete dígitos de faturamento com mais de 50% de lucratividade, Rodrigo Bindes vai
                compartilhar o caminho para escalar uma agência para R$ 100 mil por mês fechando
                clientes de R$ 3 mil ou mais.
              </p>
            </div>
            <img
              src="/assets/rodrigo-solo.webp"
              alt="Rodrigo Bindes"
              loading="lazy"
              width={900}
              height={1102}
              className="order-1 w-full max-w-[400px] rounded-2xl object-cover lg:order-2"
            />
          </div>
        </Reveal>

        {/* Gui — both photo and text hug the left side */}
        <Reveal delay={0.18} className="mt-16">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-start lg:gap-10">
            <img
              src="/assets/gui-solo.webp"
              alt="Gui Cardoso"
              loading="lazy"
              width={900}
              height={1102}
              className="w-full max-w-[400px] rounded-2xl object-cover"
            />
            <div className="max-w-sm text-center lg:text-left">
              <p className="font-display text-2xl font-bold text-gold-400">Gui Cardoso</p>
              <a
                href={INSTAGRAM.gui}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs text-white/45 transition hover:text-gold-400"
              >
                @guicardosogc
              </a>
              <p className="mt-3 text-base leading-relaxed text-white/60">
                Gui Cardoso tornou-se sócio da agência de marketing construída por Rodrigo Bindes.
                Juntos, iniciaram um negócio de educação para ajudar donos de agência de marketing
                a escalarem. Seu background inclui negócios de infoprodutos que faturam oito
                dígitos, além de sua passagem pelo time de Erico Rocha, ajudando na construção e
                entrega de programas de mentoria e mastermind.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.25} className="mt-16 text-center">
          <p className="mx-auto max-w-2xl text-balance font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
            Juntos, Rodrigo e Gui vão mostrar como construir uma agência{" "}
            <span className="text-gold-400">mais enxuta, lucrativa e previsível.</span>
          </p>
          <div className="mt-9 flex justify-center">
            <CtaButton onClick={scrollToOffer}>Garantir minha vaga agora</CtaButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
