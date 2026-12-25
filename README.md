# LoopNest (Client)

Smart waste collection and recycling platform. Customers request pickups, operators collect and process waste, and admins manage the service.

- Live site: https://loopnest-client.vercel.app
- API: https://loopnest-server.vercel.app
- Server repository: https://github.com/MuhibSajid/loopnest-server

<!-- ## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | loopnest@admin.com | `ADMIN_DEMO_PASSWORD` |
| Operator | operator@loopnest.com | `OPERATOR_DEMO_PASSWORD` |
| Customer | customer@loopnest.com | `CUSTOMER_DEMO_PASSWORD` |

Payments run in SSLCommerz sandbox mode. No real money is charged. -->

## Features

- Email and Google login with role-based dashboards
- Customer: multi-step pickup request with photos, timeline, online payment, payment history
- Operator: assigned requests, scheduling, collection with actual weight, recycling records
- Admin: statistics and charts, requests, operators, categories, areas, recycling centers
- In-app notifications and an AI recycling assistant

## Tech stack

Next.js, TypeScript, Tailwind CSS, Better Auth, MongoDB, Recharts, Express API

## Run locally

```bash
git clone https://github.com/MuhibSajid/loopnest-client
cd loopnest-client
npm install
npm run dev
```

Create `.env.local`:

```
MONGODB_URI=******************
BETTER_AUTH_SECRET=******************
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
GOOGLE_CLIENT_ID=******************
GOOGLE_CLIENT_SECRET=******************
IMGBB_API_KEY=******************
SEED_ADMIN_NAME=Admin
SEED_ADMIN_EMAIL=******************
SEED_ADMIN_PASSWORD=******************
```

Create the first admin with `npm run admin -- seed`. The server must also be running.