import { motion, useReducedMotion, type Variants } from "motion/react";
import { Reveal } from "../Reveal";

const signs = [
  "Você vende muito, mas lucra pouco.",
  "Seu time cresce, mas a margem encolhe.",
  "Se você parar por uma semana a agência praticamente para junto.",
  "Você criou uma agência e ganhou um emprego premium.",
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const iconBoxVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.15 } },
};

const xLineVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.3, delay: 0.15, ease: "easeOut" } },
};

const textVariants: Variants = {
  hidden: { color: "rgba(255,255,255,0.4)" },
  show: { color: "rgba(255,255,255,1)", transition: { duration: 0.25, delay: 0.35 } },
};

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <motion.line x1="5" y1="5" x2="19" y2="19" stroke="white" strokeWidth={2.4} strokeLinecap="round" variants={xLineVariants} />
      <motion.line x1="19" y1="5" x2="5" y2="19" stroke="white" strokeWidth={2.4} strokeLinecap="round" variants={xLineVariants} />
    </svg>
  );
}

export function SinaisInchada() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-purple-700 pb-8 pt-10 sm:pb-10 sm:pt-12">
      <div className="relative mx-auto max-w-2xl px-6 sm:px-12 lg:px-16">
        <Reveal className="text-center">
          <p className="mx-auto max-w-[650px] text-xs font-bold uppercase tracking-[3px] text-gold-400 sm:text-sm">
            Mas antes, você precisa reconhecer…
          </p>

          <h2 className="mt-2 font-display text-[44px] font-extrabold leading-[1.1] text-white sm:text-[48px]">
            Os sinais de uma agência <span className="text-purple-400">inchada</span>:
          </h2>
        </Reveal>

        <ul className="mx-auto mt-12 flex max-w-[1000px] flex-col gap-3.5">
          {signs.map((item) => (
            <motion.li
              key={item}
              variants={reduceMotion ? undefined : cardVariants}
              initial={reduceMotion ? undefined : "hidden"}
              whileInView={reduceMotion ? undefined : "show"}
              viewport={{ once: true, amount: 0.5 }}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25 }}
              className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-purple-400/15 bg-[#0b0710] px-6 py-4 transition-[border-color,box-shadow] duration-250 hover:border-purple-400/40 hover:shadow-[0_0_28px_rgba(130,29,180,0.25)]"
            >
              <motion.span
                variants={reduceMotion ? undefined : iconBoxVariants}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-purple-600"
              >
                <XIcon />
              </motion.span>
              <motion.p
                variants={reduceMotion ? undefined : textVariants}
                className="text-base leading-relaxed text-white sm:text-lg"
              >
                {item}
              </motion.p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
