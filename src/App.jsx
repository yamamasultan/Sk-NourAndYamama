
import { useEffect } from "react";
import "./App.css";
import AppRoute from "./routes/AppRoutes";
import AuthLayout from "./layouts/AuthLayout";
import RegisterPage from "./pages/register/RegisterPage";
import { useThemeStore } from "./store/useThemeStore";

export default function App() {
  const initTheme = useThemeStore((state) => state.initTheme);

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  return (
    <div
      dir="rtl"
      className="min-h-screen"
      style={{
        backgroundColor: "var(--bg-neutral)",
        color: "var(--text-primary)",
      }}
    >
      <AppRoute />
      <AuthLayout>
        <RegisterPage />
      </AuthLayout>
    </div>
  );
}
