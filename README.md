# Lashmakers Academy — Full-stack MVP

A private, code-gated education platform with:
- Private invitation/access codes
- Member levels: Guest, Essential, Pro, Elite
- Recorded courses + lesson progress
- Live classes embedded directly in the site
- Self-hosted LiveKit support (no Zoom dependency)
- Stripe recurring subscriptions
- Admin dashboard
- Course creation
- Live-session scheduling
- Access-code generation
- Encrypted integration-secret storage
- Demo mode that works before Supabase/Stripe/LiveKit are connected
- Responsive premium dark UI

## 1. Run the demo

Requirements: Node.js 20+ recommended.

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open:
- Student: http://localhost:3000
- Code: `DEMO2026`
- Admin: http://localhost:3000/admin/login
- Demo admin password: `admin2026`

The demo does not require Supabase, Stripe or LiveKit. Live-room UI will show "not connected" until you add LiveKit credentials.

## 2. Connect Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor.
3. Change `.env.local`:
   - `DEMO_MODE=false`
   - `SUPABASE_URL=...`
   - `SUPABASE_SERVICE_ROLE_KEY=...`
4. Generate strong values for:
   - `SESSION_SECRET`
   - `ADMIN_SESSION_SECRET`
   - `ADMIN_PASSWORD`
   - `APP_ENCRYPTION_KEY`

Generate a 64-character encryption key:
```bash
openssl rand -hex 32
```

Important: `SUPABASE_SERVICE_ROLE_KEY`, LiveKit secrets, Stripe secret keys, and encryption keys must NEVER be prefixed with `NEXT_PUBLIC_`.

## 3. Self-host LiveKit

This application uses LiveKit for the Zoom-style browser classroom.

The frontend uses LiveKit's React components. The backend creates short-lived room tokens with `livekit-server-sdk`, so the API secret is never exposed in the browser.

For a real server, follow `deploy/livekit/README.md`. After deployment, set:
```env
LIVEKIT_URL=wss://live.yourdomain.com
LIVEKIT_API_KEY=...
LIVEKIT_API_SECRET=...
```

Alternatively, save these through Admin → Settings. Database-stored secret values are encrypted using AES-256-GCM and `APP_ENCRYPTION_KEY`.

## 4. Stripe subscriptions

Create three recurring monthly Stripe prices and put their Price IDs in:
```env
STRIPE_PRICE_ESSENTIAL=price_...
STRIPE_PRICE_PRO=price_...
STRIPE_PRICE_ELITE=price_...
```

Set:
```env
STRIPE_SECRET_KEY=sk_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

Webhook endpoint:
`https://YOUR-DOMAIN.com/api/stripe/webhook`

Listen for at least:
- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`

The webhook updates the member's plan/status.

## 5. Deploy the web app

Vercel is the easiest deployment for the Next.js application:
1. Push this folder to GitHub.
2. Import the repo in Vercel.
3. Add the environment variables.
4. Deploy.
5. Point `academy.yourdomain.com` to the Vercel project.

LiveKit should be on its own VPS/VM such as `live.yourdomain.com`; do not try to run the WebRTC server inside Vercel.

## 6. Current MVP boundary

The app is a production-shaped MVP, not a complete enterprise LMS. It includes the core architecture and working integration points.

Before opening it to paying customers, add:
- Email verification / proper member onboarding rather than placeholder email for generic invite codes.
- Rate limiting on access-code and admin login endpoints.
- Atomic code-redemption transaction/RPC to avoid race conditions at very high concurrency.
- Admin lesson editor + media upload/encoding workflow.
- Transactional email provider.
- Privacy policy, terms, refund policy, tax handling.
- LiveKit observability/backups/monitoring.
- Video recording/egress if you want live sessions automatically saved.
- Proper device/session management if you want strict device limits.
- Optional DRM/signed HLS for high-value recorded courses.

## Architecture

```text
Students
   |
academy.yourdomain.com  (Next.js)
   |---- Access-code session
   |---- Courses / progress
   |---- Admin
   |---- Stripe Checkout
   |
   +---- Supabase Postgres
   |
   +---- live.yourdomain.com
           Self-hosted LiveKit
           WebRTC audio/video/chat/screenshare
```

## Security model

- Student access uses an HttpOnly signed cookie.
- Admin uses a separate HttpOnly signed cookie and secret.
- LiveKit tokens are generated server-side and scoped to a single room.
- LiveKit API secret is never returned to the browser.
- Integration secrets stored in Supabase are AES-256-GCM encrypted.
- Supabase RLS is enabled; browser clients are not used for privileged database writes.
- Stripe webhook signatures are verified.

## Suggested next build steps

1. Add a full visual lesson builder to Admin.
2. Add member creation/editing and email-based onboarding.
3. Add video upload + HLS pipeline.
4. Add LiveKit Egress recording and "Publish recording as lesson".
5. Add community/feed and instructor announcements.
6. Add mobile push/email reminders for live classes.
7. Add certificates/quizzes only after the core product proves demand.


## Vercel-first testing

This build can be deployed to a `*.vercel.app` URL before a custom domain is connected. With demo mode enabled, Stripe subscriptions and the LiveKit room are simulated so the full interface can be reviewed without external infrastructure. Open `/deploy-check` on the deployed app for a connection/readiness dashboard.

For the complete staging-to-production procedure, read `VERCEL_TESTING.md`.

**Important:** demo mutations use temporary server memory and are not durable on serverless deployments. Connect Supabase while still on the Vercel URL when you want persistent admin testing.
