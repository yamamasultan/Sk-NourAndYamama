import { NavLink } from "react-router-dom";

export const navLinks = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/how-it-works", label: "كيف يعمل؟" },
  { to: "/skills", label: "استكشاف المهارات" },
  { to: "/hours-bank", label: "بنك الساعات" },
  { to: "/seasons", label: "المواسم والمجموعات" },
  { to: "/membership", label: "العضوية والباقات" },
];

export default function HeaderNav() {
  return (
    <nav
      aria-label="التنقل الرئيسي"
      className="hidden min-[960px]:flex items-center gap-4 xl:gap-6"
    >
      {navLinks.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          className={({ isActive }) =>
            `whitespace-nowrap border-b-2 pb-1 pt-1.5 font-sans text-xs xl:text-[13px] transition-colors duration-200 ${
              isActive
                ? "border-primary-blue font-bold text-primary-blue"
                : "border-transparent font-semibold text-primary-blue/85 hover:border-primary-blue/40 hover:text-primary-blue"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}