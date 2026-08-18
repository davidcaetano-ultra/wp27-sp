import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Reveal } from "../Reveal";
import { WhatsappIcon } from "../WhatsappIcon";
import { WHATSAPP_URL } from "../../data/content";

const faqs = [
  {
    q: "Minha agência é pequena. O workshop serve para mim?",
    a: "Sim. O conteúdo cobre da agência que está começando à que já fatura acima de R$ 60 mil por mês. O diagnóstico mostra em qual fase você está e o que destrava a próxima.",
  },
  {
    q: "Já faturo bem, mas minha operação é pesada. Vale a pena?",
    a: "Esse é exatamente o perfil que mais aproveita o evento. Faturar bem com margem apertada e time inchado é o sinal clássico de que o modelo precisa mudar, não o esforço.",
  },
  {
    q: "Sou freelancer e ainda não tenho agência. Posso ir?",
    a: "Pode. Você vai montar sua operação já no modelo enxuto, sem repetir os erros que a maioria leva anos para corrigir.",
  },
  {
    q: "O workshop é presencial? Terá gravação?",
    a: "É 100% presencial. A gravação das palestras é benefício exclusivo do ingresso VIP (acesso por 1 ano).",
  },
  {
    q: "Posso levar meu sócio?",
    a: "Sim, cada ingresso é individual. Adquira um ingresso para cada participante no checkout.",
  },
  {
    q: "E se eu não puder ir?",
    a: "Você pode pedir reembolso em até 7 dias após a compra, conforme o prazo legal.",
  },
];

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={index * 0.06}>
      <div
        className={`overflow-hidden rounded-2xl border transition-colors ${
          open ? "border-purple-400/40 bg-purple-500/[0.05]" : "border-white/10 bg-white/[0.02]"
        }`}
      >
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="font-display text-sm font-semibold text-white sm:text-base">{q}</span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-gold-400"
          >
            <Plus size={15} />
          </motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <p className="px-6 pb-5 text-sm leading-relaxed text-white/60 sm:text-base">{a}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  );
}

export function Faq() {
  return (
    <section id="faq" className="relative bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 sm:px-12 lg:px-16">
        <Reveal className="text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Ficou com alguma dúvida?
          </h2>
          <p className="mt-2 text-base text-white/60">Aperte o botão e fale com o time.</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3.5 font-display text-sm font-bold text-white shadow-[0_8px_24px_rgba(37,211,102,0.3)] transition-transform hover:scale-105"
          >
            <WhatsappIcon size={20} /> Falar no WhatsApp
          </a>
        </Reveal>

        <Reveal className="mt-14 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">Dúvidas</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Perguntas frequentes
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {faqs.map((item, i) => (
            <FaqItem key={item.q} q={item.q} a={item.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
