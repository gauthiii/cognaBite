import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Radar, Percent, MessageSquareText, Store } from "lucide-react";
import { useTheme } from "../theme/ThemeProvider";
import { Sun, Moon } from "lucide-react";

const features = [
  { icon: Radar, t: "Watches competitors", d: "Hyper-local Swiggy & Zomato price scraping" },
  { icon: Percent, t: "Optimizes promos", d: "A/B tests net-of-commission profit" },
  { icon: MessageSquareText, t: "Reads every review", d: "Instant kitchen alerts via LLMs" },
  { icon: Store, t: "Launches ghost brands", d: "Serverless sub-brands, zero extra subs" },
];

export default function Login() {
  const nav = useNavigate();
  const { theme, toggle } = useTheme();
  const [email, setEmail] = useState("owner@madrascurry.in");

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 text-white overflow-hidden brand-grad-hero">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=1200&q=70)", backgroundSize: "cover" }} />
        <div className="relative flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 backdrop-blur"><Sparkles size={20} /></div>
          <span className="text-xl font-extrabold tracking-tight">CognaBite AI</span>
        </div>
        <div className="relative">
          <h1 className="text-4xl font-extrabold leading-tight">The Smart Brain for your kitchen.</h1>
          <p className="mt-3 text-white/80 max-w-md">A cognitive AI layer on top of Swiggy, Zomato & ONDC — protecting margins and growing revenue across Chennai.</p>
          <div className="mt-8 grid grid-cols-2 gap-4 max-w-lg">
            {features.map((f) => (
              <div key={f.t} className="rounded-2xl bg-white/10 backdrop-blur p-4 border border-white/10">
                <f.icon size={20} />
                <p className="mt-2 font-semibold text-sm">{f.t}</p>
                <p className="text-xs text-white/70">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-white/60">Confidential · B2B Cognitive AI for Multi-Channel Restaurant Operations</p>
      </div>

      {/* Form */}
      <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 relative">
        <button onClick={toggle} className="absolute top-6 right-6 grid h-10 w-10 place-items-center rounded-xl border border-line text-ink-soft hover:bg-surface-3">
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="grid h-10 w-10 place-items-center rounded-xl brand-grad text-white"><Sparkles size={20} /></div>
          <span className="text-xl font-extrabold">CognaBite AI</span>
        </div>
        <h2 className="text-2xl font-bold">Welcome back</h2>
        <p className="text-sm text-ink-soft mt-1">Sign in to your operator dashboard.</p>

        <form className="mt-8 space-y-4 max-w-sm" onSubmit={(e) => { e.preventDefault(); nav("/dashboard"); }}>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input className="input mt-1.5" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <input className="input mt-1.5" type="password" defaultValue="cognabite" />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-ink-soft"><input type="checkbox" defaultChecked className="accent-accent-600" /> Remember me</label>
            <a className="text-accent-600 font-medium" href="#">Forgot password?</a>
          </div>
          <button className="btn-primary w-full">Sign in</button>
          <Link to="/onboarding" className="btn-ghost w-full">Set up a new restaurant</Link>
        </form>
        <p className="mt-8 text-xs text-ink-mute max-w-sm">By continuing you agree to CognaBite's performance-aligned terms — you only pay a share of validated revenue uplift.</p>
      </div>
    </div>
  );
}
