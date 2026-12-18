# ELXIV Store

> Considered technology. Curated devices and accessories.

A full-stack e-commerce store built with Next.js. Browse devices, save favorites, manage a cart, and pay with Stripe Checkout (test mode). Includes an admin panel for managing products and orders.

**Live demo:** https://elxiv-ecommerce-store.vercel.app

## Screenshots

![Home](public/screenshots/home.png)
![Product page](public/screenshots/product.png)
![Admin panel](public/screenshots/admin.png)

## Try the Demo

You can test everything on the live site without installing anything.

**1. Shop and pay (Stripe test mode)**

1. Add products to the cart and go to checkout.
2. Sign in or create an account.
3. On the Stripe page, fill in any shipping address and choose **Card**.
   Pay with the test card `4242 4242 4242 4242`, any future expiry date (for example `12/30`), and any 3-digit CVC.
4. After payment you are redirected to a success page, your cart is cleared, and the order is saved.

No real money is ever charged. See [Payments](#payments-test-mode) for more test cards.

**2. Explore the admin panel**

Sign in at https://elxiv-ecommerce-store.vercel.app/login with the demo admin account:

| Email                        | Password          |
| ---------------------------- | ----------------- |
| `demo-admin@elxiv-store.com` | `ElxivDemo#2026`  |

Then open `/admin`. You can view orders and add, edit, and delete products.
This is a shared public demo account, so please be gentle with the data.

## Features

- Product catalog with categories, search, and price / newest sorting
- Product detail pages with loading skeletons and caching
- Cart and favorites (persisted in the browser)
- Authentication with roles (customer / admin)
- Stripe Checkout with server-side price calculation
- Orders saved by a signed Stripe webhook
- Admin panel: list, add, edit, and delete products (products with orders cannot be deleted), and view orders
- SEO: per-page metadata, Open Graph previews, `robots.txt`, and `sitemap.xml`
- Light and dark theme, responsive layout

## Tech Stack

- Next.js (App Router), React, TypeScript (strict)
- Tailwind CSS
- PostgreSQL (Neon) with Prisma
- Auth.js (credentials) with bcrypt
- Stripe Checkout
- Zustand for cart and favorites state
- Zod for form validation
- Deployed on Vercel

## Payments (Test Mode)

Checkout uses **Stripe in test mode**. No real money is ever charged.
Stripe live mode is not available for Pakistan, so this is a portfolio demo.

| Card number           | Result                           |
| --------------------- | -------------------------------- |
| `4242 4242 4242 4242` | Payment succeeds                 |
| `4000 0025 0000 3155` | Requires 3D Secure authentication |
| `4000 0000 0000 0002` | Card is declined                 |

Use any future expiry date (for example `12/30`), any 3-digit CVC, and any billing details.

Prices are calculated on the server, and paid orders are saved by a
Stripe webhook (`checkout.session.completed`).

### Testing the webhook locally

1. Install the [Stripe CLI](https://docs.stripe.com/stripe-cli) and run `stripe login`.
2. Forward events to your local server:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   ```
3. Copy the `whsec_...` secret it prints into `STRIPE_WEBHOOK_SECRET` in `.env`, then restart the dev server.
4. Complete a test checkout. The order is saved once the webhook is received.

On Vercel, add the endpoint `https://<your-domain>/api/stripe/webhook` in the Stripe Dashboard and listen for the `checkout.session.completed` event.

## SEO

The technical SEO setup is complete:

- **Metadata:** a site-wide title template (`Page | ELXIV Store`) and description, plus a unique title and description for every public page. Product pages generate their metadata from the database with `generateMetadata`.
- **Open Graph:** titles, descriptions, and images for link previews on WhatsApp, LinkedIn, and other platforms. Product pages use the product image.
- **Canonical URLs:** each product page declares its canonical address.
- **`robots.txt`:** generated from `app/robots.ts`. It allows public pages and blocks `/admin`, `/api`, `/cart`, `/checkout`, `/login`, `/register`, and `/favorites`.
- **`sitemap.xml`:** generated from `app/sitemap.ts`. It lists the home page, `/products`, and every product from the database.
- **Private pages:** admin, cart, login, register, favorites, and checkout success are marked `noindex` so they stay out of search results.
- **Structure:** one `h1` per page and descriptive `alt` text on product images.
- **Search Console:** the site is registered in Google Search Console and the sitemap has been submitted.

You can check it yourself:
[`/robots.txt`](https://elxiv-ecommerce-store.vercel.app/robots.txt) ·
[`/sitemap.xml`](https://elxiv-ecommerce-store.vercel.app/sitemap.xml) ·
open any product page and view its source to see the `title`, `og:` and `canonical` tags.

The public site URL is set with the `NEXT_PUBLIC_SITE_URL` environment variable.

## Run Locally

### Requirements

- Node.js 20 or newer
- A PostgreSQL database (for example a free [Neon](https://neon.tech) project)
- A [Stripe](https://stripe.com) account in test mode

### Setup

```bash
git clone https://github.com/ELXIV-Systems/nextjs-ecommerce-store.git
cd nextjs-ecommerce-store
npm install
cp .env.example .env   # on Windows: copy .env.example .env
```

Fill in the values in `.env` (see the table below), then create the tables and load the sample products:

```bash
npx prisma migrate deploy
npm run seed
npm run dev
```

Open http://localhost:3000.

The seed script downloads about 48 sample products (smartphones, laptops, tablets, watches, accessories) from [dummyjson.com](https://dummyjson.com), so it needs an internet connection. It is safe to run more than once.

### Environment Variables

| Variable                | Description                                                 |
| ----------------------- | ----------------------------------------------------------- |
| `DATABASE_URL`          | PostgreSQL connection string                                |
| `AUTH_SECRET`           | Random secret for Auth.js (generate with `npx auth secret`) |
| `STRIPE_SECRET_KEY`     | Stripe secret key (test mode, starts with `sk_test_`)       |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret (starts with `whsec_`)        |
| `NEXT_PUBLIC_SITE_URL`  | Public URL of the site, e.g. `http://localhost:3000`        |
| `AUTH_TRUST_HOST`       | Set to `true` when running `npm start` locally              |

Never commit your `.env` file.

### Create an Admin Locally

New accounts are always created as customers, so nobody can make themselves an admin from the register form. On your own copy:

1. Register a normal account at `/register`.
2. Run `npx prisma studio`, open the `User` table, and change that account's `role` from `CUSTOMER` to `ADMIN`.
3. Sign out, sign in again, and open `/admin`.

Product image URLs added in the admin panel must come from a host allowed in `next.config.ts` (currently `cdn.dummyjson.com`).

### Scripts

| Command                     | Description                      |
| --------------------------- | -------------------------------- |
| `npm run dev`               | Start the development server     |
| `npm run build`             | Generate Prisma client and build |
| `npm start`                 | Start the production server      |
| `npm run seed`              | Load sample products             |
| `npm run lint`              | Run ESLint                       |
| `npx prisma migrate deploy` | Apply database migrations        |
| `npx prisma studio`         | Browse and edit the database     |

## Author

Built by [ELXIV Systems](https://github.com/ELXIV-Systems).