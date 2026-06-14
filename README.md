# CognaBite AI

**B2B Cognitive AI layer for multi-channel restaurant operations.**

CognaBite AI is a "Smart Brain" that sits on top of a restaurant's existing ordering stack
(Swiggy, Zomato, ONDC, direct website) and runs autonomous AI agents to protect margins,
optimize promotions, react to customer reviews in real time, and launch ghost-kitchen
sub-brands — without replacing any existing tools.

This repository is the **front-end** of the operator dashboard, built for restaurants in
**Chennai** with all pricing in **INR (₹)**. It ships with realistic mock data and a polished,
fully responsive UI in both **light and dark** themes.

🔗 **Live demo:** https://gauthiii.github.io/cognaBite/

---

## What's inside

Four autonomous AI agents:

- **AI Price Watcher** — hyper-local competitor price scraping, stockout detection, and
  auto price suggestions you can accept/reject.
- **Promo Optimizer** — A/B tests promotions and tracks net-of-commission profit, auto-pausing
  campaigns that run at a loss.
- **Review Analyzer** — parses reviews with LLMs in near real-time and pushes high-priority
  kitchen alerts (e.g. "container leaked", "food cold").
- **Ghost Kitchen Deployer** — launch serverless virtual sub-brands from one kitchen with
  shared inventory and zero extra subscriptions.

Plus full operations screens: Dashboard, Orders, Menu, Revenue (Share-of-Value model),
Analytics, Alerts, Settings, Login, and an onboarding wizard — 13 screens in total.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/) build tooling
- [Tailwind CSS](https://tailwindcss.com/) with light/dark theming via CSS variables
- [React Router](https://reactrouter.com/) (HashRouter) for navigation
- [Recharts](https://recharts.org/) for charts
- [lucide-react](https://lucide.dev/) icons

> Front-end only — all data is mock data and all interactions mutate local React state.
> There is no backend.

## Running locally

**Prerequisites:** [Node.js](https://nodejs.org/) 18+ and npm.

```bash
# 1. Clone the repo
git clone https://github.com/gauthiii/cognaBite.git
cd cognaBite

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Then open the URL printed in the terminal (default **http://localhost:5173**).
Sign in with the pre-filled credentials to enter the dashboard, and use the sun/moon
icon in the top bar to toggle light/dark themes.

## Other scripts

```bash
npm run build     # type-check and build for production (output in dist/)
npm run preview   # preview the production build locally
npm run lint      # run ESLint
```

## Deployment

The app auto-deploys to **GitHub Pages** on every push to `main` via the workflow in
[.github/workflows/deploy.yml](.github/workflows/deploy.yml).

Because it's served from a project path, [vite.config.ts](vite.config.ts) sets
`base: '/cognaBite/'` and the app uses `HashRouter` so deep links and refreshes work without
404s. In the repo settings, **Pages → Source** must be set to **GitHub Actions**.
