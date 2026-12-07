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
| Customer (extra) | `ayesha@rentforge.io` | `Demo@123` |
| Customer (extra) | `tanvir@rentforge.io` | `Demo@123` |

## Live deployment status

| Area | Status |
| --- | --- |
| Public pages, auth, dashboards, booking flow | Live at <https://a-9-frontend.onrender.com/> |
| Stripe Checkout | Live in test mode; pay with card `4242 4242 4242 4242`, any future expiry and any CVC |
| Google sign-in | Implemented; turns on when `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` are set on Render ([steps](#4-enable-google-sign-in)) |
| imgbb uploads | Implemented; turns on when `NEXT_PUBLIC_IMGBB_API_KEY` is set and the build cache is cleared ([steps](#5-enable-imgbb-uploads)) |
| Database | One MongoDB Atlas database shared by Better Auth and the Express API |
| Hosting | Render free plan — the first request after a pause can take 30–60 seconds |

Until the Google and imgbb keys are added, email/password registration and direct image URLs cover the same flows.

## Recent updates (December 2026)

- Google sign-in and imgbb uploads are wired end to end; both activate when their credentials are present. Setup steps are in [Enable Google sign-in](#4-enable-google-sign-in) and [Enable imgbb uploads](#5-enable-imgbb-uploads).
- Checkout falls back to a built-in sandbox when the API has no Stripe key, so a booking never dead-ends. Real Stripe Checkout returns automatically when the key is configured.
- All three dashboards are complete: full-width layouts, real tables, profile pages, Recharts analytics, booking actions and admin moderation.
- Page weight was reduced for slow connections: the unused HeroUI stylesheet was removed (CSS 734 KB → 275 KB) and photos are requested at the size they render (home images 1.0 MB → 457 KB), with preconnect hints and lazy loading below the fold.
- Public pages use server-side search, filtering, sorting and pagination; private routes survive a hard reload for signed-in users.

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
- Light/dark theme, mobile navigation, a collapsible dashboard menu, toast notifications and SweetAlert confirmations.
- Loading skeletons, route-level error boundaries and empty states throughout.
- `robots` safeguards on private, auth and payment pages, plus generated `robots.txt` and `sitemap.xml` files that advertise only the public pages (listing details are login-gated).
- Server-side rendering for all role-protected routes.

## Tech stack

| Layer | Packages |
| --- | --- |
| Framework | `next` 16 (App Router, Turbopack), `react` 19, `react-dom` 19 |
| Auth and data | `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `jsonwebtoken` |
| UI and styling | `tailwindcss` v4, `@tailwindcss/turbopack`, `shadcn`, `@shadcn/react`, `@base-ui/react`, `class-variance-authority`, `cn`, `tw-animate-css` |
| Motion and charts | `framer-motion`, `recharts` |
| Feedback and icons | `sonner`, `sweetalert2`, `lucide-react`, `react-icons` |
| Widgets | `react-day-picker`, `cmdk`, `input-otp`, `embla-carousel-react`, `react-resizable-panels`, `shiki` |
| Images | imgbb REST API through `fetch` + `FormData` (no npm client) |
| Tooling | `eslint`, `eslint-config-next`, `babel-plugin-react-compiler` |

**API:** Node.js 20.19+, Express 5, MongoDB driver, `jsonwebtoken`, Stripe, `dotenv`, `cors`, `cookie-parser` and `nodemon` for development.

## Project structure

```
src/
├─ app/
│  ├─ (public pages)/          home, all-equipment, equipment/[id], about, how-it-works, contact
│  ├─ login/, register/        Better Auth flows
│  ├─ dashboard/               role groups for customer, owner and admin pages
│  ├─ payment/                 Stripe success page + sandbox checkout
│  └─ api/                     Better Auth handler + backend JWT bridge
├─ components/                 layout, home, equipment, dashboard, auth, payment, contact
├─ hooks/                      use-api data fetching
├─ lib/                        api clients, auth, roles, formatting, image sizing, server guards
└─ proxy.js                    session-cookie guard for private routes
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
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | for Google sign-in | Enables Google sign-in (see [Enable Google sign-in](#4-enable-google-sign-in)) |
| `NEXT_PUBLIC_IMGBB_API_KEY` | for image uploads | Enables imgbb uploads. It is inlined at build time, so redeploy with a cleared cache after changing it. Direct image URLs always work. |
| `JWT_SECRET` | yes | Must be identical to the Express API's `JWT_SECRET` |
| `JWT_ISSUER` / `JWT_AUDIENCE` | yes | Must match the API's values (`rentforge:auth` / `rentforge:api`) or every API call returns 401 |

Run the backend first (see its README), then:

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### 3. Seed demo data

The seed script creates five demo accounts, 15 equipment listings (including two pending for moderation), six published reviews, a saved favorite and a few bookings/payments (including one completed rental so the equipment review form can be tried out):

```bash
npm run seed
```

The login page can fill any of the demo accounts with one click.

### 4. Enable Google sign-in

1. In Google Cloud Console create an OAuth client of type **Web application**.
2. Authorized JavaScript origin: `http://localhost:3000` and `https://a-9-frontend.onrender.com`.
3. Authorized redirect URI: `http://localhost:3000/api/auth/callback/google` and `https://a-9-frontend.onrender.com/api/auth/callback/google`.
4. Put `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env.local` and in the Render environment.
5. Restart the app. New Google accounts are created with the `customer` role by default.

If the provider is missing, the login page shows a friendly message and email/password still works.

### 5. Enable imgbb uploads

1. Get a free API key from <https://api.imgbb.com/>.
2. Set `NEXT_PUBLIC_IMGBB_API_KEY` in `.env.local` and in the Render environment.
3. Restart locally. On Render, use **Manual Deploy → Clear build cache & deploy**, because `NEXT_PUBLIC_*` values are baked into the client bundle at build time.

Uploads are used by the registration photo field, the profile editor and Add Equipment. Without a key the same forms accept a direct image URL.

## How authentication connects to the API

1. Better Auth owns identity and sessions (email/password + Google).
2. The browser calls `POST /api/backend-token`; the Next.js server verifies the Better Auth session and signs a short-lived JWT with the shared `JWT_SECRET`.
3. `authFetch` sends that JWT to Express.
4. Express `verifyToken` verifies the JWT, then re-reads the user from MongoDB so role changes and deletions apply immediately.
5. Next.js route groups call `requireRole("customer" | "owner" | "admin")` server-side (re-reading the role from MongoDB); Express routes apply `verifyRenter` / `verifyOwner` / `verifyAdmin`.

## Stripe flow

1. Booking modal → `POST /api/payments/create-checkout-session` (server calculates the total, checks stock and creates the booking as `unpaid`).
2. Customer pays on Stripe Checkout.
3. Stripe redirects to `/payment/success?session_id=…&booking_id=…`.
4. The success page calls `POST /api/payments/confirm`; the webhook (`checkout.session.completed`) does the same reconciliation.
5. A shared `settlePaidBooking` helper guarantees the booking is marked paid and stock is decremented only once.

If the API has no `STRIPE_SECRET_KEY`, the same endpoint returns a sandbox URL instead of failing. The customer lands on `/payment/sandbox?booking_id=…`, reviews the same server-calculated total and confirms through `POST /api/payments/sandbox-confirm`. The booking, `payments` record and stock decrement are identical — only the card charge is skipped. Adding a Stripe key switches the flow back to real Stripe Checkout automatically.

For local webhook testing:

```bash
stripe listen --forward-to localhost:5000/api/payments/webhook
```

## End-to-end test checklist

1. Sign in as `customer@rentforge.io` / `Customer@123`.
2. Open any approved listing, choose a start/end date and quantity, then **Book now**.
3. Confirm the server-calculated total and continue to Stripe Checkout.
4. Pay with `4242 4242 4242 4242`, any future expiry, any CVC and any postal code.
5. The success page confirms the booking; **My Rentals** shows `paid` / `confirmed` and the quantity is reduced once.
6. Sign in as `owner@rentforge.io` to see the booking under **My Equipment Rental**, and as `admin@rentforge.io` to see it under **All Rentals**.
7. Admin can also approve or reject pending listings and change user roles; owner and admin overviews show live charts.

With a sandbox deployment (no Stripe key), step 4 happens on `/payment/sandbox` and no card is charged, but the booking, payment record and stock update are identical.

## Verification snapshot (December 2026)

Checked against the live deployment and the latest commits:

- Home returns six approved featured listings (`limit(6)`), six category cards and four review cards (the API holds six published reviews).
- Catalogue search, category, rental-type, price-range and availability filters all return filtered results; `sort=price_asc`, `sort=price_desc` and newest order correctly; `page=2` returns the next nine listings.
- Anonymous visits to `/dashboard/*` and `/equipment/:id` redirect to `/login` with a `callbackUrl`; signed-in customers, owners and admins load their own dashboards after a hard reload. Role guards redirect users who open another role's workspace.
- Stripe Checkout returns a real `cs_test_…` session and the sandbox endpoint is disabled whenever `STRIPE_SECRET_KEY` is present.
- Admin analytics returns users, equipment, bookings, pending approvals, completed rentals, customers, owners, revenue and monthly bookings. Owner analytics returns listings, bookings, pending requests, completed rentals, earnings and monthly earnings. Recharts renders both trends.
- CORS accepts the live frontend origin and rejects unknown origins. `/health` reports `{"ok":true,"database":"connected"}`.
- Loading, error, `global-error` and branded 404 pages are present; the persisted theme survives reloads via `localStorage["rentforge-theme"]`.

## Performance and reliability

- CSS: the unused HeroUI stylesheet was removed, taking the bundle from 734 KB to 275 KB.
- Images: `src/lib/image.js` rewrites Unsplash URLs to the width each slot actually renders (hero 900, cards 640, table thumbnails 160); below-the-fold images are lazy and decoded asynchronously, the hero is eager, and `images.unsplash.com` plus the API origin are preconnected.
- API: MongoDB indexes are created at startup, search terms are regex-escaped, and public listings are paginated on the server.
- Auth: the Better Auth client uses the same-origin default, so a stale local URL cannot break sign-in on the deployed domain.
- Private routes read the session cookie in `src/proxy.js`, then verify the role on the server, so reloading never bounces a signed-in user to `/login`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run seed` | Seed demo users, equipment, reviews, bookings and payments |

## Deployment

Deploy the API first: the front end needs its URL, and the API needs the front-end URL for CORS. Both repositories include a `render.yaml` blueprint, so either service can be created with **New + → Blueprint** or manually as a Web Service.

### 1. Back end

Deploy the Express API (Render, Railway, Fly.io or similar) with `MONGODB_URI`, `DB_NAME`, `JWT_SECRET`, `JWT_ISSUER`, `JWT_AUDIENCE`, `CLIENT_URL` and `NODE_ENV=production`. Add `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET` for real card payments; without them checkout uses the built-in sandbox. Confirm `GET /health` returns `{"ok":true}` before continuing. Register the production Stripe webhook at `https://<api-domain>/api/payments/webhook` when Stripe is enabled.

### 2. Front end (Render)

1. Import the front-end repository, or create a Web Service with this repository as the root.
2. Add every variable from the table above, using production values. At minimum: `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_BETTER_AUTH_URL`, `BETTER_AUTH_TRUSTED_ORIGINS`, `BETTER_AUTH_MONGODB_URI`, `BETTER_AUTH_DB_NAME`, `JWT_SECRET`, `JWT_ISSUER`, `JWT_AUDIENCE`.
3. Add `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` for Google sign-in and `NEXT_PUBLIC_IMGBB_API_KEY` for uploads. Both are optional for the core flow but required for those two features.
4. Set `NEXT_PUBLIC_API_URL` to the deployed API URL, and `NEXT_PUBLIC_APP_URL` / `BETTER_AUTH_URL` to the final Render domain.
5. Add that same Render domain to the API's `CLIENT_URL` and to `BETTER_AUTH_TRUSTED_ORIGINS`.
6. Deploy, then open `/login` and confirm a demo account signs in — `INVALID_ORIGIN` there means a URL above is stale.
7. After changing any `NEXT_PUBLIC_*` value, run **Manual Deploy → Clear build cache & deploy**. Next.js inlines those values during `next build`, so a normal restart keeps the old ones.

### 3. Demo data

Run `npm run seed` from the front-end repository with the production `BETTER_AUTH_MONGODB_URI` in scope to create the demo accounts and listings.

> Never commit `.env` files. Use `.env.example` as the template.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| `INVALID_ORIGIN` on sign-in | `BETTER_AUTH_URL`, `NEXT_PUBLIC_BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL` and `BETTER_AUTH_TRUSTED_ORIGINS` must all use the exact deployed origin (scheme included). |
| Every API call returns `401` | `JWT_SECRET` must be byte-identical in both Render services; `JWT_ISSUER` and `JWT_AUDIENCE` must also match. |
| Browser reports a CORS error | Add the exact frontend origin to the API's `CLIENT_URL` and redeploy the API. |
| Google button still says it is unavailable | Add both Google keys to Render, verify the redirect URI `https://a-9-frontend.onrender.com/api/auth/callback/google`, then redeploy. |
| Upload says it is unavailable | `NEXT_PUBLIC_IMGBB_API_KEY` is missing or was added without clearing the build cache. |
| A `NEXT_PUBLIC_*` change has no effect | Next.js inlines these values at build time — use **Manual Deploy → Clear build cache & deploy**. |
| First visit shows a gateway timeout | The free Render instance is waking up; retry after 30–60 seconds. |
| Product images are broken | The field needs a direct image URL (ending in `.jpg`, `.png`, `.webp`, etc.), not a page URL. |

## Notes and limitations

- This is an assignment/demo build; Stripe runs in test mode unless live keys are supplied. Without a Stripe secret key the checkout falls back to the sandbox flow described above, and the sandbox endpoint refuses to run once a key is set.
- Availability is quantity-based: the API rejects a request larger than the remaining quantity and decrements stock once after payment. There is no per-date overlap calendar, and stock is not automatically returned when a rental ends.
- The booking row is created before the redirect (so Stripe metadata can reference it) with `paymentStatus: "unpaid"`; it becomes `paid` / `confirmed` only after the payment is confirmed.
- Payouts to owners are recorded as analytics, not automated bank transfers.
- Contact messages compose an email in the visitor's mail client; no outbound mail service is configured.
- Google sign-in and imgbb uploads need the credentials described above. Email/password registration and direct image URLs work without them.
- Optional items implemented: pagination and the persisted dark/light theme. Not implemented: the `node-cron` auto-completion job and booking email notifications.
- The live demo runs on Render's free plan, which sleeps after inactivity. The first request after a pause can take 30–60 seconds; open the site once before a demo.
- Demo data is created by `npm run seed`: 5 accounts (admin, owner and three customers), 15 listings (13 approved, 2 pending), 6 published reviews, a favorite and several paid/pending bookings with matching `payments` rows. Re-running the seed is idempotent for users, listings and reviews.
