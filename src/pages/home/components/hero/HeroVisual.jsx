import { motion } from "framer-motion";
import heroPreviewImg from "../../../../assets/hero-exchange.png";

export default function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <div className="relative w-full overflow-hidden rounded-[20px] border border-border-subtle bg-surface-elevated shadow-sm aspect-[16/10]">
        <img
          src={heroPreviewImg}
          alt="جلسة تبادل معرفي وتعلم عن بعد عبر منصة مهارة بمهارة"
          className="h-full w-full object-cover"
        />
      </div>
    </motion.div>
  );
}