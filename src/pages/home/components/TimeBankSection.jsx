import React from 'react';
import SectionHeader from '../../../components/common/SectionHeader';
import TimeBankCard from './TimeBankCard';

export default function TimeBankSection() {
  // بيانات الكاردات الثلاثة المستوحاة من التصميم
  const cardsData = [
    {
      id: 1,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "توثيق وضمان معتمد",
      description: "كل اتفاقية تبادل تحظى بحماية تلقائية: يحجز الرصيد في حساب وسيط (Escrow) ولا يُحرر في دفتر الحسابات إلا بعد مصادقة كلا الطرفين وتقييم تجربة الاستفادة.",
      actionText: "حفظ حقوق الجميع ✓"
    },
    {
      id: 2,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "صفر مضاربات وأعباء",
      description: "تحرر تماماً من عوائق السيولة وحسابات الدفع الإلكتروني المعقدة. لا أحد يطلب منك بطاقة الائتمان؛ رصيدك يُبنَى فقط مما تشاركه من شغف ومعرفة مع رفاق المجتمع.",
      actionText: "اكتفاء ذاتي تشاركي ✓"
    },
    {
      id: 3,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
      title: "ساعة تعليم = ساعة تعلم",
      description: "المهارات متساوية في القيمة الجوهرية. ساعة يقضيها حرفي في تدريب الخياطة أو التجارة تعادل ساعة يقضيها مستشار مالي أو مبرمج سحابي.",
      actionText: "تحدي تحقيق توازن عادل ✓"
    }
  ];

  return (
    <section className="py-[80px] bg-gray-50/50 dark:bg-[#0f172a] transition-colors">
      <div className="container mx-auto px-4">

        {/* رأس السكشن (استدعاء مكون SectionHeader الجاهز) */}
        <div className="mb-12">
          <SectionHeader
            title="كيف يعمل «بنك الساعات» دون مضاربات مالية؟"
            subtitle="أَسسنا المنصة على مبدأ المساواة الزمنية: ساعة من وقتك في تعليم أي مهارة تعادل بالضبط ساعة من وقت خبير آخر. لا نعتمد المعايير الرأسمالية المجحفة، بل نحتفي بالقيمة الإنسانية المتبادلة."
          />
        </div>

        {/* شبكة الكاردات مع المسافة المطلوبة gap-3 (12px) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px]">
          {cardsData.map((card) => (
            <TimeBankCard
              key={card.id}
              icon={card.icon}
              title={card.title}
              description={card.description}
              actionText={card.actionText}
            />
          ))}
        </div>

      </div>
    </section>
  );
}