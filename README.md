# Chick's Pops — Admin Panel & Customer Storefront

A full recreation of the Chick's Pops admin panel and customer ordering site,
built as three separate projects that talk to each other over a REST API:

```
chicks-pops-system/
├── frontend-admin/      React + Tailwind — the admin/inventory/sales panel
├── frontend-customer/   React + Tailwind — the public ordering storefront
├── backend/              Laravel 12 API used by both frontends
└── docs/
    └── SETUP_AND_SECURITY.md   ← READ THIS before deploying anywhere real
```

**Read `docs/SETUP_AND_SECURITY.md` before you do anything with real
customer data, real payments, or a public deployment.** It covers exactly
where every API key and secret goes, and the security steps to take before
launch.

## Tech stack

| Layer | Choice |
|---|---|
| Admin frontend | React 19, React Router 8, Tailwind CSS v4, Vite, Recharts |
| Customer frontend | React 19, React Router 8, Tailwind CSS v4, Vite |
| Backend | Laravel 12 (PHP 8.3+), Sanctum (API tokens), MySQL/MariaDB |
| Payments | PayMongo (GCash + card) — see setup doc |

Both frontends currently run against realistic **mock data** (in
`src/data/mockData.js`) so you can see the exact look immediately with `npm
run dev` — no backend required. Every page also *tries* the real API first
and silently falls back to mock data if it's not reachable yet, so
connecting the backend is a matter of standing it up, not rewriting pages.
Search the codebase for `🔧` to find every spot meant to be configured or
connected.

## Quick start

### 1. Admin panel
```bash
cd frontend-admin
cp .env.example .env      # then edit VITE_API_BASE_URL if needed
npm install
npm run dev                # http://localhost:5174
```

### 2. Customer storefront
```bash
cd frontend-customer
cp .env.example .env
npm install
npm run dev                # http://localhost:5173
```

### 3. Backend API
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
# create a MySQL database, then set DB_* in .env to match
php artisan migrate --seed
php artisan serve           # http://localhost:8000
```

The seeder creates one admin login and one demo customer login — see the
top of `database/seeders/DatabaseSeeder.php` for the exact credentials, and
**change/remove both before deploying anywhere public.**

> This project was written and reviewed carefully, but the environment it
> was built in has no internet access, so `npm install` / `composer
> install` / a live boot were never actually run here. Please run the
> commands above yourself and report back anything that doesn't come up
> cleanly — happy to help fix it.

## What's real vs. what's a placeholder

- **Live map on the Track Order page** — a styled placeholder. Wire up
  Google Maps or Mapbox with `VITE_MAPS_PUBLIC_KEY` (see setup doc).
- **Logo** — an original placeholder mark (not a copy of your actual
  logo artwork, which I don't have). Drop your real logo file into each
  frontend's `src/assets/` folder and swap it in `components/common/Logo.jsx`.
- **Product photos** — emoji placeholders, so the project runs with zero
  external image dependencies out of the box. Swap in real photos whenever
  you have them.
- **Payments** — the Cart and account Payment Methods screens are wired for
  a real flow, but you still need to create a PayMongo account and drop in
  your keys — see the setup doc's "Payments" section.

## Legal pages

`frontend-customer` includes Terms & Conditions, a Privacy Policy, and a
Data Usage/Cookies page, drafted against the Philippines' Data Privacy Act
(RA 10173) and Internet Transactions Act (RA 11967). **These are starting
templates, not legal advice** — each page says so at the top. Have a
Philippine lawyer review and fill in the bracketed placeholders
(`[Insert date before publishing]`, DPO contact, etc.) before you publish.
