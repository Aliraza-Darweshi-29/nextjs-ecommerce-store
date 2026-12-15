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

Prices are calculated on the server, and paid orders are saved by a
Stripe webhook (`checkout.session.completed`).

## Roadmap

- [ ] Admin panel
- [ ] More Shop filters
- [ ] SEO, tests, and final launch

## Author

Built by [ELXIV Systems](https://github.com/ELXIV-Systems).