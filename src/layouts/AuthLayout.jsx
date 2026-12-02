
import { Link, Outlet, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import logo from "../assets/Logo.svg";

export default function AuthLayout({ children }) {
  const navigate = useNavigate();

  const handleGoHome = (e) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "#F3F8FD",
        color: "var(--text-primary)",
      }}
    >
      {/* الهيدر */}
      <header
        className="w-full shrink-0"
        style={{
          height: "56px",
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #F0F3F8",
        }}
      >
        <div
          className="h-full flex items-center justify-between mx-auto w-[84%] max-sm:w-[calc(100%-32px)]"
        >
          {/* الشعار - أعلى اليمين */}
          <Link
            to="/"
            onClick={handleGoHome}
            aria-label="الصفحة الرئيسية"
            className="shrink-0 flex items-center"
          >
            <img
              src={logo}
              alt="SKILLINK - مهارة بمهارة"
              style={{
                width: "36px",
                height: "52px",
                objectFit: "contain",
              }}
            />
          </Link>

          {/* العودة للرئيسية - أعلى اليسار */}
          <motion.div
            whileTap={{ scale: 0.95 }}
            className="touch-manipulation"
          >
            <Link
              to="/"
              onClick={handleGoHome}
              className="inline-flex items-center font-bold text-xs sm:text-sm touch-manipulation transition-all duration-150 hover:opacity-80"
              style={{
                color: "var(--primary-blue)",
                gap: "7px",
              }}
            >
              <ArrowLeft size={15} />
              <span>العودة للرئيسية</span>
            </Link>
          </motion.div>
        </div>
      </header>

      {/* المحتوى الرئيسي */}
      <main
        className="flex-1 flex items-center justify-center w-full"
        style={{
          paddingBlock: "32px",
        }}
      >
        <div className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-[1120px]">
            <Outlet />
            {children}
          </div>
        </div>
      </main>

      {/* الفوتر */}
      <footer
        className="w-full shrink-0 text-[10px] sm:text-xs"
        style={{
          backgroundColor: "#FFFFFF",
          borderTop: "1px solid #F0F3F8",
          color: "var(--text-muted)",
        }}
      >
        <div
          className="mx-auto w-[84%] max-sm:w-[calc(100%-32px)] flex flex-col sm:flex-row items-center justify-between text-center sm:text-start"
          style={{
            minHeight: "39px",
            paddingBlock: "10px",
            gap: "10px",
          }}
        >
          {/* حقوق الملكية */}
          <p className="m-0 leading-relaxed">
            جميع الحقوق محفوظة © منصة مهارة بمهارة 2026 • مبادرة تكافلية غير ربحية لتبادل المعرفة
          </p>

          {/* روابط الفوتر */}
          <nav
            aria-label="روابط سريعة"
            className="flex flex-wrap items-center justify-center shrink-0"
            style={{ gap: "10px" }}
          >
            <Link
              to="/safety"
              className="touch-manipulation transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              ميثاق الأمان والضمان
            </Link>

            <span aria-hidden="true">•</span>

            <Link
              to="/terms"
              className="touch-manipulation transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              الشروط والأحكام
            </Link>

            <span aria-hidden="true">•</span>

            <Link
              to="/support"
              className="touch-manipulation transition-colors hover:opacity-80"
              style={{ color: "var(--text-secondary)" }}
            >
              مركز الدعم
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
