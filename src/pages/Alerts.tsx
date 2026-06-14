import { useState } from "react";
import { Bell, Check } from "lucide-react";
import { SectionCard } from "../components/cards";
import { PageHeader, Badge } from "../components/ui";
import { alerts as seed } from "../data/mock";
import { timeAgo, cx } from "../lib/utils";

const filters = ["All", "High", "Medium", "Low"];

export default function Alerts() {
  const [filter, setFilter] = useState("All");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const list = seed.filter((a) => filter === "All" || a.severity === filter.toLowerCase());

  return (
    <>
      <PageHeader title="Alerts" subtitle="Everything your agents flagged — resolve from one place"
        action={<button className="btn-ghost" onClick={() => setDone(Object.fromEntries(seed.map((a) => [a.id, true])))}><Check size={16} /> Mark all read</button>} />

      <div className="flex gap-1.5 mb-4">
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={cx("chip", filter === f ? "bg-accent-600 text-white" : "bg-surface-3 text-ink-soft")}>{f}</button>
        ))}
      </div>

      <SectionCard title={`${list.length} alerts`}>
        <div className="space-y-3">
          {list.map((a) => (
            <div key={a.id} className={cx("flex gap-3 rounded-xl border p-4", done[a.id] ? "border-line opacity-50" : "border-line")}>
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                style={{ background: a.severity === "high" ? "#f43f5e1a" : a.severity === "medium" ? "#f59e0b1a" : "#94a3b81a", color: a.severity === "high" ? "#f43f5e" : a.severity === "medium" ? "#f59e0b" : "#94a3b8" }}>
                <Bell size={18} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-sm">{a.title}</p>
                  <span className="text-[11px] text-ink-mute shrink-0">{timeAgo(a.minsAgo)}</span>
                </div>
                <p className="text-sm text-ink-soft mt-0.5">{a.detail}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge tone={a.severity === "high" ? "red" : a.severity === "medium" ? "amber" : "gray"}>{a.severity}</Badge>
                  <span className="text-[11px] text-ink-mute">{a.agent}</span>
                  {!done[a.id] && <button onClick={() => setDone((p) => ({ ...p, [a.id]: true }))} className="ml-auto text-xs text-accent-600 font-medium">Resolve</button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </>
  );
}
