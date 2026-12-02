import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "../../../store/useThemeStore";
import Button from "../../ui/Button";

export default function HeaderActions({ onActionClick, showAuthButtons = true }) {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const toggleDarkMode = useThemeStore((state) => state.toggleDarkMode);

  return (
    <div className="flex shrink-0 items-center gap-2.5 xl:gap-3">
      <button
        type="button"
        onClick={toggleDarkMode}
        aria-label={isDarkMode ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
        title={isDarkMode ? "الوضع الفاتح" : "الوضع الداكن"}
        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-secondary-blue/35 text-primary-blue transition-colors hover:bg-secondary-blue/50"
      >
        {isDarkMode ? (
          <Sun size={16} className="text-golden-yellow" />
        ) : (
          <Moon size={16} className="text-primary-blue" />
        )}
      </button>

      {showAuthButtons && (
        <>
          <Button
            to="/login"
            size="sm"
            variant="outline"
            onClick={onActionClick}
            className="whitespace-nowrap rounded-xl border-border-subtle bg-surface-elevated px-4 py-2 text-xs font-bold text-primary-blue shadow-2xs hover:bg-surface"
          >
            تسجيل الدخول
          </Button>

          <Button
            to="/register"
            size="sm"
            variant="primary"
            onClick={onActionClick}
            className="whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm"
          >
            إنشاء حساب
          </Button>
        </>
      )}
    </div>
  );
}