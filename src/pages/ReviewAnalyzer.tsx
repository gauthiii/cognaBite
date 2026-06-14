import { AlertTriangle, Star, ThumbsUp, MessageSquareText, Flame } from "lucide-react";
import { KpiCard, SectionCard } from "../components/cards";
import { SentimentArea } from "../components/charts";
import { PageHeader, ChannelChip, Badge } from "../components/ui";
import { reviews, sentimentTrend } from "../data/mock";
import { timeAgo, cx } from "../lib/utils";

const themeBreak = [
  { label: "Taste & quality", pos: 82, color: "#f59e0b" },
  { label: "Packaging / spill", pos: 41, color: "#f43f5e" },
  { label: "Temperature", pos: 38, color: "#f59e0b" },
  { label: "Delivery time", pos: 64, color: "#2563eb" },
  { label: "Portion / value", pos: 71, color: "#fb6e3b" },
];

export default function ReviewAnalyzer() {
  const priority = reviews.filter((r) => r.priority);

  return (
    <>
      <PageHeader title="Review Analyzer" subtitle="LLM sentiment parsing in near real-time — kitchen alerts before the error chain spreads"
        action={<span className="chip bg-amber-500/12 text-amber-600 dark:text-amber-400"><span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulseDot" /> Parsing live</span>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Avg rating (7d)" value="4.3 ★" delta={3.1} icon={Star} />
        <KpiCard label="Positive sentiment" value="71%" delta={6.4} icon={ThumbsUp} />
        <KpiCard label="Reviews parsed today" value="146" delta={11} icon={MessageSquareText} />
        <KpiCard label="Kitchen alerts" value="2 high" delta={-12} icon={AlertTriangle} hint="real-time errors" />
      </div>

      {/* Priority kitchen alerts */}
      <div className="card border-rose-500/30 bg-rose-500/5 p-5 mb-6">
        <div className="flex items-center gap-2 mb-3 text-rose-600 dark:text-rose-400">
          <Flame size={18} /><h3 className="font-bold">High-priority kitchen alerts</h3>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {priority.map((r) => (
            <div key={r.id} className="rounded-xl bg-surface-2 border border-rose-500/20 p-4">
              <div className="flex items-center justify-between">
                <ChannelChip channel={r.channel} size="xs" />
                <span className="text-[11px] text-ink-mute">{timeAgo(r.minsAgo)}</span>
              </div>
              <p className="mt-2 text-sm">"{r.text}"</p>
              <div className="mt-2 flex gap-1.5">{r.tags.map((t) => <Badge key={t} tone="red">{t}</Badge>)}</div>
              <button className="btn-primary w-full mt-3 bg-rose-600 hover:bg-rose-700">Push to kitchen display</button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-6">
        <SectionCard title="Sentiment over time" className="lg:col-span-2">
          <SentimentArea data={sentimentTrend} />
        </SectionCard>
        <SectionCard title="Theme breakdown (positive %)">
          <div className="space-y-4 mt-1">
            {themeBreak.map((t) => (
              <div key={t.label}>
                <div className="flex justify-between text-sm mb-1"><span className="text-ink-soft">{t.label}</span><span className="font-semibold">{t.pos}%</span></div>
                <div className="h-2 rounded-full bg-surface-3 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${t.pos}%`, background: t.color }} /></div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Live review feed">
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r.id} className="flex gap-3 rounded-xl border border-line p-4">
              <div className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-full font-semibold text-sm",
                r.sentiment === "positive" ? "bg-amber-500/12 text-amber-600" : r.sentiment === "negative" ? "bg-rose-500/12 text-rose-600" : "bg-amber-500/15 text-amber-600")}>
                {r.author[0]}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sm">{r.author}</span>
                  <ChannelChip channel={r.channel} size="xs" />
                  <span className="text-amber-500 text-xs">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                  <span className="text-[11px] text-ink-mute ml-auto">{timeAgo(r.minsAgo)}</span>
                </div>
                <p className="text-sm text-ink-soft mt-1">{r.text}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Badge tone={r.sentiment === "positive" ? "green" : r.sentiment === "negative" ? "red" : "amber"}>{r.sentiment}</Badge>
                  {r.tags.map((t) => <Badge key={t} tone="gray">{t}</Badge>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </>
  );
}
