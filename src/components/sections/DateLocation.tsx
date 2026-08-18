import { Calendar, Clock, MapPin } from "lucide-react";
import { Reveal } from "../Reveal";
import { scrollToOffer } from "../../lib/scrollToOffer";
import { EVENT } from "../../data/content";
import { motion } from "motion/react";

export function DateLocation() {

  return (
    <section className="relative overflow-hidden bg-gold-400 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 sm:px-12 lg:px-16">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            Quando e onde vai acontecer?
          </h2>
          <div className="mx-auto mt-7 max-w-xs">
            <div className="h-px w-full bg-ink/25" />
            <p className="my-3 text-center text-sm font-bold uppercase tracking-[4px] text-ink">
              {EVENT.city}
            </p>
            <div className="h-px w-full bg-ink/25" />
          </div>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.05}>
            <div className="relative overflow-hidden rounded-[32px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.55)]">
              <img
                src="/assets/local-evento.webp"
                alt={EVENT.venueName}
                loading="lazy"
                width={1600}
                height={899}
                className="w-full scale-105 object-cover contrast-[1.12] brightness-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_55%,_rgba(0,0,0,0.38)_100%)]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent mix-blend-overlay" />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Calendar size={22} className="mt-0.5 shrink-0 text-purple-700" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink/50">Data</p>
                  <p className="font-display font-semibold text-ink">{EVENT.date}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={22} className="mt-0.5 shrink-0 text-purple-700" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink/50">Horário</p>
                  <p className="font-display font-semibold text-ink">{EVENT.time}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin size={22} className="mt-0.5 shrink-0 text-purple-700" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink/50">Local</p>
                  <p className="font-display font-semibold text-ink">{EVENT.venueName}</p>
                  <div className="mt-1 text-sm leading-relaxed text-ink/60">
                    {EVENT.address.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <motion.button
              onClick={scrollToOffer}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-10 rounded-full bg-ink px-8 py-4 font-display text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-purple-700 sm:text-base"
            >
              Quero meu ingresso
            </motion.button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
