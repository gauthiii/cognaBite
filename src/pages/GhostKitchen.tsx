import { useState } from "react";
import { Store, Plus, Boxes, TrendingUp, Rocket } from "lucide-react";
import { KpiCard, SectionCard } from "../components/cards";
import { PageHeader, Badge, Modal } from "../components/ui";
import { ghostBrands, menu } from "../data/mock";
import { inrCompact, inr } from "../lib/utils";

export default function GhostKitchen() {
  const [open, setOpen] = useState(false);
  const active = ghostBrands.filter((b) => b.status !== "Draft").length;

  return (
    <>
      <PageHeader title="Ghost Kitchen Deployer" subtitle="Serverless multi-tenant sub-brands from one kitchen — zero extra subscriptions"
        action={<button className="btn-primary" onClick={() => setOpen(true)}><Plus size={16} /> Launch new brand</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Active virtual brands" value={String(active)} delta={50} icon={Store} />
        <KpiCard label="Combined revenue (mo)" value={inrCompact(1356000)} delta={14.8} icon={TrendingUp} />
        <KpiCard label="Shared inventory items" value="34" delta={0} icon={Boxes} hint="no extra stock" />
        <KpiCard label="Subscription saved" value={inrCompact(72000)} delta={0} icon={Rocket} hint="vs separate SaaS/brand" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {ghostBrands.map((b) => (
          <div key={b.id} className="card overflow-hidden group">
            <div className="relative h-32 overflow-hidden">
              <img src={b.image} alt={b.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute top-2 right-2">
                <Badge tone={b.status === "Active" ? "green" : b.status === "Scaling" ? "blue" : "gray"}>{b.status}</Badge>
              </div>
            </div>
            <div className="p-4">
              <p className="font-semibold">{b.name}</p>
              <p className="text-xs text-ink-mute">{b.cuisine}</p>
              {b.status !== "Draft" ? (
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div><p className="text-[11px] text-ink-mute">Revenue/mo</p><p className="font-semibold">{inrCompact(b.monthlyRevenue)}</p></div>
                  <div><p className="text-[11px] text-ink-mute">Orders</p><p className="font-semibold">{b.orders.toLocaleString("en-IN")}</p></div>
                  <div><p className="text-[11px] text-ink-mute">Shared items</p><p className="font-semibold">{b.sharedItems}</p></div>
                  <div><p className="text-[11px] text-ink-mute">Margin</p><p className="font-semibold text-amber-500">{b.margin}%</p></div>
                </div>
              ) : (
                <button onClick={() => setOpen(true)} className="btn-primary w-full mt-3"><Rocket size={15} /> Go live</button>
              )}
            </div>
          </div>
        ))}
      </div>

      <SectionCard title="Shared inventory mapping" action={<span className="text-xs text-ink-mute">Items reused across brands</span>}>
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm min-w-[600px]">
            <thead><tr className="text-left text-ink-mute text-xs uppercase tracking-wide">
              <th className="px-3 py-2">Base item</th><th className="px-3 py-2">Cost</th><th className="px-3 py-2">Used in brands</th><th className="px-3 py-2 text-right">Utilization</th>
            </tr></thead>
            <tbody>
              {menu.slice(0, 5).map((m, i) => (
                <tr key={m.id} className="border-t border-line">
                  <td className="px-3 py-3 font-medium">{m.name}</td>
                  <td className="px-3 py-3 text-ink-soft">{inr(m.cost)}</td>
                  <td className="px-3 py-3">{["Madras Curry House", "Wrap & Roll Co.", "Sugar Rush"].slice(0, (i % 3) + 1).map((b) => <Badge key={b} tone="teal">{b}</Badge>)}</td>
                  <td className="px-3 py-3 text-right font-semibold text-amber-500">{60 + i * 7}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <Modal open={open} onClose={() => setOpen(false)} title="Launch a new ghost brand">
        <LaunchForm onClose={() => setOpen(false)} />
      </Modal>
    </>
  );
}

function LaunchForm({ onClose }: { onClose: () => void }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onClose(); }} className="space-y-4">
      <div><label className="text-sm font-medium">Brand name</label><input className="input mt-1.5" placeholder="e.g. Chennai Biryani Express" /></div>
      <div><label className="text-sm font-medium">Cuisine</label><input className="input mt-1.5" placeholder="e.g. Biryani · Rice bowls" /></div>
      <div>
        <label className="text-sm font-medium">Reuse items from existing menu</label>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {menu.slice(0, 4).map((m) => (
            <label key={m.id} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm">
              <input type="checkbox" defaultChecked className="accent-accent-600" /> {m.name}
            </label>
          ))}
        </div>
      </div>
      <div className="rounded-xl bg-accent-600/8 border border-accent-600/20 p-3 text-xs text-ink-soft">
        ⚡ Serverless routing means this brand goes live on all channels with no additional subscription fee.
      </div>
      <button className="btn-primary w-full"><Rocket size={15} /> Deploy brand</button>
    </form>
  );
}
