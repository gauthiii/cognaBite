import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import PriceWatcher from "./pages/PriceWatcher";
import PromoOptimizer from "./pages/PromoOptimizer";
import ReviewAnalyzer from "./pages/ReviewAnalyzer";
import GhostKitchen from "./pages/GhostKitchen";
import Orders from "./pages/Orders";
import Menu from "./pages/Menu";
import Revenue from "./pages/Revenue";
import Analytics from "./pages/Analytics";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/price-watcher" element={<PriceWatcher />} />
          <Route path="/promo-optimizer" element={<PromoOptimizer />} />
          <Route path="/review-analyzer" element={<ReviewAnalyzer />} />
          <Route path="/ghost-kitchen" element={<GhostKitchen />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/revenue" element={<Revenue />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
