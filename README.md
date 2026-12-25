# KrishiHaat

**Farm-to-Home Harvest Pre-Order Platform**

KrishiHaat is a full-stack, role-based platform where verified farmer groups sell an upcoming harvest directly to city buyers before it is picked. An operator posts a harvest batch (for example, *Rajshahi Himsagar Mango, 2,000 kg, harvest on 10 June, BDT 120/kg*). Buyers pre-order the kilograms they want and pay online with SSLCommerz. An admin manages the crop list, verifies operators and watches the platform analytics. A Gemini-powered assistant helps buyers find the right batch.

## Purpose

In Bangladesh, mangoes, lychee, aromatic rice, honey and river fish pass through three or four middlemen before they reach a city buyer. With pre-orders, the farmer knows the demand and is paid before harvest, and the buyer gets fresh, traceable produce at a fair price straight from the source.

## Live links

- Live site: `https://krishihaat.vercel.app` _(replace with your deployed URL)_
- Server repository: _(add link)_
- Client repository: _(add link)_

## Test accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | _(add)_ | _(add)_ |
| Operator (verified) | _(add)_ | _(add)_ |
| User (buyer) | _(add)_ | _(add)_ |

## Key features

- Three roles: **User (buyer)**, **Operator (farmer group)** and **Admin**, each with its own dashboard.
- Email and password login plus Google login with Better Auth. Operators must be verified by an admin before they can post batches.
- Harvest batches with server-side search, filters (category, district), sort and pagination (9 per page).
- Pre-order flow with a live price summary. The server recalculates the total and never trusts the client amount.
- SSLCommerz sandbox payments with server-side validation, and success, fail and cancel pages.
- No overselling: kg is reduced with one atomic conditional update. If the last kg is gone, the order becomes `cancelled` with `refund_pending`.
- Batch status flow: open, dispatched, delivered, or cancelled (paid orders become refund pending).
- Operator dashboard: aggregation-based stats, add and edit batches, status updates, buyer list per batch.
- Admin dashboard: platform stats and a revenue chart, crop CRUD, user verification, all batches and all transactions.
- JWT verification and role middlewares on the server (`verifyToken`, `verifyUser`, `verifyOperator`, `verifyAdmin`).
- Responsive design, light and dark theme, loading skeletons, empty states, confirmation modals and toast notifications.

## AI feature: Harvest Assistant

A chat assistant for buyers, powered by Google Gemini. The client calls the server (`POST /api/ai/chat`). The server adds a system instruction that keeps the model on KrishiHaat topics and sends the current open batches with the prompt, so answers are about real batches, prices and districts. It can recommend batches, compare prices and harvest dates, and share storage tips. The Gemini API key stays on the server only. The UI has a loading state and a friendly error message if the request fails or the free-tier limit is reached.

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, daisyUI, Motion, Better Auth (MongoDB adapter), Express.js and MongoDB with Mongoose (server), SSLCommerz, Google Gemini API.

## npm packages (client)

| Package | Used for |
| --- | --- |
| `next`, `react`, `react-dom` | App framework |
| `tailwindcss`, `daisyui`, `@tailwindcss/turbopack` | Styling and UI components |
| `motion` | Banner and card animations |
| `react-icons` | Icons (Phosphor set) |
| `react-hot-toast` | Toast notifications |
| `recharts` | Admin revenue chart |
| `better-auth`, `@better-auth/mongo-adapter`, `mongodb` | Authentication |
| `jose` | JWT handling |

## Environment variables

Copy `.env.local.example` to `.env.local` and fill it in. Server secrets (MongoDB, JWT, SSLCommerz, Gemini) live only in the server `.env`.

## Run locally

```bash
pnpm install
cp .env.local.example .env.local
pnpm dev
```

Open `http://localhost:3000`.

## Project structure (client)

```
src/
  app/
    (main)/        public pages, batches, payment result pages, AI assistant
    (auth)/        login and register
    (dashboard)/   user, operator, admin dashboards and profile
  components/      layout and shared UI
  data/            static data (will be replaced by API calls)
  lib/             helpers
  types/           shared TypeScript types
```
