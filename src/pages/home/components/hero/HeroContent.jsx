import { motion } from "framer-motion";
import SectionHeader from "../../../../components/common/SectionHeader";
import Button from "../../../../components/ui/Button";
import SkillLinkIcon from "../../../../components/ui/SkillLinkIcon";
import { HERO_CONTENT_DATA } from "./heroData";

export default function HeroContent() {
  const {
    badge,
    badgeIconName,
    title,
    highlightedTitle,
    description,
    primaryAction,
    secondaryAction,
  } = HERO_CONTENT_DATA;

  const BadgeIconComponent = () => (
    <span
      className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
      style={{ backgroundColor: "var(--primary-blue)" }}
    >
      <SkillLinkIcon name={badgeIconName} size={11} strokeWidth={2.5} />
    </span>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <SectionHeader
        align="right"
        size="hero"
        badgeVariant="pill"
        badge={badge}
        badgeIcon={BadgeIconComponent}
        title={title}
        highlightedTitle={highlightedTitle}
        description={description}
        className="[&>div:first-child]:bg-surface-elevated [&>div:first-child]:border-border-subtle [&>div:first-child]:shadow-xs"
      >
        <Button to={primaryAction.to} variant="primary" size="lg">
          <span>{primaryAction.label}</span>
          <SkillLinkIcon name={primaryAction.iconName} size={18} />
        </Button>

        <Button to={secondaryAction.to} variant="primary" size="lg">
          {secondaryAction.label}
        </Button>
      </SectionHeader>
    </motion.div>
  );
}