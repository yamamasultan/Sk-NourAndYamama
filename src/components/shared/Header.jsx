import { useState } from "react";
import { Menu, X } from "lucide-react";
import HeaderLogo from "./header/HeaderLogo";
import HeaderNav from "./header/HeaderNav";
import HeaderActions from "./header/HeaderActions";
import HeaderMobileMenu from "./header/HeaderMobileMenu";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-surface-elevated shadow-2xs">
      <div className="skillink-container flex h-[74px] items-center justify-between gap-4">
        <div className="flex items-center gap-6 xl:gap-10">
          <HeaderLogo />
          <HeaderNav />
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden min-[960px]:flex items-center">
            <HeaderActions showAuthButtons={true} />
          </div>

          <div className="flex min-[960px]:hidden items-center">
            <HeaderActions showAuthButtons={false} />
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? "إغلاق القائمة الرئيسية" : "فتح القائمة الرئيسية"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="skillink-mobile-menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border-subtle text-primary-blue transition-colors hover:bg-surface min-[960px]:hidden"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <HeaderMobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
    </header>
  );
}