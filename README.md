# ♻️ LoopNest (Client)

Smart waste collection and recycling platform for Bangladesh. Customers request pickups, operators collect and process the waste, and admins manage the service.

| | Link |
|---|---|
| Live site | https://loopnest-client.vercel.app |
| Live API | https://loopnest-server.vercel.app |
| Server repository | https://github.com/MuhibSajid/loopnest-server |

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | `demo.admin@loopnest.com` | `Admin@12345` |
| Operator | `demo.operator@loopnest.com` | `Operator@12345` |
| Customer | `demo.customer@loopnest.com` | `Customer@12345` |

These are public demo accounts. Do not store real data in them.

## Features

**Customer**
- Multi-step pickup request with photos
- Request status timeline and cancellation
- Online payment (SSLCommerz sandbox) and payment history

**Operator**
- Assigned requests and scheduling
- Collection with actual weight, then send for payment
- Recycling records

**Admin**
- Statistics and charts
- Approve and assign, reject or cancel requests
- Manage operators, categories, service areas and recycling centers

**General**
- Email/password and Google login with role-based dashboards
- In-app notifications
- AI recycling assistant

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Base UI, Better Auth, MongoDB, React Hook Form, Zod, Recharts, Framer Motion

## How it works

Better Auth runs inside this Next.js app and issues a JWT valid for 15 minutes. The client sends it as a `Bearer` token to the Express API, which verifies it using this app's JWKS endpoint (`/api/auth/jwks`).

## Request workflow

```
REQUESTED → APPROVED → SCHEDULED → COLLECTED → AWAITING_PAYMENT → PAID → COMPLETED
```

## Getting started

### Prerequisites

- Node.js 20.19 or later
- MongoDB database (shared with the server)
- [LoopNest server](https://github.com/MuhibSajid/loopnest-server) running
- Google OAuth credentials and an ImgBB API key

### Installation

```bash
git clone https://github.com/MuhibSajid/loopnest-client.git
cd loopnest-client
npm install
```

### Environment variables

Create `.env.local` in the project root:

```env
MONGODB_URI=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
IMGBB_API_KEY=

# Used only to create the first admin
SEED_ADMIN_NAME=Admin
SEED_ADMIN_EMAIL=
SEED_ADMIN_PASSWORD=
```

For Google login, add `http://localhost:3000/api/auth/callback/google` as an authorized redirect URI.

### Create the first admin

```bash
npm run admin -- seed
```

The password must be at least 8 characters. If the email already exists, that user is promoted to admin and the password stays unchanged.

### Run

```bash
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run admin -- seed` | Create or promote an admin |
| `npm run admin -- delete <email>` | Delete a user |

## Project structure

```
app/
  (site)/       Public pages, login, register, payment result
  admin/        Admin dashboard
  operator/     Operator dashboard
  dashboard/    Customer dashboard
  api/          Auth, image upload, operator creation
components/     UI, layout and shared components
lib/            Auth, database and API helpers
scripts/        Admin CLI
```