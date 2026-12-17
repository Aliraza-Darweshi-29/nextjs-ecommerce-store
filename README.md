# ELXIV Store

> Considered technology. Curated devices and accessories.

A full-stack e-commerce store built with Next.js. Browse devices, save favorites, manage a cart, and pay with Stripe Checkout (test mode).

**Live demo:** https://elxiv-ecommerce-store.vercel.app

## Features

- Product catalog with categories, search, and price / newest sorting
- Product detail pages with loading skeletons and caching
- Cart and favorites (persisted in the browser)
- Authentication with roles (customer / admin)
- Stripe Checkout with server-side price calculation
- Orders saved by a signed Stripe webhook
- Admin panel: add, edit and delete products, ship or cancel orders
- Technical SEO with a sitemap submitted to Google Search Console
- Light and dark theme, responsive layout

## Tech Stack

- Next.js (App Router), React, TypeScript (strict)
- Tailwind CSS
- PostgreSQL (Neon) with Prisma
- Auth.js (credentials) with bcrypt
- Stripe Checkout
- Zustand for cart and favorites state
- Deployed on Vercel

## Payments (Test Mode)

Checkout uses **Stripe in test mode**. No real money is ever charged.
Stripe live mode is not available for Pakistan, so this is a portfolio demo.

| Card number           | Result   |
| --------------------- | -------- |
| `4242 4242 4242 4242` | Success  |
| `4000 0000 0000 0002` | Declined |

Use any future expiry date (e.g. `12/30`) and any 3-digit CVC.

## Getting Started

```bash
git clone https://github.com/ELXIV-Systems/nextjs-ecommerce-store.git
cd nextjs-ecommerce-store
npm install
```

Create a `.env` file in the project root:

```env
DATABASE_URL="your-neon-connection-string"
AUTH_SECRET="your-random-secret"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

Set up the database and start the app:

```bash
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

To receive webhooks locally, run this in a second terminal and copy the printed secret into `STRIPE_WEBHOOK_SECRET`:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

To create an admin, register an account, then set its `role` to `ADMIN` in Prisma Studio (`npx prisma studio`).

## Author

Built by [ELXIV Systems](https://github.com/ELXIV-Systems).