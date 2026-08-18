import { TrendingUp, Users, Layers, Target, Repeat, ClipboardCheck } from "lucide-react";
import { motion } from "motion/react";
import { Reveal, staggerContainer, staggerItem } from "../Reveal";
import { CtaButton } from "../CtaButton";
import { scrollToOffer } from "../../lib/scrollToOffer";

const blocks = [
  {
    icon: TrendingUp,
    title: "Mais lucro",
    text: "Colocar de fato mais dinheiro no seu bolso, com margem saudável em vez de faturamento de vaidade.",
  },
  {
    icon: Users,
    title: "Menos clientes",
    text: "Fechar clientes com ticket médio mais alto e parar de acumular contratos pequenos que sugam seu time.",
  },
  {
    icon: Layers,
    title: "Time enxuto",
    text: "Operar com equipe menor e processos rodando, sem que tudo dependa de você.",
  },
  {
    icon: Target,
    title: "Posicionamento",
    text: "Ser referência no seu nicho e tornar a concorrência irrelevante.",
  },
  {
    icon: Repeat,
    title: "Recorrência e retenção",
    text: "Ter receita entrando todo mês e clientes que ficam mais de 1 ano.",
  },
  {
    icon: ClipboardCheck,
    title: "Diagnóstico completo",
    text: "Sair do evento com o raio-x da sua agência: em qual fase ela está e o que destrava o próximo nível.",
  },
];

export function Learnings() {

  return (
    <section className="relative overflow-hidden bg-ink pb-8 pt-10 sm:pb-10 sm:pt-12">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src="/assets/workshop-bg.webp"
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover opacity-[0.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/90 to-ink" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 sm:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            Neste <span className="text-gold-400">workshop</span> você vai{" "}
            <span className="text-gold-400">descobrir como:</span>
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {blocks.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              whileHover={{ y: -3 }}
              className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-purple-400/30"
            >
              <Icon size={24} className="text-gold-400" />
              <p className="mt-3 font-display text-lg font-bold text-white">{title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">{text}</p>
            </motion.div>
          ))}
        </motion.div>

        <Reveal delay={0.15} className="mt-10 flex justify-center">
          <CtaButton onClick={scrollToOffer}>Quero mudar minha realidade</CtaButton>
        </Reveal>
      </div>
    </section>
  );
}
