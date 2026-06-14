import { Link } from "react-router-dom";
import { TrendingUp, Wallet, Megaphone, AlertTriangle, ArrowRight } from "lucide-react";
import { KpiCard, AgentCard, SectionCard } from "../components/cards";
import { RevenueArea, DonutChart } from "../components/charts";
import { ChannelChip, Badge, PageHeader } from "../components/ui";
import { agents, revenueSeries, channelMix, alerts, orders, RESTAURANT } from "../data/mock";
import { inr, timeAgo } from "../lib/utils";

export default function Dashboard() {
  return (
    <>
      <PageHeader
        title={`Good evening, ${RESTAURANT.owner.split(" ")[0]} 👋`}
        subtitle={`${RESTAURANT.name} · ${RESTAURANT.area}`}
        action={<Link to="/revenue" className="btn-primary">View revenue impact <ArrowRight size={16} /></Link>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Revenue (7d)" value={inr(429600)} delta={18.4} icon={Wallet} hint="vs baseline w/o AI" />
        <KpiCard label="Margin captured" value={inr(18400)} delta={12.1} icon={TrendingUp} hint="Price Watcher · 30d" />
        <KpiCard label="Active promos" value="4 live" delta={22.4} icon={Megaphone} hint="net ROI positive" />
        <KpiCard label="Open alerts" value="2 high" delta={-8} icon={AlertTriangle} hint="needs kitchen action" />
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <SectionCard title="Revenue uplift with CognaBite" className="lg:col-span-2"
          action={<Badge tone="teal">+18.4% this week</Badge>}>
          <RevenueArea data={revenueSeries} />
        </SectionCard>
        <SectionCard title="Channel mix">
          <DonutChart data={channelMix} />
          <div className="mt-3 grid grid-cols-2 gap-2">
            {channelMix.map((c) => (
              <div key={c.name} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                <span className="text-ink-soft">{c.name}</span>
                <span className="ml-auto font-semibold">{c.value}%</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <h2 className="font-semibold mb-3">Your AI agents</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {agents.map((a) => <AgentCard key={a.id} a={a} />)}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <SectionCard title="Live alert feed" action={<Link to="/alerts" className="text-sm text-accent-600 font-medium">View all</Link>}>
          <div className="space-y-3">
            {alerts.slice(0, 4).map((a) => (
              <div key={a.id} className="flex gap-3">
                <div className="mt-1 h-2 w-2 rounded-full shrink-0" style={{ background: a.severity === "high" ? "#f43f5e" : a.severity === "medium" ? "#f59e0b" : "#94a3b8" }} />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{a.title}</p>
                    <span className="text-[11px] text-ink-mute shrink-0">{timeAgo(a.minsAgo)}</span>
                  </div>
                  <p className="text-xs text-ink-soft">{a.detail}</p>
                  <span className="text-[10px] text-ink-mute">{a.agent}</span>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Recent orders" action={<Link to="/orders" className="text-sm text-accent-600 font-medium">View all</Link>}>
          <div className="space-y-2">
            {orders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between rounded-xl hover:bg-surface-3 px-2 py-2">
                <div className="flex items-center gap-3">
                  <ChannelChip channel={o.channel} size="xs" />
                  <div>
                    <p className="text-sm font-medium">{o.customer}</p>
                    <p className="text-[11px] text-ink-mute">{o.id} · {timeAgo(o.minsAgo)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{inr(o.total)}</p>
                  <Badge tone={o.status === "Delivered" ? "green" : o.status === "Cancelled" ? "red" : "blue"}>{o.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </>
  );
}
