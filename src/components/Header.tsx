import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Search, Bell, Sun, Moon, ChevronDown, LogOut } from "lucide-react";
import { useTheme } from "../theme/ThemeProvider";
import { RESTAURANT, ghostBrands, alerts } from "../data/mock";

export default function Header({ onMenu }: { onMenu: () => void }) {
  const { theme, toggle } = useTheme();
  const [brand, setBrand] = useState(RESTAURANT.name);
  const [brandOpen, setBrandOpen] = useState(false);
  const highAlerts = alerts.filter((a) => a.severity === "high").length;

  return (
    <header className="sticky top-0 z-20 h-16 bg-surface-2/80 backdrop-blur border-b border-line flex items-center gap-3 px-4 lg:px-6">
      <button className="lg:hidden text-ink-soft" onClick={onMenu}><Menu size={22} /></button>

      <div className="relative">
        <button
          onClick={() => setBrandOpen((o) => !o)}
          className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-semibold hover:bg-surface-3"
        >
          {brand}
          <ChevronDown size={15} className="text-ink-mute" />
        </button>
        {brandOpen && (
          <div className="absolute mt-2 w-60 card p-2 z-30">
            {ghostBrands.map((b) => (
              <button
                key={b.id}
                onClick={() => { setBrand(b.name); setBrandOpen(false); }}
                className="w-full text-left rounded-lg px-3 py-2 text-sm hover:bg-surface-3"
              >
                {b.name}
                <span className="block text-[11px] text-ink-mute">{b.cuisine}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="hidden md:flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute" />
          <input className="input pl-9" placeholder="Search orders, items, reviews…" />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button onClick={toggle} className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink-soft hover:bg-surface-3" title="Toggle theme">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <Link to="/alerts" className="relative grid h-10 w-10 place-items-center rounded-xl border border-line text-ink-soft hover:bg-surface-3">
          <Bell size={18} />
          {highAlerts > 0 && <span className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">{highAlerts}</span>}
        </Link>
        <div className="flex items-center gap-2 pl-1">
          <img src="https://i.pravatar.cc/80?img=12" alt="" className="h-9 w-9 rounded-full border border-line" />
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-semibold">{RESTAURANT.owner}</p>
            <p className="text-[11px] text-ink-mute">Owner</p>
          </div>
        </div>
        <Link to="/" className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink-soft hover:bg-surface-3" title="Log out">
          <LogOut size={18} />
        </Link>
      </div>
    </header>
  );
}
