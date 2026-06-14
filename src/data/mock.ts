import type {
  AgentStat, AlertItem, Campaign, Competitor, GhostBrand, MenuItem, Order, Review,
} from "../types";

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;

export const RESTAURANT = {
  name: "Madras Curry House",
  area: "Anna Nagar, Chennai",
  pincode: "600040",
  owner: "Lakshmi Narayanan",
  plan: "Share-of-Value · 12% of validated uplift",
};

export const agents: AgentStat[] = [
  { id: "price", name: "AI Price Watcher", tagline: "Hyper-local competitor pricing", status: "active", metric: "₹18,400", metricLabel: "margin captured (30d)", actionsToday: 7, route: "/price-watcher", icon: "radar", accent: "#2563eb" },
  { id: "promo", name: "Promo Optimizer", tagline: "A/B promo profit testing", status: "active", metric: "+22.4%", metricLabel: "net ROI uplift", actionsToday: 3, route: "/promo-optimizer", icon: "percent", accent: "#0d9488" },
  { id: "review", name: "Review Analyzer", tagline: "Instant sentiment & kitchen alerts", status: "active", metric: "2", metricLabel: "live kitchen alerts", actionsToday: 11, route: "/review-analyzer", icon: "message", accent: "#9333ea" },
  { id: "ghost", name: "Ghost Kitchen Deployer", tagline: "Serverless sub-brands", status: "active", metric: "3", metricLabel: "active virtual brands", actionsToday: 1, route: "/ghost-kitchen", icon: "store", accent: "#ea580c" },
];

export const revenueSeries = [
  { day: "Mon", baseline: 42000, withAI: 47200 },
  { day: "Tue", baseline: 38500, withAI: 44800 },
  { day: "Wed", baseline: 45200, withAI: 53100 },
  { day: "Thu", baseline: 41000, withAI: 49600 },
  { day: "Fri", baseline: 58200, withAI: 71400 },
  { day: "Sat", baseline: 67400, withAI: 84900 },
  { day: "Sun", baseline: 61800, withAI: 78200 },
];

export const channelMix = [
  { name: "Swiggy", value: 42, color: "#fc8019" },
  { name: "Zomato", value: 33, color: "#e23744" },
  { name: "Direct", value: 16, color: "#0d9488" },
  { name: "ONDC", value: 9, color: "#2563eb" },
];

export const priceTrend = [
  { t: "9am", you: 249, market: 255 },
  { t: "12pm", you: 249, market: 269 },
  { t: "3pm", you: 259, market: 272 },
  { t: "6pm", you: 269, market: 289 },
  { t: "9pm", you: 279, market: 299 },
];

export const competitors: Competitor[] = [
  { id: "c1", name: "Thalappakatti Biryani", area: "Anna Nagar", distanceKm: 0.8, item: "Chicken Biryani", yourPrice: 249, theirPrice: 289, channel: "Swiggy", stockout: false, suggestion: 269, rating: 4.3 },
  { id: "c2", name: "Buhari Hotel", area: "Mogappair", distanceKm: 1.4, item: "Chicken Biryani", yourPrice: 249, theirPrice: 299, channel: "Zomato", stockout: true, suggestion: 279, rating: 4.1 },
  { id: "c3", name: "A2B Veg", area: "Anna Nagar", distanceKm: 0.5, item: "Paneer Butter Masala", yourPrice: 219, theirPrice: 229, channel: "Swiggy", stockout: false, suggestion: 224, rating: 4.5 },
  { id: "c4", name: "Junior Kuppanna", area: "Aminjikarai", distanceKm: 2.1, item: "Mutton Biryani", yourPrice: 329, theirPrice: 349, channel: "Zomato", stockout: false, suggestion: 339, rating: 4.2 },
  { id: "c5", name: "Hotel Saravana Bhavan", area: "Anna Nagar", distanceKm: 0.6, item: "Masala Dosa", yourPrice: 99, theirPrice: 119, channel: "Swiggy", stockout: false, suggestion: 109, rating: 4.6 },
  { id: "c6", name: "Ponnusamy Hotel", area: "Egmore", distanceKm: 3.2, item: "Chicken 65", yourPrice: 199, theirPrice: 189, channel: "Zomato", stockout: true, suggestion: 189, rating: 4.0 },
];

export const campaigns: Campaign[] = [
  { id: "p1", name: "Buy 1 Get 1 — Biryani", channel: "Swiggy", type: "BOGO", status: "Live", spend: 4200, grossRevenue: 38400, netRevenue: 21800, orders: 142, roi: 22.4, variant: "A" },
  { id: "p2", name: "Flat ₹75 off above ₹399", channel: "Zomato", type: "Flat off", status: "Live", spend: 5600, grossRevenue: 41200, netRevenue: 19400, orders: 118, roi: 14.2, variant: "B" },
  { id: "p3", name: "Free Filter Coffee", channel: "Direct", type: "Freebie", status: "Testing", spend: 1200, grossRevenue: 14800, netRevenue: 9900, orders: 88, roi: 31.5, variant: "A" },
  { id: "p4", name: "20% off Weekday Lunch", channel: "Swiggy", type: "Percent", status: "Paused", spend: 3400, grossRevenue: 18600, netRevenue: 7200, orders: 64, roi: -4.1, variant: "B" },
  { id: "p5", name: "Combo Meal @ ₹199", channel: "Zomato", type: "Combo", status: "Live", spend: 2800, grossRevenue: 29900, netRevenue: 16400, orders: 134, roi: 26.7, variant: "A" },
];

export const promoTrend = [
  { week: "W1", A: 12, B: 8 },
  { week: "W2", A: 18, B: 11 },
  { week: "W3", A: 22, B: 9 },
  { week: "W4", A: 27, B: 14 },
];

export const reviews: Review[] = [
  { id: "r1", author: "Karthik R.", channel: "Swiggy", rating: 1, text: "Biryani container leaked all over the bag, rice was everywhere and the gravy spilled.", sentiment: "negative", minsAgo: 8, priority: true, tags: ["packaging", "spill"] },
  { id: "r2", author: "Divya S.", channel: "Zomato", rating: 2, text: "Chicken was cold by the time it arrived. Taste was okay but temperature ruined it.", sentiment: "negative", minsAgo: 19, priority: true, tags: ["temperature", "delivery"] },
  { id: "r3", author: "Arun M.", channel: "Swiggy", rating: 5, text: "Best biryani in Anna Nagar! Perfectly spiced and arrived hot. Will order again.", sentiment: "positive", minsAgo: 34, priority: false, tags: ["taste", "delivery"] },
  { id: "r4", author: "Priya V.", channel: "Direct", rating: 4, text: "Good portion size and value. Dosa was crispy. Delivery slightly delayed.", sentiment: "neutral", minsAgo: 52, priority: false, tags: ["portion", "delay"] },
  { id: "r5", author: "Suresh K.", channel: "Zomato", rating: 5, text: "Paneer butter masala was rich and creamy. Loved the filter coffee freebie!", sentiment: "positive", minsAgo: 71, priority: false, tags: ["taste", "promo"] },
  { id: "r6", author: "Meena G.", channel: "Swiggy", rating: 3, text: "Average experience. Food was fine but missing the raita I ordered.", sentiment: "neutral", minsAgo: 96, priority: false, tags: ["missing item"] },
];

export const sentimentTrend = [
  { day: "Mon", positive: 62, negative: 12 },
  { day: "Tue", positive: 58, negative: 16 },
  { day: "Wed", positive: 71, negative: 9 },
  { day: "Thu", positive: 64, negative: 14 },
  { day: "Fri", positive: 69, negative: 18 },
  { day: "Sat", positive: 78, negative: 11 },
  { day: "Sun", positive: 74, negative: 8 },
];

export const ghostBrands: GhostBrand[] = [
  { id: "g1", name: "Madras Curry House", cuisine: "South Indian · Biryani", status: "Active", image: img("photo-1563379091339-03b21ab4a4f8"), monthlyRevenue: 842000, orders: 3120, sharedItems: 0, margin: 28 },
  { id: "g2", name: "Wrap & Roll Co.", cuisine: "Organic Wraps · Healthy", status: "Active", image: img("photo-1626700051175-6818013e1d4f"), monthlyRevenue: 318000, orders: 1240, sharedItems: 14, margin: 34 },
  { id: "g3", name: "Sugar Rush Desserts", cuisine: "Desserts · Bakes", status: "Scaling", image: img("photo-1551024601-bec78aea704b"), monthlyRevenue: 196000, orders: 880, sharedItems: 9, margin: 41 },
  { id: "g4", name: "Bowl Story", cuisine: "Rice Bowls · Office Lunch", status: "Draft", image: img("photo-1512621776951-a57141f2eefd"), monthlyRevenue: 0, orders: 0, sharedItems: 11, margin: 0 },
];

export const menu: MenuItem[] = [
  { id: "m1", name: "Chicken Biryani", category: "Biryani", price: 249, cost: 142, channels: ["Swiggy", "Zomato", "Direct", "ONDC"], available: true, veg: false, image: img("photo-1563379091339-03b21ab4a4f8") },
  { id: "m2", name: "Mutton Biryani", category: "Biryani", price: 329, cost: 198, channels: ["Swiggy", "Zomato", "Direct"], available: true, veg: false, image: img("photo-1631515243349-e0cb75fb8d3a") },
  { id: "m3", name: "Paneer Butter Masala", category: "Mains", price: 219, cost: 96, channels: ["Swiggy", "Zomato", "Direct", "ONDC"], available: true, veg: true, image: img("photo-1631452180519-c014fe946bc7") },
  { id: "m4", name: "Masala Dosa", category: "Tiffin", price: 99, cost: 38, channels: ["Swiggy", "Zomato", "Direct"], available: true, veg: true, image: img("photo-1630383249896-424e482df921") },
  { id: "m5", name: "Chicken 65", category: "Starters", price: 199, cost: 104, channels: ["Swiggy", "Zomato"], available: false, veg: false, image: img("photo-1567188040759-fb8a883dc6d8") },
  { id: "m6", name: "Filter Coffee", category: "Beverages", price: 49, cost: 14, channels: ["Direct", "ONDC"], available: true, veg: true, image: img("photo-1509042239860-f550ce710b93") },
];

export const orders: Order[] = [
  { id: "#CB-7841", customer: "Karthik R.", channel: "Swiggy", brand: "Madras Curry House", items: 3, total: 648, status: "Preparing", minsAgo: 4 },
  { id: "#CB-7840", customer: "Divya S.", channel: "Zomato", brand: "Wrap & Roll Co.", items: 2, total: 398, status: "Out for delivery", minsAgo: 11 },
  { id: "#CB-7839", customer: "Arun M.", channel: "Direct", brand: "Madras Curry House", items: 5, total: 1245, status: "Delivered", minsAgo: 26 },
  { id: "#CB-7838", customer: "Priya V.", channel: "ONDC", brand: "Sugar Rush Desserts", items: 1, total: 189, status: "New", minsAgo: 1 },
  { id: "#CB-7837", customer: "Suresh K.", channel: "Swiggy", brand: "Madras Curry House", items: 4, total: 892, status: "Delivered", minsAgo: 41 },
  { id: "#CB-7836", customer: "Meena G.", channel: "Zomato", brand: "Wrap & Roll Co.", items: 2, total: 458, status: "Cancelled", minsAgo: 58 },
  { id: "#CB-7835", customer: "Rajesh T.", channel: "Swiggy", brand: "Madras Curry House", items: 3, total: 717, status: "Delivered", minsAgo: 73 },
];

export const alerts: AlertItem[] = [
  { id: "a1", agent: "Review Analyzer", title: "Packaging spill cluster detected", detail: "3 reviews in 20 min mention leaking biryani containers. Kitchen alerted.", severity: "high", minsAgo: 8 },
  { id: "a2", agent: "Price Watcher", title: "Competitor stockout — capture window", detail: "Buhari Hotel out of Chicken Biryani on Zomato. Raise price to ₹279 suggested.", severity: "medium", minsAgo: 14 },
  { id: "a3", agent: "Review Analyzer", title: "Cold food complaints rising", detail: "2 temperature complaints on Zomato in last 20 min.", severity: "high", minsAgo: 19 },
  { id: "a4", agent: "Promo Optimizer", title: "Campaign running at a loss", detail: "'20% off Weekday Lunch' net ROI -4.1%. Auto-paused.", severity: "medium", minsAgo: 33 },
  { id: "a5", agent: "Ghost Kitchen", title: "Bowl Story ready to launch", detail: "Shared inventory mapped (11 items). One click to go live.", severity: "low", minsAgo: 120 },
  { id: "a6", agent: "Price Watcher", title: "7 prices auto-optimized", detail: "Evening surge pricing applied across biryani range.", severity: "low", minsAgo: 180 },
];

export const statements = [
  { month: "Feb 2026", uplift: 184000, commission: 22080, net: 161920 },
  { month: "Mar 2026", uplift: 212000, commission: 25440, net: 186560 },
  { month: "Apr 2026", uplift: 238000, commission: 28560, net: 209440 },
  { month: "May 2026", uplift: 274000, commission: 32880, net: 241120 },
];

export const upliftSeries = statements.map((s) => ({ month: s.month.split(" ")[0], uplift: s.uplift, net: s.net }));

export const peakHeat = [
  { hour: "11a", mon: 12, tue: 14, wed: 11, thu: 13, fri: 18, sat: 22, sun: 20 },
  { hour: "1p", mon: 38, tue: 41, wed: 39, thu: 44, fri: 52, sat: 61, sun: 58 },
  { hour: "4p", mon: 16, tue: 18, wed: 15, thu: 19, fri: 24, sat: 31, sun: 28 },
  { hour: "8p", mon: 48, tue: 52, wed: 49, thu: 54, fri: 72, sat: 88, sun: 81 },
  { hour: "10p", mon: 22, tue: 24, wed: 21, thu: 26, fri: 38, sat: 47, sun: 42 },
];

export const channelColor: Record<string, string> = {
  Swiggy: "#fc8019",
  Zomato: "#e23744",
  Direct: "#0d9488",
  ONDC: "#2563eb",
};
