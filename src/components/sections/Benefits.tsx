import { Users, Layers, TrendingUp, ClipboardCheck } from "lucide-react";
import { motion } from "motion/react";
import { Reveal, staggerContainer, staggerItem } from "../Reveal";

const benefits = [
  {
    icon: Users,
    title: "Menos clientes",
    text: "Feche contratos com ticket médio mais alto e pare de acumular clientes pequenos.",
  },
  {
    icon: Layers,
    title: "Time enxuto",
    text: "Opere com uma equipe menor e processos que continuem funcionando sem depender de você.",
  },
  {
    icon: TrendingUp,
    title: "Mais lucro",
    text: "Construa margem saudável e transforme o faturamento em dinheiro no seu bolso.",
  },
  {
    icon: ClipboardCheck,
    title: "Diagnóstico completo",
    text: "Saia entendendo em qual fase sua agência está e o que destrava o próximo nível.",
  },
];

export function Benefits() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-purple-700 via-purple-600 to-purple-800 py-12 sm:py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 sm:px-12 lg:px-16 lg:grid-cols-[0.8fr_2fr] lg:gap-16">
        <Reveal>
          <h2 className="text-balance font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
            O que pode mudar na sua agência depois de ir para o Workshop Agência Enxuta?
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {benefits.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-white p-6 shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Icon size={20} />
              </div>
              <p className="mt-4 font-display text-lg font-bold text-[#150a1e]">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#150a1e]/60">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
