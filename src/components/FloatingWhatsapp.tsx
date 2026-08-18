import { motion } from "motion/react";
import { WhatsappIcon } from "./WhatsappIcon";
import { WHATSAPP_URL } from "../data/content";

export function FloatingWhatsapp() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      transition={{ delay: 1, type: "spring", stiffness: 300, damping: 20 }}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:bottom-7 sm:right-7"
    >
      <WhatsappIcon size={28} />
    </motion.a>
  );
}
