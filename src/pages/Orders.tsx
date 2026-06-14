import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { KpiCard, SectionCard } from "../components/cards";
import { PageHeader, ChannelChip, Badge } from "../components/ui";
import { orders } from "../data/mock";
import { inr, timeAgo, cx } from "../lib/utils";

const channels = ["All", "Swiggy", "Zomato", "ONDC", "Direct"];
const statusTone: Record<string, any> = { New: "blue", Preparing: "amber", "Out for delivery": "purple", Delivered: "green", Cancelled: "red" };

export default function Orders() {
  const [filter, setFilter] = useState("All");
  const list = orders.filter((o) => filter === "All" || o.channel === filter);

  return (
    <>
      <PageHeader title="Orders" subtitle="Unified multi-channel order stream across all brands" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Orders today" value="312" delta={9.2} icon={ShoppingBag} />
        <KpiCard label="Revenue today" value={inr(184600)} delta={14.1} icon={ShoppingBag} />
        <KpiCard label="Avg order value" value={inr(592)} delta={4.6} icon={ShoppingBag} />
        <KpiCard label="Cancellation rate" value="2.1%" delta={-1.2} icon={ShoppingBag} />
      </div>

      <SectionCard title="All orders" action={
        <div className="flex gap-1.5 flex-wrap">
          {channels.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={cx("chip", filter === c ? "bg-accent-600 text-white" : "bg-surface-3 text-ink-soft")}>{c}</button>
          ))}
        </div>
      }>
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm min-w-[720px]">
            <thead><tr className="text-left text-ink-mute text-xs uppercase tracking-wide">
              <th className="px-3 py-2">Order</th><th className="px-3 py-2">Customer</th><th className="px-3 py-2">Brand</th><th className="px-3 py-2">Channel</th><th className="px-3 py-2">Items</th><th className="px-3 py-2">Total</th><th className="px-3 py-2">Status</th><th className="px-3 py-2 text-right">Time</th>
            </tr></thead>
            <tbody>
              {list.map((o) => (
                <tr key={o.id} className="border-t border-line hover:bg-surface-3">
                  <td className="px-3 py-3 font-medium">{o.id}</td>
                  <td className="px-3 py-3">{o.customer}</td>
                  <td className="px-3 py-3 text-ink-soft">{o.brand}</td>
                  <td className="px-3 py-3"><ChannelChip channel={o.channel} size="xs" /></td>
                  <td className="px-3 py-3 text-ink-soft">{o.items}</td>
                  <td className="px-3 py-3 font-semibold">{inr(o.total)}</td>
                  <td className="px-3 py-3"><Badge tone={statusTone[o.status]}>{o.status}</Badge></td>
                  <td className="px-3 py-3 text-right text-ink-mute text-xs">{timeAgo(o.minsAgo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </>
  );
}
