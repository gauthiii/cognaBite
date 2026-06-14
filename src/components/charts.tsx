import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { useTheme } from "../theme/ThemeProvider";

function useAxis() {
  const { theme } = useTheme();
  const grid = theme === "dark" ? "#26324480" : "#e2e8f0";
  const text = theme === "dark" ? "#6e7c94" : "#94a3b8";
  return { grid, text };
}

const tip = {
  contentStyle: {
    borderRadius: 12,
    border: "1px solid rgb(var(--line))",
    background: "rgb(var(--surface-2))",
    color: "rgb(var(--ink))",
    fontSize: 12,
    boxShadow: "0 10px 30px rgb(0 0 0 / 0.12)",
  },
  labelStyle: { color: "rgb(var(--ink-soft))" },
};

export function RevenueArea({ data }: { data: any[] }) {
  const { grid, text } = useAxis();
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ left: -10, right: 8, top: 8 }}>
        <defs>
          <linearGradient id="gAI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb6e3b" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#fb6e3b" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gBase" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#94a3b8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
        <XAxis dataKey="day" stroke={text} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={text} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
        <Tooltip {...tip} formatter={(v: any) => `₹${v.toLocaleString("en-IN")}`} />
        <Area type="monotone" dataKey="baseline" stroke="#94a3b8" strokeWidth={2} fill="url(#gBase)" name="Baseline" />
        <Area type="monotone" dataKey="withAI" stroke="#fb6e3b" strokeWidth={2.5} fill="url(#gAI)" name="With CognaBite" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function DonutChart({ data }: { data: { name: string; value: number; color: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={data} dataKey="value" innerRadius={58} outerRadius={88} paddingAngle={3} stroke="none">
          {data.map((d) => <Cell key={d.name} fill={d.color} />)}
        </Pie>
        <Tooltip {...tip} formatter={(v: any) => `${v}%`} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function PriceLine({ data }: { data: any[] }) {
  const { grid, text } = useAxis();
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ left: -10, right: 8, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
        <XAxis dataKey="t" stroke={text} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={text} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}`} />
        <Tooltip {...tip} formatter={(v: any) => `₹${v}`} />
        <Line type="monotone" dataKey="market" stroke="#f4a52b" strokeWidth={2} dot={false} name="Market avg" />
        <Line type="monotone" dataKey="you" stroke="#fb6e3b" strokeWidth={2.5} dot={false} name="Your price" />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function BarsChart({ data, keys }: { data: any[]; keys: { k: string; color: string }[] }) {
  const { grid, text } = useAxis();
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ left: -10, right: 8, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
        <XAxis dataKey={Object.keys(data[0])[0]} stroke={text} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={text} fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip {...tip} />
        {keys.map((k) => <Bar key={k.k} dataKey={k.k} fill={k.color} radius={[6, 6, 0, 0]} />)}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function SentimentArea({ data }: { data: any[] }) {
  const { grid, text } = useAxis();
  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ left: -10, right: 8, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} vertical={false} />
        <XAxis dataKey="day" stroke={text} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis stroke={text} fontSize={12} tickLine={false} axisLine={false} />
        <Tooltip {...tip} />
        <Area type="monotone" dataKey="positive" stackId="1" stroke="#f59e0b" fill="#f59e0b33" strokeWidth={2} />
        <Area type="monotone" dataKey="negative" stackId="1" stroke="#f43f5e" fill="#f43f5e33" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
