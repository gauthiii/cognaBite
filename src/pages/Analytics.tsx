import { BarChart3, Clock, TrendingUp, Users } from "lucide-react";
import { KpiCard, SectionCard } from "../components/cards";
import { RevenueArea, DonutChart } from "../components/charts";
import { PageHeader } from "../components/ui";
import { revenueSeries, channelMix, peakHeat } from "../data/mock";
import { cx } from "../lib/utils";

const days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const heatColor = (v: number) => {
  const a = Math.min(v / 90, 1);
  return `rgba(251,110,59,${0.12 + a * 0.8})`;
};

export default function Analytics() {
  return (
    <>
      <PageHeader title="Analytics" subtitle="Cross-agent insights across channels, brands & time" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total revenue (7d)" value="₹4.29L" delta={18.4} icon={TrendingUp} />
        <KpiCard label="Repeat customers" value="38%" delta={5.1} icon={Users} />
        <KpiCard label="Peak hour" value="8–9 PM" delta={0} icon={Clock} hint="Sat highest" />
        <KpiCard label="AI actions (30d)" value="412" delta={22} icon={BarChart3} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <SectionCard title="Revenue trend" className="lg:col-span-2"><RevenueArea data={revenueSeries} /></SectionCard>
        <SectionCard title="Channel mix">
          <DonutChart data={channelMix} />
          <div className="mt-3 space-y-1.5">
            {channelMix.map((c) => (
              <div key={c.name} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />{c.name}
                <span className="ml-auto font-semibold">{c.value}%</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Demand heatmap — orders by hour & day">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead><tr className="text-ink-mute text-xs">
              <th className="px-2 py-1 text-left"></th>
              {days.map((d) => <th key={d} className="px-2 py-1 uppercase">{d}</th>)}
            </tr></thead>
            <tbody>
              {peakHeat.map((row) => (
                <tr key={row.hour}>
                  <td className="px-2 py-1 text-ink-soft font-medium">{row.hour}</td>
                  {days.map((d) => (
                    <td key={d} className="px-1 py-1">
                      <div className={cx("h-9 rounded-lg grid place-items-center text-xs font-semibold")} style={{ background: heatColor((row as any)[d]) }}>
                        {(row as any)[d]}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </>
  );
}
