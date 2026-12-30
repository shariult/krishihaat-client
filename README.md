# KrishiHaat - Client

KrishiHaat client is the front-end of a role-based farm-to-home harvest pre-order platform built with Next.js, Express, MongoDB, Better Auth, JWT, Stripe, and Google Gemini.

In Bangladesh, mangoes, lychees, aromatic rice, honey, and river fish pass through three or four middlemen before they reach a city buyer. Farmers get a low price, and buyers pay more for produce they cannot trace. KrishiHaat lets verified farmer groups sell an upcoming harvest directly to buyers, who pre-order by the kilogram and pay online before the harvest is picked.

Admins manage crops, verify operators, monitor batches and transactions, and track revenue.

## Live Site & Repositories

- **Live Site:** [KrishiHaat](https://krishihaat-shariul.vercel.app)
- **Client Repository:** [shariult/krishihaat-client](https://github.com/shariult/krishihaat-client)
- **Server Repository:** [shariult/krishihaat-server](https://github.com/shariult/krishihaat-server)

## Examiner Credentials

| Role     | Email               | Password     |
| -------- | ------------------- | ------------ |
| Admin    | admin@example.com   | Admin@123    |
| Operator | karim@example.com   | Operator@123 |
| User     | tahmina@example.com | Buyer@123    |

## Features

- Email/password and Google sign in with Better Auth
- Role-based dashboards for buyers (users), operators (farmer groups), and admins
- Operator verification by an admin before any batch can be posted
- Server-side batch search, category and district filters, sorting, and pagination, all kept in the URL
- Pre-order form with a live price summary and a progress bar for available kg
- Stripe Checkout payments in BDT, with a "Pay now" option for unpaid orders
- Order tracking, payment history, and refund pending badges
- Batch management for operators, with a buyer list for each batch
- Crop management for admins, and a chart of revenue by crop category
- Light and dark themes
- Responsive layout with toasts, confirmation modals, loading states, and error pages
- Batch status flow: `Open → Dispatched → Delivered`, with cancel for a failed harvest
- Session kept in an httpOnly cookie, and a short-lived JWT sent to the API without saving it in `localStorage`
- Design decision: auth runs in Next.js and the API only verifies tokens through JWKS, so the two apps share no JWT secret

### AI feature: Harvest Assistant

A chat assistant powered by Google Gemini, available to signed-in users from the navbar. It recommends open batches from the database, answers common questions about orders and payments, shows a buyer's latest order (or the latest payment for operators and admins), and shares storage tips and recipes.

## Technologies Used

- **Framework:** Next.js (App Router), React
- **Language:** TypeScript
- **Styling:** Tailwind CSS, DaisyUI
- **Database:** MongoDB
- **Authentication:** Better Auth (Email, Google), JWT
- **Payments:** Stripe Checkout (test mode), used in place of SSLCommerz because its sandbox was down
- **AI:** Google Gemini (through the server)
- **Backend (separate repo):** Node.js, Express.js
- **Package Manager:** pnpm

## Project Dependencies

### Dependencies

- `next` – React framework for routing and rendering
- `react`, `react-dom` – UI library
- `better-auth` – authentication (email/password, social login, JWT)
- `@better-auth/mongo-adapter` – stores auth data in MongoDB
- `mongodb` – official MongoDB driver
- `stripe` – Checkout Sessions and payment verification
- `motion` – banner and card animations
- `recharts` – admin revenue chart
- `react-markdown`, `remark-gfm` – formats the assistant's replies
- `react-hot-toast` – error and success notifications
- `react-icons` – icon library

### Dev Dependencies

- `typescript`, `@types/node`, `@types/react`, `@types/react-dom` – TypeScript and type definitions
- `tailwindcss`, `@tailwindcss/turbopack` – utility-first CSS
- `daisyui` – Tailwind component library
- `babel-plugin-react-compiler` – React Compiler
- `eslint`, `eslint-config-next` – linting

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v22.13 or later)
- [pnpm](https://pnpm.io/)
- A [MongoDB](https://www.mongodb.com/) database (local or MongoDB Atlas)
- A [Stripe](https://stripe.com/) account (test mode)
- A Google OAuth app (for Google sign-in)
- An [ImgBB](https://api.imgbb.com/) API key (for image uploads)
- The [KrishiHaat server](https://github.com/shariult/krishihaat-server) running locally or deployed

### 1. Clone the repository

```bash
git clone https://github.com/shariult/krishihaat-client.git
cd krishihaat-client
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment variables

Create a `.env.local` file in the project root:

```env
# API
NEXT_PUBLIC_API_URL=http://localhost:5000

# Better Auth
NEXT_PUBLIC_AUTH_URL=http://localhost:3000
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_random_secret
WEB_ORIGINS=http://localhost:3000

# Database (same database as the server)
MONGODB_URI=your_mongodb_connection_string

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Image upload
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key

# Stripe
STRIPE_SECRET_KEY=your_stripe_secret_key
PAYMENT_SECRET=same_value_as_the_server
```

Generate a secret with:

```bash
openssl rand -base64 32
```

If you use Google sign-in, set the callback URL in your OAuth app to:

- Google: `http://localhost:3000/api/auth/callback/google`

### 4. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Payments in test mode

Use the Stripe test card `4242 4242 4242 4242` with any future expiry date and any CVC.

### Other scripts

```bash
pnpm build   # Create a production build
pnpm start   # Run the production build
pnpm lint    # Run ESLint
```

## 📬 Let's Connect & Collaborate!

I am currently open to freelance projects, remote positions, and collaborative opportunities.

[<img src="https://img.shields.io/badge/Website-shariul.com-blue?style=for-the-badge&logo=google-chrome&logoColor=white" />](https://shariul.com) [<img src="https://img.shields.io/badge/LinkedIn-shariul-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" />](https://www.linkedin.com/in/shariul/) [<img src="https://img.shields.io/badge/Discord-%235865F2.svg?style=for-the-badge&logo=discord&logoColor=white" />](https://discord.gg/9q5GRgVS2)
