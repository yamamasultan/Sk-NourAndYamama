import HeroContent from "./hero/HeroContent";
import HeroVisual from "./hero/HeroVisual";
import HeroStatsBar from "./hero/HeroStatsBar";

export default function HeroSection() {
  return (
    <section
      aria-label="القسم الرئيسي - تبادل المهارات"
      className="relative w-full overflow-hidden  shadow-[0_14px_34px_rgba(55,48,170,0.10)] mb-6"
      style={{
        paddingTop: "var(--section-padding-y)",
        paddingBottom: "var(--section-padding-y)",
        background:
          "linear-gradient(180deg, var(--surface-elevated) 0%, var(--bg-neutral) 60%, color-mix(in srgb, var(--secondary-blue) 32%, var(--bg-neutral)) 100%)",
      }}
    >
      {/* تأثير الضباب الأزرق الخلفي المطابق للصورة */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 w-[600px] h-[400px] rounded-full blur-3xl opacity-60"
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

        <div className="mt-12">
          <HeroStatsBar />
        </div>
      </div>
    </section>
  );
}