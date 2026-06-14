import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Radar, Percent, MessageSquareText, Store, ShoppingBag,
  UtensilsCrossed, Wallet, BarChart3, Settings, Bell, X, Sparkles,
} from "lucide-react";
import { cx } from "../lib/utils";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { group: "AI Agents" },
  { to: "/price-watcher", label: "Price Watcher", icon: Radar },
  { to: "/promo-optimizer", label: "Promo Optimizer", icon: Percent },
  { to: "/review-analyzer", label: "Review Analyzer", icon: MessageSquareText },
  { to: "/ghost-kitchen", label: "Ghost Kitchen", icon: Store },
  { group: "Operations" },
  { to: "/orders", label: "Orders", icon: ShoppingBag },
  { to: "/menu", label: "Menu", icon: UtensilsCrossed },
  { to: "/revenue", label: "Revenue", icon: Wallet },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { group: "Account" },
  { to: "/alerts", label: "Alerts", icon: Bell },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={onClose} />}
      <aside
        className={cx(
          "fixed z-40 top-0 left-0 h-full w-64 bg-surface-2 border-r border-line flex flex-col transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-line">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl brand-grad text-white">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="font-extrabold tracking-tight leading-none">CognaBite</p>
              <p className="text-[10px] text-ink-mute tracking-wide">AI · Chennai</p>
            </div>
          </div>
          <button className="lg:hidden text-ink-soft" onClick={onClose}><X size={20} /></button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {nav.map((n, i) =>
            "group" in n ? (
              <p key={i} className="px-3 pt-4 pb-1 text-[10px] font-bold uppercase tracking-wider text-ink-mute">{n.group}</p>
            ) : (
              <NavLink
                key={n.to}
                to={n.to!}
                onClick={onClose}
                className={({ isActive }) => cx("nav-link", isActive && "nav-link-active")}
              >
                <n.icon size={18} /> {n.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="m-3 rounded-2xl brand-grad p-4 text-white">
          <p className="text-sm font-semibold">Share-of-Value plan</p>
          <p className="text-xs text-white/80 mt-1">You only pay on validated uplift. No subscription.</p>
          <p className="mt-3 text-2xl font-bold">₹2.4L<span className="text-sm font-medium text-white/80"> saved</span></p>
        </div>
      </aside>
    </>
  );
}
