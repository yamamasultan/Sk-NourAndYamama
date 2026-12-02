import { Link } from "react-router-dom";
import logo from "../../../assets/logo.svg";

export default function HeaderLogo() {
  return (
    <Link
      to="/"
      aria-label="SKILLINK - الصفحة الرئيسية"
      className="inline-flex shrink-0 items-center justify-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue"
    >
      <img
        src={logo}
        alt="SKILLINK"
        className="h-12 w-auto object-contain"
      />
    </Link>
  );
}