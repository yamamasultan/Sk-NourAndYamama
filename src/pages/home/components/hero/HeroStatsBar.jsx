import { motion } from "framer-motion";
import Card from "../../../../components/ui/Card";
import { HERO_RIGHT_STATS, HERO_LEFT_FEATURES } from "./heroData";

export default function HeroStatsBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-lg"
      style={{ marginTop: "var(--space-2xl)" }}
    >
      {/* المجموعة اليمنى: الإحصائيات الثلاث */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-md w-full lg:w-auto lg:min-w-[540px]">
        {HERO_RIGHT_STATS.map((stat) => (
          <Card
            key={stat.id}
            variant="elevated"
            size="sm"
            className="items-center justify-center text-center min-h-[82px]"
          >
            <span
              dir="ltr"
              className={`text-lg sm:text-xl font-extrabold leading-tight ${stat.valueColor}`}
            >
              {stat.value}
            </span>
            <span className="text-xs font-semibold text-text-muted">
              {stat.label}
            </span>
          </Card>
        ))}
      </div>

      {/* المجموعة اليسرى: بطاقتا الرصيد ومبدأ العدالة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-md w-full lg:w-auto lg:min-w-[360px]">
        {HERO_LEFT_FEATURES.map((item) => (
          <Card
            key={item.id}
            variant="elevated"
            size="sm"
            className="items-center justify-center text-center min-h-[82px]"
          >
            <span className="text-[11px] font-semibold text-text-muted">
              {item.subtitle}
            </span>
            <span className="text-sm sm:text-base font-extrabold text-ink-black">
              {item.title}
            </span>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}