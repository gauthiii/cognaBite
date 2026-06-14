import { useState } from "react";
import { Radar, MapPin, Check, X } from "lucide-react";
import { KpiCard, SectionCard } from "../components/cards";
import { PriceLine } from "../components/charts";
import { PageHeader, ChannelChip, Badge } from "../components/ui";
import { competitors, priceTrend } from "../data/mock";
import { inr } from "../lib/utils";

export default function PriceWatcher() {
  const [decisions, setDecisions] = useState<Record<string, "accept" | "reject">>({});

  return (
    <>
      <PageHeader title="AI Price Watcher" subtitle="Continuous hyper-local scraping within 3 km of 600040 · Anna Nagar"
        action={<span className="chip bg-amber-500/12 text-amber-600 dark:text-amber-400"><span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulseDot" /> Scanning live</span>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Outlets monitored" value="38" delta={5.2} icon={Radar} />
        <KpiCard label="Margin captured (30d)" value={inr(18400)} delta={12.1} icon={Radar} />
        <KpiCard label="Competitor stockouts" value="2 now" delta={0} icon={MapPin} hint="capture windows open" />
        <KpiCard label="Auto price changes" value="7 today" delta={9.4} icon={Radar} />
      </div>

      <SectionCard title="Your price vs market — Chicken Biryani (today)" className="mb-6"
        action={<Badge tone="teal">You're ₹20 below market avg</Badge>}>
        <PriceLine data={priceTrend} />
      </SectionCard>

      <SectionCard title="Competitor watch & AI suggestions">
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm min-w-[760px]">
            <thead>
              <tr className="text-left text-ink-mute text-xs uppercase tracking-wide">
                <th className="px-3 py-2 font-semibold">Competitor</th>
                <th className="px-3 py-2 font-semibold">Item</th>
                <th className="px-3 py-2 font-semibold">Channel</th>
                <th className="px-3 py-2 font-semibold">You</th>
                <th className="px-3 py-2 font-semibold">Them</th>
                <th className="px-3 py-2 font-semibold">Status</th>
                <th className="px-3 py-2 font-semibold">AI suggests</th>
                <th className="px-3 py-2 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c) => {
                const d = decisions[c.id];
                return (
                  <tr key={c.id} className="border-t border-line">
                    <td className="px-3 py-3">
                      <p className="font-medium">{c.name}</p>
                      <p className="text-[11px] text-ink-mute flex items-center gap-1"><MapPin size={11} /> {c.area} · {c.distanceKm} km</p>
                    </td>
                    <td className="px-3 py-3 text-ink-soft">{c.item}</td>
                    <td className="px-3 py-3"><ChannelChip channel={c.channel} size="xs" /></td>
                    <td className="px-3 py-3 font-semibold">{inr(c.yourPrice)}</td>
                    <td className="px-3 py-3">{inr(c.theirPrice)}</td>
                    <td className="px-3 py-3">{c.stockout ? <Badge tone="red">Stockout</Badge> : <Badge tone="green">In stock</Badge>}</td>
                    <td className="px-3 py-3"><span className="font-semibold text-accent-600">{inr(c.suggestion)}</span></td>
                    <td className="px-3 py-3">
                      {d ? (
                        <Badge tone={d === "accept" ? "green" : "gray"}>{d === "accept" ? "Applied" : "Dismissed"}</Badge>
                      ) : (
                        <div className="flex gap-1.5 justify-end">
                          <button onClick={() => setDecisions((p) => ({ ...p, [c.id]: "accept" }))} className="grid h-8 w-8 place-items-center rounded-lg bg-accent-600 text-white hover:bg-accent-700"><Check size={15} /></button>
                          <button onClick={() => setDecisions((p) => ({ ...p, [c.id]: "reject" }))} className="grid h-8 w-8 place-items-center rounded-lg border border-line text-ink-soft hover:bg-surface-3"><X size={15} /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </>
  );
}
