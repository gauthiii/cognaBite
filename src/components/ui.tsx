import type { ReactNode } from "react";
import { channelColor } from "../data/mock";
import { cx } from "../lib/utils";

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-ink-soft mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function ChannelChip({ channel, size = "sm" }: { channel: string; size?: "sm" | "xs" }) {
  const c = channelColor[channel] ?? "#64748b";
  return (
    <span
      className={cx("chip", size === "xs" ? "px-2 py-0.5 text-[10px]" : "")}
      style={{ background: `${c}1a`, color: c }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
      {channel}
    </span>
  );
}

const toneMap: Record<string, string> = {
  green: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  red: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
  amber: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  blue: "bg-brand-500/12 text-brand-600 dark:text-brand-400",
  teal: "bg-accent-500/12 text-accent-700 dark:text-accent-400",
  gray: "bg-ink-mute/15 text-ink-soft",
  purple: "bg-purple-500/12 text-purple-600 dark:text-purple-400",
};

export function Badge({ children, tone = "gray" }: { children: ReactNode; tone?: keyof typeof toneMap }) {
  return <span className={cx("chip", toneMap[tone])}>{children}</span>;
}

export function StatDelta({ value }: { value: number }) {
  const up = value >= 0;
  return (
    <span className={cx("text-xs font-semibold", up ? "text-amber-500" : "text-rose-500")}>
      {up ? "▲" : "▼"} {Math.abs(value).toFixed(1)}%
    </span>
  );
}

export function Toggle({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cx("relative h-6 w-11 rounded-full transition-colors", on ? "bg-accent-600" : "bg-line")}
    >
      <span className={cx("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", on ? "left-[22px]" : "left-0.5")} />
    </button>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card w-full max-w-lg p-6 animate-fade-in max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-bold mb-4">{title}</h3>
        {children}
      </div>
    </div>
  );
}
