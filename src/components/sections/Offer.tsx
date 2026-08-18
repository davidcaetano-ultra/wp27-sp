import { Check, Star, Zap } from "lucide-react";
import { motion } from "motion/react";
import { Reveal } from "../Reveal";
import { useCheckoutModal } from "../CheckoutModalContext";
import type { CheckoutTier } from "../../data/content";

const included = [
  "Acesso presencial ao workshop.",
  "Tira-dúvidas com Rodrigo Bindes e Gui Cardoso.",
  "Networking com os mentores e donos de agência.",
  "Happy hour após o evento (não incluso comida e bebida).",
  "Café, água e pequeno lanche.",
  "Grupo exclusivo no WhatsApp.",
];

const vipBonus = [
  "Almoço exclusivo com Rodrigo, Gui e outros participantes VIP.",
  "Duas horas adicionais de networking.",
  "Assento reservado na primeira fileira.",
  "Gravação das palestras durante um ano.",
];

function PriceStrike({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <span className="pointer-events-none absolute -left-[3%] -right-[3%] top-[38%] h-[2px] -rotate-[5deg] bg-red-600" />
      <span className="pointer-events-none absolute -left-[3%] -right-[3%] top-[58%] h-[2px] -rotate-[2deg] bg-red-600" />
    </span>
  );
}

const BADGE_PATH_ID = "limited-badge-circle-path";

function LimitedBadge() {
  return (
    <div className="pointer-events-none absolute -right-3 -top-3 z-20 h-24 w-24 sm:-right-4 sm:-top-4 sm:h-28 sm:w-28">
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[0_6px_16px_rgba(220,38,38,0.45)]"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="50" cy="50" r="49" fill="#dc2626" stroke="#fff" strokeWidth="1.5" />
        <path
          id={BADGE_PATH_ID}
          d="M 50,50 m -33,0 a 33,33 0 1,1 66,0 a 33,33 0 1,1 -66,0"
          fill="none"
        />
        <text fill="white" fontSize="8.2" fontWeight="700" letterSpacing="0.5">
          <textPath href={`#${BADGE_PATH_ID}`} startOffset="0%">
            OFERTA LIMITADA • GARANTA JÁ • OFERTA LIMITADA • GARANTA JÁ •&#8203;
          </textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Zap size={22} className="fill-white text-white sm:h-6 sm:w-6" />
      </div>
    </div>
  );
}

function TicketCard({
  tier,
  theme,
  label,
  originalPrice,
  installmentCount,
  installmentPrice,
  vistaPrice,
  delay,
}: {
  tier: CheckoutTier;
  theme: "gold" | "white";
  label: string;
  originalPrice: string;
  installmentCount: string;
  installmentPrice: string;
  vistaPrice: string;
  delay: number;
}) {
  const { open } = useCheckoutModal();
  const isVip = theme === "gold";
  const topBg = isVip ? "bg-gold-400" : "bg-white";
  const borderColor = isVip ? "border-gold-400" : "border-white";
  const accentText = isVip ? "text-gold-400" : "text-white";
  const buttonBg = isVip ? "bg-gold-400 text-ink hover:bg-gold-300" : "bg-white text-ink hover:bg-white/90";

  return (
    <Reveal delay={delay} className="relative h-full">
      {!isVip && <LimitedBadge />}
      <div className={`flex h-full flex-col overflow-hidden rounded-[28px] border-2 bg-black ${borderColor}`}>
        <div className={`px-[8%] pb-6 pt-6 ${topBg}`}>
          <p className="text-xl font-extrabold uppercase leading-none text-ink sm:text-2xl">
            {label}
          </p>
          <p className="mt-2 text-sm text-ink/60">
            De: <PriceStrike>{originalPrice}</PriceStrike>
          </p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2 leading-none text-ink">
            <span className="text-lg font-semibold">{installmentCount}</span>
            <span className="text-[2.1rem] font-extrabold">{installmentPrice}</span>
          </p>
          <p className="mt-2 text-sm font-medium uppercase tracking-wide text-ink/70">
            À vista {vistaPrice}
          </p>
        </div>

        <div className="flex flex-1 flex-col px-[8%] py-6">
          <div className="mb-6">
            <ul className="space-y-3.5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/80">
                  <Check size={16} className={`mt-0.5 shrink-0 ${accentText}`} />
                  {item}
                </li>
              ))}
            </ul>

            {isVip && (
              <ul className="mt-6 space-y-3">
                {vipBonus.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-bold leading-relaxed text-gold-400">
                    <Star size={15} className="mt-0.5 shrink-0 fill-gold-400 text-gold-400" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <motion.button
            onClick={() => open(tier)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`mt-auto w-full rounded-full py-3.5 text-center font-display text-sm font-bold uppercase tracking-wide transition-colors ${buttonBg}`}
          >
            Comprar
          </motion.button>
        </div>
      </div>
    </Reveal>
  );
}

export function Offer() {
  return (
    <section id="ingressos" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[160px]" />

      <div className="mx-auto max-w-5xl px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <TicketCard
            tier="promocional"
            theme="white"
            label="Ingresso Standard"
            originalPrice="R$ 197,00"
            installmentCount="12x"
            installmentPrice="R$ 6,85"
            vistaPrice="R$ 67"
            delay={0}
          />
          <TicketCard
            tier="vip"
            theme="gold"
            label="Ingresso VIP"
            originalPrice="R$ 697,00"
            installmentCount="12x"
            installmentPrice="R$ 40,58"
            vistaPrice="R$ 397"
            delay={0.12}
          />
        </div>
      </div>
    </section>
  );
}
