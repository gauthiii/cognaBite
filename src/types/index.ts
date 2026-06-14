export type Channel = "Swiggy" | "Zomato" | "ONDC" | "Direct";

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  channels: Channel[];
  available: boolean;
  image: string;
  veg: boolean;
}

export interface Competitor {
  id: string;
  name: string;
  area: string;
  distanceKm: number;
  item: string;
  yourPrice: number;
  theirPrice: number;
  channel: Channel;
  stockout: boolean;
  suggestion: number;
  rating: number;
}

export interface Campaign {
  id: string;
  name: string;
  channel: Channel;
  type: string;
  status: "Live" | "Paused" | "Testing";
  spend: number;
  grossRevenue: number;
  netRevenue: number;
  orders: number;
  roi: number;
  variant: "A" | "B";
}

export interface Review {
  id: string;
  author: string;
  channel: Channel;
  rating: number;
  text: string;
  sentiment: "positive" | "neutral" | "negative";
  minsAgo: number;
  priority: boolean;
  tags: string[];
}

export interface GhostBrand {
  id: string;
  name: string;
  cuisine: string;
  status: "Active" | "Draft" | "Scaling";
  image: string;
  monthlyRevenue: number;
  orders: number;
  sharedItems: number;
  margin: number;
}

export interface Order {
  id: string;
  customer: string;
  channel: Channel;
  brand: string;
  items: number;
  total: number;
  status: "New" | "Preparing" | "Out for delivery" | "Delivered" | "Cancelled";
  minsAgo: number;
}

export interface AlertItem {
  id: string;
  agent: string;
  title: string;
  detail: string;
  severity: "high" | "medium" | "low";
  minsAgo: number;
}

export interface AgentStat {
  id: string;
  name: string;
  tagline: string;
  status: "active" | "idle";
  metric: string;
  metricLabel: string;
  actionsToday: number;
  route: string;
  icon: string;
  accent: string;
}
