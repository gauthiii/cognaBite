import { useState } from "react";
import { Sun, Moon } from "lucide-react";
import { SectionCard } from "../components/cards";
import { PageHeader, ChannelChip, Badge, Toggle } from "../components/ui";
import { useTheme } from "../theme/ThemeProvider";
import { RESTAURANT } from "../data/mock";
import { cx } from "../lib/utils";

const tabs = ["Profile", "Channels", "Agents", "Appearance", "Billing"];

export default function Settings() {
  const [tab, setTab] = useState("Profile");
  const { theme, setTheme } = useTheme();
  const [channels, setChannels] = useState<Record<string, boolean>>({ Swiggy: true, Zomato: true, ONDC: false, Direct: true });
  const [agents, setAgents] = useState<Record<string, boolean>>({ "AI Price Watcher": true, "Promo Optimizer": true, "Review Analyzer": true, "Ghost Kitchen Deployer": true });

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your account, channels and agents" />

      <div className="flex gap-1.5 mb-6 overflow-x-auto">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={cx("chip whitespace-nowrap", tab === t ? "bg-accent-600 text-white" : "bg-surface-3 text-ink-soft")}>{t}</button>
        ))}
      </div>

      {tab === "Profile" && (
        <SectionCard title="Restaurant profile">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Restaurant name" value={RESTAURANT.name} />
            <Field label="Owner" value={RESTAURANT.owner} />
            <Field label="Area" value={RESTAURANT.area} />
            <Field label="Pincode" value={RESTAURANT.pincode} />
            <Field label="Email" value="owner@madrascurry.in" />
            <Field label="Phone" value="+91 98400 12345" />
          </div>
          <button className="btn-primary mt-5">Save changes</button>
        </SectionCard>
      )}

      {tab === "Channels" && (
        <SectionCard title="Connected channels">
          <div className="space-y-3">
            {Object.keys(channels).map((c) => (
              <div key={c} className="flex items-center justify-between rounded-xl border border-line p-4">
                <div className="flex items-center gap-3"><ChannelChip channel={c} />{channels[c] && <Badge tone="green">Connected</Badge>}</div>
                <Toggle on={channels[c]} onClick={() => setChannels((p) => ({ ...p, [c]: !p[c] }))} />
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {tab === "Agents" && (
        <SectionCard title="Agent configuration">
          <div className="space-y-3">
            {Object.keys(agents).map((a) => (
              <div key={a} className="flex items-center justify-between rounded-xl border border-line p-4">
                <div><p className="font-semibold text-sm">{a}</p><p className="text-xs text-ink-mute">Autonomous · runs 24/7</p></div>
                <Toggle on={agents[a]} onClick={() => setAgents((p) => ({ ...p, [a]: !p[a] }))} />
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {tab === "Appearance" && (
        <SectionCard title="Theme">
          <div className="grid sm:grid-cols-2 gap-4">
            {(["light", "dark"] as const).map((t) => (
              <button key={t} onClick={() => setTheme(t)}
                className={cx("rounded-2xl border-2 p-5 text-left", theme === t ? "border-accent-600" : "border-line")}>
                <div className="flex items-center gap-2 mb-3">{t === "light" ? <Sun size={18} /> : <Moon size={18} />}<span className="font-semibold capitalize">{t}</span>{theme === t && <Badge tone="teal">Active</Badge>}</div>
                <div className={cx("h-20 rounded-xl border", t === "light" ? "bg-slate-100 border-slate-200" : "bg-slate-900 border-slate-700")}>
                  <div className="flex gap-1 p-2">
                    <span className={cx("h-3 w-3 rounded-full", t === "light" ? "bg-slate-300" : "bg-slate-600")} />
                    <span className="h-3 w-12 rounded-full bg-accent-500" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </SectionCard>
      )}

      {tab === "Billing" && (
        <SectionCard title="Plan & billing">
          <div className="rounded-2xl brand-grad text-white p-5">
            <p className="text-sm text-white/80">Current plan</p>
            <p className="text-xl font-bold mt-1">{RESTAURANT.plan}</p>
            <p className="text-xs text-white/80 mt-2">No subscription fee — you only pay a share of validated revenue uplift.</p>
          </div>
          <div className="mt-4 grid sm:grid-cols-3 gap-3 text-center">
            <Stat label="This month uplift" value="₹2.74L" />
            <Stat label="Commission due" value="₹32,880" />
            <Stat label="Next invoice" value="01 Jul 2026" />
          </div>
        </SectionCard>
      )}
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return <div><label className="text-sm font-medium">{label}</label><input className="input mt-1.5" defaultValue={value} /></div>;
}
function Stat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-surface-3 p-4"><p className="text-xs text-ink-mute">{label}</p><p className="font-bold text-lg mt-0.5">{value}</p></div>;
}
