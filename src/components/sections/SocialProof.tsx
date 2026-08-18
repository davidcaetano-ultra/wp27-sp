import { useState } from "react";
import { Play } from "lucide-react";
import { Reveal } from "../Reveal";
import { CtaButton } from "../CtaButton";
import { scrollToOffer } from "../../lib/scrollToOffer";
import { DEPOIMENTOS, YOUTUBE_VIDEO_ID } from "../../data/content";

function VideoBlock() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-black">
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1`}
          title="Workshop Agência Enxuta"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          className="group relative h-full w-full"
          aria-label="Assistir vídeo"
        >
          <img
            src={`https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/maxresdefault.jpg`}
            alt="Prévia do vídeo do Workshop Agência Enxuta"
            loading="lazy"
            className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-60"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-600 shadow-[0_0_40px_rgba(130,29,180,0.6)] transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
              <Play size={28} className="ml-1 fill-white text-white" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export function SocialProof() {
  const track = [...DEPOIMENTOS, ...DEPOIMENTOS];

  return (
    <section className="relative overflow-hidden bg-ink pb-14 pt-24 sm:pb-16 sm:pt-32">
      <div className="mx-auto max-w-5xl px-6 text-center sm:px-12 lg:px-16">
        <Reveal>
          <h2 className="text-balance font-display text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
            Confira o resultado de empresários que aplicaram nossa metodologia:
          </h2>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-14">
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track flex w-max gap-5">
            {track.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Resultado de mentorado"
                loading="lazy"
                className="h-40 w-auto shrink-0 rounded-2xl object-contain sm:h-52"
              />
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mx-auto mt-16 max-w-5xl px-6 sm:px-12 lg:px-16">
        <Reveal delay={0.15}>
          <img
            src="/assets/ipmu-photo.webp"
            alt="Evento presencial da Ultralize"
            loading="lazy"
            className="w-full rounded-3xl object-cover"
          />
        </Reveal>

        <Reveal delay={0.2} className="mt-8">
          <VideoBlock />
        </Reveal>

        <Reveal delay={0.25} className="mt-20 text-center">
          <h2 className="font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
            Os grandes do marketing digital
            <br />
            <span className="font-medium text-white/70">estão com a gente.</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 items-center gap-8 text-left md:grid-cols-2 md:gap-12">
            <img
              src="/assets/erico-ladeira-materia.webp"
              alt="Matéria do Meio & Mensagem sobre a sociedade da Mentoria Ultra"
              loading="lazy"
              className="w-full rounded-2xl"
            />
            <div className="space-y-5 text-sm leading-relaxed text-white/60 sm:text-base">
              <p>
                Em 2023 a Ultralize, nossa empresa de educação para donos de agência, contou a
                chegada dos estrategistas Leandro Ladeira e Erico Rocha na sociedade.
              </p>
              <p>
                Ladeira é fundador do método Venda Todo Santo Dia e da Saveleads, sistema de
                automação para atendimento humanizado que em 2020 foi vendido para a Hotmart.
                Enquanto Erico foi o responsável por trazer a estratégia de lançamentos de
                infoprodutos no Brasil, em 2013, com a Fórmula de Lançamento.
              </p>
              <p>
                Eles viram os resultados que a Mentoria Ultra está gerando pros donos de agências
                e decidiram investir no projeto por acreditar no impacto positivo que podemos
                causar no marketing digital e no mercado de agências do Brasil.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.3} className="mt-16 flex justify-center">
          <CtaButton onClick={scrollToOffer}>Quero garantir meu ingresso</CtaButton>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-purple-900/25" />
    </section>
  );
}
