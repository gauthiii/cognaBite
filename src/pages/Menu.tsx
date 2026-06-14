import { useState } from "react";
import { UtensilsCrossed, Plus } from "lucide-react";
import { KpiCard, SectionCard } from "../components/cards";
import { PageHeader, ChannelChip, Badge, Toggle } from "../components/ui";
import { menu as seed } from "../data/mock";
import { inr } from "../lib/utils";

export default function Menu() {
  const [items, setItems] = useState(seed);
  const toggle = (id: string) => setItems((l) => l.map((m) => (m.id === id ? { ...m, available: !m.available } : m)));

  return (
    <>
      <PageHeader title="Menu Management" subtitle="Prices, margins & per-channel availability — all in ₹"
        action={<button className="btn-primary"><Plus size={16} /> Add item</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Live items" value={String(items.filter((i) => i.available).length)} delta={0} icon={UtensilsCrossed} />
        <KpiCard label="Avg margin" value="56%" delta={2.3} icon={UtensilsCrossed} />
        <KpiCard label="Best seller" value="Chicken Biryani" delta={12} icon={UtensilsCrossed} />
        <KpiCard label="Out of stock" value={String(items.filter((i) => !i.available).length)} delta={0} icon={UtensilsCrossed} />
      </div>

      <SectionCard title="Items">
        <div className="grid sm:grid-cols-2 gap-3">
          {items.map((m) => {
            const margin = Math.round(((m.price - m.cost) / m.price) * 100);
            return (
              <div key={m.id} className="flex gap-3 rounded-xl border border-line p-3">
                <img src={m.image} alt={m.name} className="h-20 w-20 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`h-3 w-3 rounded-sm border ${m.veg ? "border-green-600" : "border-red-600"} grid place-items-center`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${m.veg ? "bg-green-600" : "bg-red-600"}`} />
                    </span>
                    <p className="font-semibold truncate">{m.name}</p>
                  </div>
                  <p className="text-[11px] text-ink-mute">{m.category}</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="font-bold">{inr(m.price)}</span>
                    <Badge tone={margin > 50 ? "green" : "amber"}>{margin}% margin</Badge>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">{m.channels.map((c) => <ChannelChip key={c} channel={c} size="xs" />)}</div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <Toggle on={m.available} onClick={() => toggle(m.id)} />
                  <span className="text-[10px] text-ink-mute">{m.available ? "Available" : "Hidden"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </SectionCard>
    </>
  );
}
