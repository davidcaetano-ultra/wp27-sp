import { Reveal } from "../Reveal";
import { CtaButton } from "../CtaButton";
import { scrollToOffer } from "../../lib/scrollToOffer";

export function Truth() {
  return (
    <section className="relative overflow-hidden bg-ink pb-10 pt-6 sm:pb-12 sm:pt-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(130,29,180,0.12)_0%,_transparent_65%)]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-12 lg:px-16">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-[6px] text-gold-400">
            A verdade é que:…
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-6">
          <h2 className="whitespace-normal font-display text-2xl font-extrabold leading-[1.15] text-white sm:text-3xl lg:text-4xl">
            <span className="block">Você não precisa de uma agência maior.</span>
            <span className="block">Você precisa de uma agência mais enxuta.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2} className="mt-9 flex justify-center">
          <CtaButton onClick={scrollToOffer}>Quero mudar o jogo</CtaButton>
        </Reveal>
      </div>
    </section>
  );
}
