import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface CtaButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "solid" | "outline";
  size?: "md" | "lg";
  icon?: boolean;
  className?: string;
}

export function CtaButton({
  children,
  onClick,
  variant = "solid",
  size = "lg",
  icon = true,
  className = "",
}: CtaButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full font-display font-bold uppercase tracking-wide transition-colors";
  const sizes = size === "lg" ? "px-8 py-4 text-sm sm:text-base" : "px-6 py-3 text-sm";
  const variants =
    variant === "solid"
      ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-[0_8px_30px_rgba(130,29,180,0.45)] hover:from-purple-400 hover:to-purple-500"
      : "border-2 border-purple-400/60 text-white hover:bg-purple-500/10";

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`${base} ${sizes} ${variants} ${className}`}
    >
      <span>{children}</span>
      {icon && (
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </motion.button>
  );
}
