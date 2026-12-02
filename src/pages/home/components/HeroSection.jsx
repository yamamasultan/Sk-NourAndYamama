import HeroContent from "./hero/HeroContent";
import HeroVisual from "./hero/HeroVisual";
import HeroStatsBar from "./hero/HeroStatsBar";

export default function HeroSection() {
  return (
    <section
      aria-label="القسم الرئيسي - تبادل المهارات"
      className="relative w-full overflow-hidden"
      style={{
        paddingTop: "var(--section-padding-y)",
        paddingBottom: "var(--section-padding-y)",
        background:
          "linear-gradient(180deg, var(--surface-elevated) 0%, var(--bg-neutral) 60%, color-mix(in srgb, var(--secondary-blue) 32%, var(--bg-neutral)) 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-45"
        style={{ backgroundColor: "var(--secondary-blue)" }}
      />

      <div className="skillink-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-xl lg:gap-2xl">
          <div className="lg:col-span-7 order-1">
            <HeroContent />
          </div>

          <div className="lg:col-span-5 order-2">
            <HeroVisual />
          </div>
        </div>

        <HeroStatsBar />
      </div>
    </section>
  );
}