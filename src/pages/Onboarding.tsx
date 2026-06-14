import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Sparkles, Radar, Percent, MessageSquareText, Store } from "lucide-react";
import { Toggle } from "../components/ui";
import { ChannelChip } from "../components/ui";
import { cx } from "../lib/utils";

const steps = ["Connect channels", "Location & scope", "Enable agents", "Review"];
const channels = ["Swiggy", "Zomato", "ONDC", "Direct"] as const;
const agentList = [
  { icon: Radar, name: "AI Price Watcher", d: "Monitor competitor prices & stockouts" },
  { icon: Percent, name: "Promo Optimizer", d: "A/B test promos for net profit" },
  { icon: MessageSquareText, name: "Review Analyzer", d: "Real-time review sentiment & alerts" },
  { icon: Store, name: "Ghost Kitchen Deployer", d: "Launch serverless sub-brands" },
];

export default function Onboarding() {
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [conn, setConn] = useState<Record<string, boolean>>({ Swiggy: true, Zomato: true, ONDC: false, Direct: true });
  const [agents, setAgents] = useState([true, true, true, false]);
  const [radius, setRadius] = useState(3);

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10">
      <div className="flex items-center gap-2 mb-8">
        <div className="grid h-10 w-10 place-items-center rounded-xl brand-grad text-white"><Sparkles size={20} /></div>
        <span className="text-xl font-extrabold">CognaBite AI</span>
      </div>

      <div className="w-full max-w-2xl">
        {/* Stepper */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div className={cx("grid h-9 w-9 place-items-center rounded-full text-sm font-bold border-2",
                  i < step ? "bg-accent-600 border-accent-600 text-white" : i === step ? "border-accent-600 text-accent-600" : "border-line text-ink-mute")}>
                  {i < step ? <Check size={16} /> : i + 1}
                </div>
                <span className="mt-1.5 text-[11px] text-ink-soft hidden sm:block">{s}</span>
              </div>
              {i < steps.length - 1 && <div className={cx("h-0.5 flex-1 mx-2", i < step ? "bg-accent-600" : "bg-line")} />}
            </div>
          ))}
        </div>

        <div className="card p-6">
          {step === 0 && (
            <>
              <h2 className="text-xl font-bold">Connect your order channels</h2>
              <p className="text-sm text-ink-soft mt-1">CognaBite injects intelligence on top — no need to replace anything.</p>
              <div className="mt-6 space-y-3">
                {channels.map((c) => (
                  <div key={c} className="flex items-center justify-between rounded-xl border border-line p-4">
                    <ChannelChip channel={c} />
                    <Toggle on={conn[c]} onClick={() => setConn((p) => ({ ...p, [c]: !p[c] }))} />
                  </div>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h2 className="text-xl font-bold">Location & scraping scope</h2>
              <p className="text-sm text-ink-soft mt-1">Set your outlet and how wide the Price Watcher scans.</p>
              <div className="mt-6 space-y-4">
                <div><label className="text-sm font-medium">Restaurant name</label><input className="input mt-1.5" defaultValue="Madras Curry House" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm font-medium">Area</label><input className="input mt-1.5" defaultValue="Anna Nagar, Chennai" /></div>
                  <div><label className="text-sm font-medium">Pincode</label><input className="input mt-1.5" defaultValue="600040" /></div>
                </div>
                <div>
                  <label className="text-sm font-medium flex justify-between">Competitor scan radius <span className="text-accent-600 font-bold">{radius} km</span></label>
                  <input type="range" min={1} max={10} value={radius} onChange={(e) => setRadius(+e.target.value)} className="w-full mt-2 accent-accent-600" />
                </div>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="text-xl font-bold">Enable your AI agents</h2>
              <p className="text-sm text-ink-soft mt-1">Turn on the autonomous agents you want working for you.</p>
              <div className="mt-6 space-y-3">
                {agentList.map((a, i) => (
                  <div key={a.name} className="flex items-center justify-between rounded-xl border border-line p-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent-600/10 text-accent-600"><a.icon size={20} /></div>
                      <div><p className="font-semibold text-sm">{a.name}</p><p className="text-xs text-ink-mute">{a.d}</p></div>
                    </div>
                    <Toggle on={agents[i]} onClick={() => setAgents((p) => p.map((v, j) => (j === i ? !v : v)))} />
                  </div>
                ))}
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h2 className="text-xl font-bold">Review & go live</h2>
              <p className="text-sm text-ink-soft mt-1">Everything's ready. Your Smart Brain starts learning immediately.</p>
              <div className="mt-6 space-y-3 text-sm">
                <Row label="Connected channels" value={channels.filter((c) => conn[c]).join(", ")} />
                <Row label="Scan radius" value={`${radius} km around 600040`} />
                <Row label="Active agents" value={`${agents.filter(Boolean).length} of 4 enabled`} />
                <Row label="Plan" value="Share-of-Value · 12% of validated uplift" />
              </div>
            </>
          )}

          <div className="mt-8 flex justify-between">
            <button className="btn-ghost" onClick={() => (step === 0 ? nav("/") : setStep((s) => s - 1))}>Back</button>
            {step < steps.length - 1
              ? <button className="btn-primary" onClick={() => setStep((s) => s + 1)}>Continue</button>
              : <button className="btn-primary" onClick={() => nav("/dashboard")}>Launch dashboard</button>}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between rounded-xl bg-surface-3 px-4 py-3">
      <span className="text-ink-soft">{label}</span>
      <span className="font-semibold text-right">{value}</span>
    </div>
  );
}
