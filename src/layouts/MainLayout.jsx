import { Outlet } from "react-router-dom";
import Header from "../components/shared/Header";
import Footer from "../components/shared/Footer";

export default function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-bg-neutral text-text-primary">
      <Header />
      <main className="w-full flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
