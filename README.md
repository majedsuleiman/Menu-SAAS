# YourBrand — SaaS Admin

Internal admin dashboard for the YourBrand SaaS. Manages customers,
subscriptions, plans, organizations, system analytics, and platform settings.

> Frontend only. Realistic mock data + local state. Structured so a real API
> (Supabase or otherwise) can drop in later without rewriting pages.

---

## Stack

- React 18 + Vite
- React Router
- Tailwind CSS
- Lucide React icons
- Custom EN / AR i18n with RTL support

---

## Getting started

```bash
# 1. Install
npm install

# 2. Copy the example env and set your credentials
cp .env.example .env
# then edit .env — set VITE_ADMIN_EMAIL and VITE_ADMIN_PASSWORD

# 3. Start the dev server
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`). You will land on
`/login`. Enter the email + password from your `.env` — you're in.

---

## Authentication

For this early phase there is **no backend**. Login is gated by two variables
in `.env`:

```env
VITE_ADMIN_EMAIL=you@yourbrand.co
VITE_ADMIN_PASSWORD=change-me
```

`.env` is git-ignored. `.env.example` is committed as a template.

> Vite exposes only variables prefixed with `VITE_` to the client bundle.
> Later we'll swap this for real auth (Supabase / Clerk / custom).

---

## Project structure

```
src/
  App.jsx                 # routes
  main.jsx
  layouts/
    DashboardLayout.jsx   # sidebar + topbar + admin shell
  pages/
    Auth/Login.jsx        # env-gated admin login
    Dashboard/
      Overview.jsx        # KPIs, MRR chart, activity
      Customers.jsx       # customer directory
      Subscriptions.jsx   # every subscription
      Plans.jsx           # editable plans (create/edit/archive)
      Organizations.jsx   # restaurants using the platform
      SystemAnalytics.jsx # MRR, signups, churn, revenue by plan
      PlatformSettings.jsx# general/branding/billing/emails/security/team/api
  components/
    ui/                   # Button, Input, Modal, Badge, Toast, Logo, etc.
    dashboard/            # StatCard, LineChart, BarList, ConfirmDialog, ...
    auth/AuthShell.jsx    # split-screen auth layout
  data/mockData.js        # all mock data for the admin
  i18n/                   # EN + AR dictionaries, provider
  styles/index.css        # Tailwind + design tokens
  utils/                  # cn, i18nField helpers
```

---

## Scripts

```bash
npm run dev       # start Vite dev server
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

---

## Contributing

- `.env` and `dist/` are ignored — never commit them.
- Every user-facing string goes through the i18n dictionaries (EN + AR).
- New pages should live under `src/pages/Dashboard/` and be routed from
  `src/App.jsx` inside the `DashboardLayout` route.
