import React from 'react';

export default function TimeBankCard({ icon, title, description, actionText }) {
  return (
    <div className="flex flex-col justify-between p-8 bg-white dark:bg-[#1e293b] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all duration-300 relative group h-full">
      {/* محتوى الكارد العلوي */}
      <div>
        {/* الأيقونة */}
        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-[#0B2D7A] dark:text-blue-400 flex items-center justify-center mb-6">
          {icon}
        </div>

        {/* العنوان */}
        <h3 className="text-xl font-bold text-[#0B2D7A] dark:text-white mb-3 text-right">
          {title}
        </h3>

        {/* الوصف */}
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed text-right mb-6">
          {description}
        </p>
      </div>

      {/* الزر السفلي الخفيف */}
      {actionText && (
        <div className="pt-4 border-t border-gray-100 dark:border-gray-800/60 flex items-center justify-end">
          <span className="text-xs font-medium text-amber-500 hover:text-amber-600 dark:text-amber-400 transition-colors cursor-pointer flex items-center gap-1">
            {actionText}
          </span>
        </div>
      )}
    </div>
  );
}