import { useState } from "react";
import { Percent, Plus, TrendingUp, Play, Pause } from "lucide-react";
import { KpiCard, SectionCard } from "../components/cards";
import { BarsChart } from "../components/charts";
import { PageHeader, ChannelChip, Badge, Modal } from "../components/ui";
import { campaigns as seed, promoTrend } from "../data/mock";
import type { Campaign } from "../types";
import { inr, pct } from "../lib/utils";

export default function PromoOptimizer() {
  const [list, setList] = useState<Campaign[]>(seed);
  const [open, setOpen] = useState(false);

  const toggle = (id: string) =>
    setList((l) => l.map((c) => (c.id === id ? { ...c, status: c.status === "Live" ? "Paused" : "Live" } : c)));

  const addPromo = (name: string, channel: any) =>
    setList((l) => [{ id: "p" + (l.length + 1), name, channel, type: "Custom", status: "Testing", spend: 0, grossRevenue: 0, netRevenue: 0, orders: 0, roi: 0, variant: "A" }, ...l]);

  return (
    <>
      <PageHeader title="Promo Optimizer" subtitle="Closed-loop A/B testing · net-of-commission profit tracking"
        action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Create promo</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Net ROI uplift" value="+22.4%" delta={22.4} icon={TrendingUp} />
        <KpiCard label="Gross revenue" value={inr(142900)} delta={11.2} icon={Percent} />
        <KpiCard label="Net after commission" value={inr(74700)} delta={8.9} icon={Percent} hint="Swiggy/Zomato fees out" />
        <KpiCard label="Auto-paused (loss)" value="1" delta={-4.1} icon={Pause} hint="saved from bleeding margin" />
      </div>

      <SectionCard title="Variant performance — incremental orders/week" className="mb-6"
        action={<div className="flex gap-3 text-xs"><span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-accent-600" />Variant A</span><span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded" style={{ background: "#f4a52b" }} />Variant B</span></div>}>
        <BarsChart data={promoTrend} keys={[{ k: "A", color: "#fb6e3b" }, { k: "B", color: "#f4a52b" }]} />
      </SectionCard>

      <SectionCard title="Campaigns">
        <div className="space-y-3">
          {list.map((c) => (
            <div key={c.id} className="rounded-xl border border-line p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-600/10 text-accent-600 font-bold text-xs">{c.variant}</span>
                  <div>
                    <p className="font-semibold text-sm">{c.name}</p>
                    <div className="flex items-center gap-2 mt-1"><ChannelChip channel={c.channel} size="xs" /><span className="text-[11px] text-ink-mute">{c.type}</span></div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge tone={c.status === "Live" ? "green" : c.status === "Testing" ? "blue" : "gray"}>{c.status}</Badge>
                  <button onClick={() => toggle(c.id)} className="btn-ghost px-3 py-2">
                    {c.status === "Live" ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Go live</>}
                  </button>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <Metric label="Orders" value={String(c.orders)} />
                <Metric label="Gross" value={inr(c.grossRevenue)} />
                <Metric label="Net (post-fee)" value={inr(c.netRevenue)} />
                <Metric label="Net ROI" value={pct(c.roi)} good={c.roi >= 0} />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <Modal open={open} onClose={() => setOpen(false)} title="Create a new promo">
        <CreateForm onSubmit={(n, ch) => { addPromo(n, ch); setOpen(false); }} />
      </Modal>
    </>
  );
}

function Metric({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <div className="rounded-lg bg-surface-3 px-3 py-2">
      <p className="text-[11px] text-ink-mute">{label}</p>
      <p className={`font-semibold ${good === false ? "text-rose-500" : good ? "text-amber-500" : ""}`}>{value}</p>
    </div>
  );
}

function CreateForm({ onSubmit }: { onSubmit: (name: string, ch: string) => void }) {
  const [name, setName] = useState("");
  const [ch, setCh] = useState("Swiggy");
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (name) onSubmit(name, ch); }} className="space-y-4">
      <div><label className="text-sm font-medium">Promo name</label><input className="input mt-1.5" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Weekend BOGO Biryani" /></div>
      <div>
        <label className="text-sm font-medium">Channel</label>
        <select className="input mt-1.5" value={ch} onChange={(e) => setCh(e.target.value)}>
          {["Swiggy", "Zomato", "ONDC", "Direct"].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="rounded-xl bg-accent-600/8 border border-accent-600/20 p-3 text-xs text-ink-soft">
        🤖 CognaBite will A/B test this against current promos and auto-pause it if net ROI drops below 0%.
      </div>
      <button className="btn-primary w-full">Launch A/B test</button>
    </form>
  );
}
