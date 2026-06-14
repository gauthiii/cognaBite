import { Link } from "react-router-dom";
import { Radar, Percent, MessageSquareText, Store, type LucideIcon } from "lucide-react";
import type { AgentStat } from "../types";
import { StatDelta } from "./ui";
import { cx } from "../lib/utils";

const icons: Record<string, LucideIcon> = { radar: Radar, percent: Percent, message: MessageSquareText, store: Store };

export function KpiCard({ label, value, delta, icon: Icon, hint }: { label: string; value: string; delta?: number; icon: LucideIcon; hint?: string }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent-600/10 text-accent-600 dark:text-accent-400">
          <Icon size={20} />
        </div>
        {delta !== undefined && <StatDelta value={delta} />}
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight">{value}</p>
      <p className="text-sm text-ink-soft">{label}</p>
      {hint && <p className="mt-1 text-xs text-ink-mute">{hint}</p>}
    </div>
  );
}

export function AgentCard({ a }: { a: AgentStat }) {
  const Icon = icons[a.icon];
  return (
    <Link to={a.route} className="card p-5 hover:shadow-pop transition-shadow group">
      <div className="flex items-center justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-xl text-white" style={{ background: a.accent }}>
          <Icon size={22} />
        </div>
        <span className="chip bg-amber-500/12 text-amber-600 dark:text-amber-400">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulseDot" /> Active
        </span>
      </div>
      <h3 className="mt-4 font-semibold group-hover:text-accent-600 transition-colors">{a.name}</h3>
      <p className="text-xs text-ink-mute">{a.tagline}</p>
      <div className="mt-4 flex items-end justify-between border-t border-line pt-3">
        <div>
          <p className="text-xl font-bold">{a.metric}</p>
          <p className="text-[11px] text-ink-mute">{a.metricLabel}</p>
        </div>
        <p className="text-[11px] text-ink-soft">{a.actionsToday} actions today</p>
      </div>
    </Link>
  );
}

export function SectionCard({ title, action, children, className }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={cx("card p-5", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  );
}
