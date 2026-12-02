import { NavLink } from "react-router-dom";
import { navLinks } from "./HeaderNav";
import Button from "../../ui/Button";

export default function HeaderMobileMenu({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      id="skillink-mobile-menu"
      className="border-t border-border-subtle bg-surface-elevated px-4 py-4 shadow-lg min-[960px]:hidden"
    >
      <nav aria-label="التنقل الرئيسي" className="mx-auto flex max-w-5xl flex-col gap-1">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            onClick={onClose}
            className={({ isActive }) =>
              `rounded-lg px-4 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-primary-blue/10 font-bold text-primary-blue"
                  : "font-semibold text-primary-blue/85 hover:bg-surface hover:text-primary-blue"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="mx-auto mt-3 flex max-w-5xl items-center gap-2.5 border-t border-border-subtle pt-3">
        <Button
          to="/login"
          size="sm"
          variant="outline"
          onClick={onClose}
          className="flex-1 whitespace-nowrap rounded-xl border-border-subtle bg-surface-elevated px-4 py-2 text-xs font-bold text-primary-blue hover:bg-surface"
        >
          تسجيل الدخول
        </Button>

        <Button
          to="/register"
          size="sm"
          variant="primary"
          onClick={onClose}
          className="flex-1 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm"
        >
          إنشاء حساب
        </Button>
      </div>
    </div>
  );
}