import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/home/HomePage";

export default function AppRoute() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/how-it-works" element={<HomePage />} />
      <Route path="/skills" element={<HomePage />} />
      <Route path="/hours-bank" element={<HomePage />} />
      <Route path="/seasons" element={<HomePage />} />
      <Route path="/membership" element={<HomePage />} />
      <Route path="/login" element={<HomePage />} />
      <Route path="/register" element={<HomePage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}