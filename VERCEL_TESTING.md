# Test Lashmakers Academy on Vercel first

The application is designed to work on a normal `*.vercel.app` URL before any custom domain is connected.

## Fastest test deployment

1. Unzip the project.
2. Put the `lashmakers-academy` folder in a GitHub repository, then import that repository at Vercel; **or** run `npx vercel` from this folder.
3. Vercel should auto-detect **Next.js**. Keep the root directory as the project root and use the normal Next.js defaults.
4. For the first UI test you do **not** need Supabase, Stripe, LiveKit, or a domain. If `DEMO_MODE` is missing, the app intentionally defaults to demo mode.
5. Open the Vercel URL, such as `https://your-project.vercel.app`.
6. Student code: `DEMO2026`.
7. Admin: `/admin/login` with password `admin2026`.
8. Deployment console: `/deploy-check`.

## Recommended Vercel environment variables for a shared staging URL

Add these under Vercel Project → Settings → Environment Variables, then redeploy:

```env
DEMO_MODE=true
ADMIN_PASSWORD=replace-this-before-sharing
SESSION_SECRET=use-a-long-random-value-at-least-32-characters
ADMIN_SESSION_SECRET=use-a-different-long-random-value
APP_ENCRYPTION_KEY=use-a-long-random-value-or-64-hex-characters
ALLOW_INDEXING=false
```

`NEXT_PUBLIC_APP_URL` is optional. The checkout route uses the current request origin, so a Vercel URL can be tested before the custom domain exists.

## What works with zero external services

- Access-code login
- Student dashboard
- Course browsing
- Lesson/progress UI
- Admin login and admin screens
- Course/member/code/live-class form submission
- Simulated membership upgrades
- Live-room UI
- Browser camera/microphone test
- Classroom and broadcast layouts
- Live chat preview

Demo data is intended for UI/flow testing. Vercel Functions are stateless, so admin-created demo records are **not guaranteed to persist permanently** between function instances or deployments.

## Persistent staging test

To test admin-created courses, members, codes and schedules reliably on the `*.vercel.app` URL:

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor. If you want the persistent `DEMO2026` staging account, also run `supabase/demo-seed.sql`.
3. Add to Vercel:

```env
DEMO_MODE=false
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
SESSION_SECRET=...
ADMIN_SESSION_SECRET=...
ADMIN_PASSWORD=...
APP_ENCRYPTION_KEY=...
ALLOW_INDEXING=false
```

You can still leave Stripe and LiveKit disconnected initially. Those pages will show setup errors until their credentials are added.

## Test real subscriptions on the Vercel URL

Add Stripe **test mode** keys and test Price IDs:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ESSENTIAL=price_...
STRIPE_PRICE_PRO=price_...
STRIPE_PRICE_ELITE=price_...
```

Point the Stripe test webhook to:

`https://YOUR-VERCEL-URL.vercel.app/api/stripe/webhook`

Use the Vercel URL until the custom academy domain is ready.

## Test the real self-hosted live server

Deploy LiveKit separately on your VPS using `deploy/livekit/`, then add:

```env
LIVEKIT_URL=wss://YOUR-LIVEKIT-HOST
LIVEKIT_API_KEY=...
LIVEKIT_API_SECRET=...
```

The website can remain on Vercel while the real-time media server runs on the VPS.

## Before attaching the custom domain

Confirm `/deploy-check` shows the services you want connected. Then:

1. Add `academy.lashmakers.com` in Vercel → Project → Settings → Domains.
2. Update external webhook/callback URLs to use the custom domain where applicable.
3. Set `ALLOW_INDEXING=true` only when the public academy should be indexable.
4. Keep all secrets in Vercel server-side environment variables; never prefix secrets with `NEXT_PUBLIC_`.
