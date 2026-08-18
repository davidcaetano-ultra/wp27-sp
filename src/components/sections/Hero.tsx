import { motion } from "motion/react";
import { Calendar, MapPin } from "lucide-react";
import { CtaButton } from "../CtaButton";
import { scrollToOffer } from "../../lib/scrollToOffer";
import { EVENT } from "../../data/content";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-14 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      {/* Event city background photo */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <img
          src="/assets/hero-bg.webp"
          alt=""
          aria-hidden
          fetchPriority="high"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-purple-700/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      </div>
      <div className="pointer-events-none absolute -z-10 left-1/2 top-1/4 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[140px]" />

      <div className="mx-auto max-w-3xl px-6 text-center sm:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <motion.img
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6 }}
            src="/assets/workshop-logo.svg"
            alt="Workshop Agência Enxuta"
            className="mx-auto mb-7 h-14 w-auto sm:h-16 lg:h-20"
          />

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.7 }}
            className="text-balance font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Descubra como escalar sua agência de marketing para{" "}
            <span className="text-purple-400">R$ 100 mil por mês</span> com menos clientes,
            menos equipe e mais lucro.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.6 }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
          >
            Uma tarde presencial com Rodrigo Bindes e Gui Cardoso para você entender o modelo da
            Agência Enxuta: o mesmo que já passou por mais de 800 agências mentoradas no Brasil.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Calendar size={19} className="shrink-0 text-gold-400" />
              <div className="text-left">
                <p className="font-display text-sm font-bold text-white">{EVENT.dateShort}</p>
                <p className="text-xs text-white/50">{EVENT.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin size={19} className="shrink-0 text-gold-400" />
              <div className="text-left">
                <p className="font-display text-sm font-bold text-white">{EVENT.city}</p>
                <p className="text-xs text-white/50">{EVENT.venueName}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.6 }}
            className="mt-8 flex justify-center"
          >
            <CtaButton onClick={scrollToOffer}>Quero minha vaga no workshop</CtaButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
