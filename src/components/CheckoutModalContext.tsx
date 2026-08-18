import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { CHECKOUT_FORMS, CHECKOUT_WEBHOOK_URL, type CheckoutTier } from "../data/content";

interface CheckoutModalContextValue {
  open: (tier: CheckoutTier) => void;
  close: () => void;
}

const CheckoutModalContext = createContext<CheckoutModalContextValue | null>(null);

export function useCheckoutModal() {
  const ctx = useContext(CheckoutModalContext);
  if (!ctx) throw new Error("useCheckoutModal must be used within CheckoutModalProvider");
  return ctx;
}

const DEFAULT_IFRAME_HEIGHT = 400;

// Dispara o webhook do GHL (cria oportunidade + aplica tag) com os dados reais
// que a pessoa preencheu no form embedado. UTMs vêm da própria URL da página.
//
// O gatilho é a mensagem "set-sticky-contacts"/"_ud" que o script do GHL
// (iframeResizer) posta pro parent assim que o botão final do formulário é
// clicado — confirmado testando na prática (preenchendo e enviando o form de
// verdade e logando os postMessage recebidos). Isso acontece pouco antes do
// GHL redirecionar a aba inteira pro Hotmart, então o fetch usa
// `keepalive: true` pra sobreviver à navegação.
function formatConversionDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
}

function detectDevice(): string {
  return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "Mobile" : "Desktop";
}

function fireCheckoutWebhook(tier: CheckoutTier, contact: { nome: string; email: string; whatsapp: string }) {
  const params = new URLSearchParams(window.location.search);
  const payload = {
    Nome: contact.nome,
    "E-mail": contact.email,
    Whatsapp: contact.whatsapp,
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
    utm_term: params.get("utm_term") ?? "",
    utm_content: params.get("utm_content") ?? "",
    src: tier,
    sck: params.get("sck") ?? "",
    Referral_Source: document.referrer || "Acesso direto",
    Dispositivo: detectDevice(),
    URL: window.location.href,
    Data_da_conversao: formatConversionDate(new Date()),
  };

  // Esse endpoint do GHL (diferente do Apps Script) já trata o preflight CORS
  // direito e exige um Content-Type real de JSON — com text/plain ele
  // responde "Request has invalid data: Body payload" (testado na prática).
  fetch(CHECKOUT_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    // Falha silenciosa: isso é só rastreamento/automação auxiliar, não deve
    // travar o envio do form se o webhook estiver fora do ar.
  });
}

// Extrai nome/e-mail/telefone da mensagem "set-sticky-contacts" do GHL.
// Formato observado: ["set-sticky-contacts","_ud","<json com os dados>", ...]
function extractStickyContact(parsed: unknown): { nome: string; email: string; whatsapp: string } | null {
  if (!Array.isArray(parsed) || parsed[0] !== "set-sticky-contacts" || parsed[1] !== "_ud") return null;
  const contact = typeof parsed[2] === "string" ? safeParse(parsed[2]) : null;
  if (!contact || typeof contact !== "object") return null;
  const record = contact as Record<string, unknown>;
  return {
    nome: String(record.full_name ?? record.name ?? ""),
    email: String(record.email ?? ""),
    whatsapp: String(record.phone ?? ""),
  };
}

function CheckoutFrame({ form, tier }: { form: (typeof CHECKOUT_FORMS)[CheckoutTier]; tier: CheckoutTier }) {
  const [loaded, setLoaded] = useState(false);
  const [height, setHeight] = useState(DEFAULT_IFRAME_HEIGHT);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const revealTimeoutRef = useRef<number | null>(null);
  const fallbackTimeoutRef = useRef<number | null>(null);
  const webhookFiredRef = useRef(false);

  useEffect(() => {
    setLoaded(false);
    setHeight(DEFAULT_IFRAME_HEIGHT);
    webhookFiredRef.current = false;
    let revealScheduled = false;

    function onMessage(event: MessageEvent) {
      if (frameRef.current && event.source !== frameRef.current.contentWindow) return;
      const data = event.data;
      const parsed = typeof data === "string" ? safeParse(data) : data;
      const nextHeight = extractHeight(parsed);
      if (nextHeight && nextHeight > 100) {
        setHeight(Math.min(nextHeight, 1400));
        // A resize message means GHL's widget script has mounted the form and
        // reported its real size — a far more reliable "ready" signal than the
        // iframe's own load event, which fires on the empty shell before the
        // widget renders. Still, the message can arrive a beat before the
        // cross-origin content actually paints, so reveal after a short buffer
        // instead of instantly to avoid trading one blank flash for another.
        if (!revealScheduled) {
          revealScheduled = true;
          revealTimeoutRef.current = window.setTimeout(() => setLoaded(true), 900);
        }
      }

      // Dispara nosso webhook (com os dados reais preenchidos) no exato
      // momento em que o form embedado é enviado — a aba inteira redireciona
      // pro Hotmart logo em seguida, então isso precisa rodar aqui, não no
      // clique do botão "Comprar" que só abre o modal.
      if (!webhookFiredRef.current) {
        const contact = extractStickyContact(parsed);
        if (contact && (contact.nome || contact.email || contact.whatsapp)) {
          webhookFiredRef.current = true;
          fireCheckoutWebhook(tier, contact);
        }
      }
    }

    window.addEventListener("message", onMessage);

    return () => {
      window.removeEventListener("message", onMessage);
      if (revealTimeoutRef.current) window.clearTimeout(revealTimeoutRef.current);
      if (fallbackTimeoutRef.current) window.clearTimeout(fallbackTimeoutRef.current);
    };
  }, [form.formId, tier]);

  return (
    <div className="relative min-h-[280px] bg-white">
      {!loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white">
          <span className="h-9 w-9 animate-spin rounded-full border-2 border-purple-200 border-t-purple-600" />
          <p className="text-xs font-medium uppercase tracking-wider text-ink/40">Carregando formulário…</p>
        </div>
      )}
      <iframe
        ref={frameRef}
        key={form.formId}
        src={form.src}
        style={{ width: "100%", height: `${height}px`, border: "none", display: "block" }}
        id={form.id}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-activation-type="alwaysActivated"
        data-deactivation-type="neverDeactivate"
        data-form-name={form.title}
        data-height={form.height}
        data-layout-iframe-id={form.id}
        data-form-id={form.formId}
        title={form.title}
        onLoad={() => {
          // Fallback only: if GHL never posts a resize message (e.g. blocked,
          // slow network), still reveal the form after a short buffer instead
          // of leaving the user stuck on the spinner forever. The buffer gives
          // the widget's own JS time to mount past the raw shell load event.
          fallbackTimeoutRef.current = window.setTimeout(() => setLoaded(true), 1600);
        }}
      />
    </div>
  );
}

function safeParse(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function extractHeight(data: unknown): number | null {
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;
  for (const key of ["height", "frameHeight", "contentHeight"]) {
    const value = record[key];
    if (typeof value === "number") return value;
    if (typeof value === "string" && !Number.isNaN(Number(value))) return Number(value);
  }
  return null;
}

export function CheckoutModalProvider({ children }: { children: ReactNode }) {
  const [tier, setTier] = useState<CheckoutTier | null>(null);

  const open = useCallback((t: CheckoutTier) => {
    setTier(t);
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    setTier(null);
    document.body.style.overflow = "";
  }, []);

  const value = useMemo(() => ({ open, close }), [open, close]);
  const form = tier ? CHECKOUT_FORMS[tier] : null;

  return (
    <CheckoutModalContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {form && tier && (
          <motion.div
            className="fixed inset-0 z-100 flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="absolute inset-0 bg-purple-950/60 backdrop-blur-sm"
              onClick={close}
            />
            <motion.div
              className="relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border-2 border-purple-500 bg-white shadow-[0_0_80px_rgba(130,29,180,0.35)]"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <div className="relative flex items-center justify-center px-5 py-6">
                <p className="text-center font-display text-2xl font-extrabold text-ink">
                  Garanta {tier === "vip" ? "seu ingresso VIP" : "seu ingresso"}!
                </p>
                <button
                  onClick={close}
                  aria-label="Fechar"
                  className="absolute right-4 top-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink/40 transition hover:bg-purple-50 hover:text-ink"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">
                <CheckoutFrame form={form} tier={tier} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </CheckoutModalContext.Provider>
  );
}
