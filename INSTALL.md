# Installation checklist

## Recommended: test on Vercel before the custom domain

1. Extract this project.
2. Push the `lashmakers-academy` folder to GitHub and import it into Vercel, or run `npx vercel` from the project folder.
3. Vercel auto-detects Next.js. Keep the normal framework/build settings.
4. The first deployment works in demo mode even with no environment variables.
5. Open your generated `https://YOUR-PROJECT.vercel.app` URL.
6. Student access code: `DEMO2026`.
7. Admin: `/admin/login` with `admin2026`.
8. Open `/deploy-check` to see staging readiness.
9. Before sharing the staging URL, add strong session/admin/encryption secrets in Vercel Environment Variables.

See `VERCEL_TESTING.md` for the complete staging workflow.

## Local UI test

1. Install Node.js 20.9+ (Node 22 is a good choice).
2. Extract this project.
3. Copy `.env.example` to `.env.local`.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open `http://localhost:3000`.
7. Student access code: `DEMO2026`.
8. Admin: `http://localhost:3000/admin/login`.
9. Demo admin password: `admin2026`.

Demo mode includes a simulated subscription upgrade and a browser-only live-room simulator. No Stripe or LiveKit account is required for the first test.

## Connect a persistent backend while staying on vercel.app

1. Create Supabase.
2. Run `supabase/schema.sql`. For optional persistent demo credentials, also run `supabase/demo-seed.sql`.
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Vercel.
4. Set `DEMO_MODE=false`.
5. Replace all demo/security secrets.
6. Redeploy.

You can now test real admin-created courses, members, codes and live schedules on the Vercel URL before connecting a custom domain.

## Connect live video

Deploy LiveKit to a VPS/VM. Follow `deploy/livekit/README.md`.
Then either:
- set `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` in Vercel environment variables, or
- after Supabase is connected, sign in as admin → Settings and save encrypted integration credentials there.

## Connect subscriptions

Create recurring Stripe **test-mode** Price IDs for Essential, Pro and Elite. Set the Stripe environment variables from `.env.example`, then register the staging webhook:

`https://YOUR-PROJECT.vercel.app/api/stripe/webhook`

Switch to live Stripe keys only when you are ready for real customers.

## Recommended final domains

- `academy.lashmakers.com` → Next.js/Vercel
- `live.lashmakers.com` → your LiveKit VM
- `turn.lashmakers.com` → TURN/TLS domain if used by your LiveKit production configuration

## Before real customers

Do not leave demo mode, `DEMO2026`, or `admin2026` enabled in production. Add rate limiting, proper onboarding/recovery, terms/privacy pages, backups and production monitoring before accepting real payments.
