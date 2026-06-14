import { Wallet, TrendingUp, Percent, Download } from "lucide-react";
import { KpiCard, SectionCard } from "../components/cards";
import { BarsChart } from "../components/charts";
import { PageHeader, Badge } from "../components/ui";
import { statements, upliftSeries } from "../data/mock";
import { inr } from "../lib/utils";

export default function Revenue() {
  const totalUplift = statements.reduce((s, x) => s + x.uplift, 0);
  const totalComm = statements.reduce((s, x) => s + x.commission, 0);

  return (
    <>
      <PageHeader title="Revenue & Monetization" subtitle="Share-of-Value model — you only pay on validated uplift CognaBite generates"
        action={<button className="btn-ghost"><Download size={16} /> Export statement</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Validated uplift (4mo)" value={inr(totalUplift)} delta={21.4} icon={TrendingUp} />
        <KpiCard label="CognaBite commission" value={inr(totalComm)} delta={0} icon={Percent} hint="12% of uplift" />
        <KpiCard label="Net to you" value={inr(totalUplift - totalComm)} delta={19.8} icon={Wallet} />
        <KpiCard label="Ghost-brand tier" value="Tier 2" delta={0} icon={TrendingUp} hint="3 brands launched" />
      </div>

      <div className="card p-5 mb-6 brand-grad text-white">
        <p className="text-sm text-white/80">How the Share-of-Value model works</p>
        <div className="mt-4 grid sm:grid-cols-3 gap-4 text-center">
          <div className="rounded-xl bg-white/10 p-4"><p className="text-2xl font-bold">{inr(totalUplift)}</p><p className="text-xs text-white/80 mt-1">Revenue we provably added</p></div>
          <div className="grid place-items-center text-3xl">→</div>
          <div className="rounded-xl bg-white/10 p-4"><p className="text-2xl font-bold">{inr(totalComm)}</p><p className="text-xs text-white/80 mt-1">Our 12% share · no subscription</p></div>
        </div>
      </div>

      <SectionCard title="Uplift vs net to owner" className="mb-6">
        <BarsChart data={upliftSeries} keys={[{ k: "uplift", color: "#f4a52b" }, { k: "net", color: "#fb6e3b" }]} />
      </SectionCard>

      <SectionCard title="Monthly statements">
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm min-w-[560px]">
            <thead><tr className="text-left text-ink-mute text-xs uppercase tracking-wide">
              <th className="px-3 py-2">Month</th><th className="px-3 py-2">Validated uplift</th><th className="px-3 py-2">Commission (12%)</th><th className="px-3 py-2">Net to you</th><th className="px-3 py-2 text-right">Status</th>
            </tr></thead>
            <tbody>
              {statements.map((s, i) => (
                <tr key={s.month} className="border-t border-line">
                  <td className="px-3 py-3 font-medium">{s.month}</td>
                  <td className="px-3 py-3">{inr(s.uplift)}</td>
                  <td className="px-3 py-3 text-ink-soft">{inr(s.commission)}</td>
                  <td className="px-3 py-3 font-semibold text-amber-500">{inr(s.net)}</td>
                  <td className="px-3 py-3 text-right"><Badge tone={i === statements.length - 1 ? "amber" : "green"}>{i === statements.length - 1 ? "Pending" : "Paid"}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </>
  );
}
