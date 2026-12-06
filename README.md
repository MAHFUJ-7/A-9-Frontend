# RentForge — Equipment Rental Platform

RentForge is a full-stack equipment rental marketplace where people can rent professional gear from verified owners, and owners can list, approve and manage rentals from their own dashboard. Built with Next.js App Router, Better Auth, Tailwind/shadcn and Framer Motion on the front end, with an Express + MongoDB API and Stripe payments.

## Submission links

| Item | URL |
| --- | --- |
| Live site (client) | https://a-9-frontend.onrender.com/ |
| Backend API | https://a-9-backend.onrender.com |
| Front-end repository | https://github.com/MAHFUJ-7/A-9-Frontend |
| Backend repository | https://github.com/MAHFUJ-7/A-9-Backend |

**Demo accounts** (created by `npm run seed`)

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@rentforge.io` | `Admin@123` |
| Owner | `owner@rentforge.io` | `Owner@123` |
| Customer | `customer@rentforge.io` | `Customer@123` |

## Purpose

Most professional equipment sits idle most of the year. RentForge makes it easy to find the right tool for a job, book it with clear terms, pay securely through Stripe and keep a permanent rental record — while giving owners an approval-based workflow and admins the moderation tools to keep the marketplace trustworthy.

## Key features

### Public experience

- Animated home page with search, six featured approved listings, category browser, reviews, "how it works", owner CTA and FAQ sections.
- Public catalogue with **server-side** search, category/rental-type/availability filters, **price range**, sorting (newest, price, name A–Z / Z–A) and pagination.
- Responsive three-column equipment grid, purpose-built empty/error states and a custom 404 page.
- About, How It Works and Contact pages.

### Authentication and roles

- Email/password registration (name, email, photo URL **or imgbb upload**, password) with uppercase, lowercase and 6+ character rules, plus optional Google sign-in.
- Better Auth with the MongoDB adapter, secure session cookies and a server-side JWT bridge to the Express API.
- Three roles: `customer` (default), `owner` and `admin`, enforced in the UI, in Next.js route groups and by Express middleware (`verifyToken`, `verifyRenter`, `verifyOwner`, `verifyAdmin`).
- Customers can safely enable owner tools from their profile (`PATCH /api/users/me/become-owner`); the role is re-read from MongoDB, so the owner workspace is available immediately (owner and renter dashboards are separate workspaces). Admin role changes take effect immediately too because both apps resolve roles from the database on every request.
- Private routes survive a full reload: the proxy only checks the Better Auth session cookie, so signed-in users are not bounced to `/login`.

### Renting

- Private equipment details page with full specs, terms, owner information, favorite toggle and a Book Now modal (dates, quantity, contact, delivery address, notes).
- Equipment reviews on the details page: renters with a completed rental can publish a rating and comment, and the section shows the average score.
- Stripe Checkout with server-calculated totals. Payments are confirmed both on the success page and through a signature-verified webhook; stock is decremented exactly once.
- Payment success page with receipt, booking summary and processing/retry states.
- Customer dashboard: My Rentals (table with booking date, cancel pending bookings), Favorites (table with View Details + Remove) and Profile.
- Owner dashboard: overview with earnings/bookings charts, Add Equipment with imgbb uploads, My Equipment (table with update/delete/preview), My Equipment Rental approvals and My Profile.
- Admin dashboard: overview analytics, All Users (role management and guarded deletion), All Equipment (approve/reject/update/delete), All Rentals and My Profile.

### Design and UX

- Warm paper/ember/forge visual system with strong contrast, consistent spacing and reusable UI primitives.
- Framer Motion in the banner, featured equipment and category sections; reduced-motion support.
- Light/dark theme, mobile navigation, dashboard drawer, toast notifications and SweetAlert confirmations.
- Loading skeletons, route-level error boundaries and empty states throughout.
- `robots` safeguards on private, auth and payment pages, plus generated `robots.txt` and `sitemap.xml` files that advertise only the public pages (listing details are login-gated).
- Server-side rendering for all role-protected routes.

## Tech stack

**Front end:** Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, shadcn/base-nova, HeroUI, Framer Motion, Better Auth (MongoDB adapter), MongoDB driver, Recharts, SweetAlert2, Sonner, lucide-react, react-icons, imgbb.

**Back end:** Node.js, Express 5, MongoDB driver, JWT (`jsonwebtoken`), Stripe, cors, dotenv.

## Project structure

```
src/
├─ app/
│  ├─ (public pages)/          home, all-equipment, equipment/[id], about, how-it-works, contact
│  ├─ login/, register/        Better Auth flows
│  ├─ dashboard/               role groups for customer, owner and admin pages
│  ├─ payment/success/         Stripe confirmation + receipt
│  └─ api/                     Better Auth handler + backend JWT bridge
├─ components/                 layout, home, equipment, dashboard, auth, payment, contact
├─ hooks/                      use-api data fetching
└─ lib/                        api clients, auth, roles, formatting, server guards
```

## Local setup

### 1. Prerequisites

- Node.js 22+ (a few Tailwind tooling dependencies require it)
- A MongoDB database (Atlas or local)
- A Stripe account with a test secret key
- Optional: Google OAuth credentials and an imgbb API key

### 2. Configure environment

Copy the example file and fill in real values:

```bash
cp .env.example .env.local
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | yes | Public URL of this app |
| `NEXT_PUBLIC_API_URL` | yes | Express API base URL (no trailing slash) |
| `BETTER_AUTH_SECRET` | yes | Long random secret used by Better Auth |
| `BETTER_AUTH_URL` / `NEXT_PUBLIC_BETTER_AUTH_URL` | yes | Same origin as the app |
| `BETTER_AUTH_TRUSTED_ORIGINS` | no | Extra comma-separated origins allowed to start sign-in (Vercel previews, staging, a second port) |
| `BETTER_AUTH_MONGODB_URI` | yes | MongoDB connection string |
| `BETTER_AUTH_DB_NAME` | no | Defaults to `equipment-rental` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | no | Enables Google sign-in |
| `NEXT_PUBLIC_IMGBB_API_KEY` | no | Enables image uploads (URLs always work) |
| `JWT_SECRET` | yes | Must be identical to the Express API's `JWT_SECRET` |
| `JWT_ISSUER` / `JWT_AUDIENCE` | yes | Must match the API's values (`rentforge:auth` / `rentforge:api`) or every API call returns 401 |

Run the backend first (see its README), then:

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### 3. Seed demo data

The seed script creates the demo accounts, 15 equipment listings (including two pending for moderation), six published reviews, a saved favorite and a few bookings/payments (including one completed rental so the equipment review form can be tried out):

```bash
npm run seed
```

The login page can fill any of the demo accounts with one click.

## How authentication connects to the API

1. Better Auth owns identity and sessions (email/password + Google).
2. The browser calls `POST /api/backend-token`; the Next.js server verifies the Better Auth session and signs a short-lived JWT with the shared `JWT_SECRET`.
3. `authFetch` sends that JWT to Express.
4. Express `verifyToken` verifies the JWT, then re-reads the user from MongoDB so role changes and deletions apply immediately.
5. Next.js route groups call `requireRole("customer" | "owner" | "admin")` server-side (re-reading the role from MongoDB); Express routes apply `verifyRenter` / `verifyOwner` / `verifyAdmin`.

## Stripe flow

1. Booking modal → `POST /api/payments/create-checkout-session` (server calculates the total).
2. Customer pays on Stripe Checkout.
3. Stripe redirects to `/payment/success?session_id=…&booking_id=…`.
4. The success page calls `POST /api/payments/confirm`; the webhook (`checkout.session.completed`) does the same reconciliation.
5. A shared `settlePaidBooking` helper guarantees the booking is marked paid and stock is decremented only once.

If the API has no `STRIPE_SECRET_KEY`, the same endpoint returns a sandbox URL instead of failing. The customer lands on `/payment/sandbox?booking_id=…`, reviews the same server-calculated total and confirms through `POST /api/payments/sandbox-confirm`. The booking, `payments` record and stock decrement are identical — only the card charge is skipped. Adding a Stripe key switches the flow back to real Stripe Checkout automatically.

For local webhook testing:

```bash
stripe listen --forward-to localhost:5000/api/payments/webhook
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run seed` | Seed demo users, equipment, reviews, bookings and payments |

## Deployment

Deploy the API first: the front end needs its URL, and the API needs the front-end URL for CORS. `front-end/render.yaml` and `backend/render.yaml` are included so both deploys are one click.

### 1. Back end

Deploy the Express API (Render, Railway, Fly.io or similar) with `MONGODB_URI`, `DB_NAME`, `JWT_SECRET`, `JWT_ISSUER`, `JWT_AUDIENCE`, `CLIENT_URL` and `NODE_ENV=production`. Add `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET` for real card payments; without them checkout uses the built-in sandbox. Confirm `GET /health` returns `{"ok":true}` before continuing. Register the production Stripe webhook at `https://<api-domain>/api/payments/webhook` when Stripe is enabled.

### 2. Front end (Render)

1. Import the repository and set the root directory to the front-end package.
2. Add every variable from the table above, using production values. At minimum: `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_BETTER_AUTH_URL`, `BETTER_AUTH_TRUSTED_ORIGINS`, `BETTER_AUTH_MONGODB_URI`, `BETTER_AUTH_DB_NAME`, `JWT_SECRET`, `JWT_ISSUER`, `JWT_AUDIENCE`.
3. Set `NEXT_PUBLIC_API_URL` to the deployed API URL, and `NEXT_PUBLIC_APP_URL` / `BETTER_AUTH_URL` to the final Render domain.
4. Add that same Render domain to the API's `CLIENT_URL` and to `BETTER_AUTH_TRUSTED_ORIGINS`.
5. Deploy, then open `/login` and confirm a demo account signs in — `INVALID_ORIGIN` there means a URL above is stale.

### 3. Demo data

Run `npm run seed` from the front-end repository with the production `BETTER_AUTH_MONGODB_URI` in scope to create the demo accounts and listings.

> Never commit `.env` files. Use `.env.example` as the template.

## Notes and limitations

- This is an assignment/demo build; Stripe runs in test mode unless live keys are supplied. Without a Stripe secret key the checkout falls back to the sandbox flow described above.
- Payouts to owners are recorded as analytics, not automated bank transfers.
- Contact messages compose an email in the visitor's mail client; no outbound mail service is configured.
- Google sign-in and image uploads are optional for local UI work; the core rental flow needs MongoDB, and Stripe keys enable real card payments (otherwise the sandbox is used).
