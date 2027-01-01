# wrunn

Marketing site and live demos for [wrunn.com](https://wrunn.com). Built with Next.js App Router, TypeScript, and Tailwind CSS for Vercel.

## Pages

- `/` — editorial homepage, activation gallery, and custom pass form
- `/coffee` — Ninth Cup Coffee continuity demo
- `/cpg` — CPG sampling attribution demo
- `/festival` — festival and sponsor ROI demo
- `POST /api/contact` — custom pass request intake

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run typecheck
npm run build
```

## Environment variables

Copy `.env.example` to `.env.local` for local overrides. Do not commit `.env` files.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_COFFEE_PASS_URL` | Optional override for the coffee pass. Defaults to `https://www.campusrun.network/c/ninth-cup-coffee-0001-sr5a`. |
| `NEXT_PUBLIC_CPG_PASS_URL` | Signed Apple Wallet link for the CPG demo |
| `NEXT_PUBLIC_FESTIVAL_PASS_URL` | Signed Apple Wallet link for the festival demo |
| `CONTACT_WEBHOOK_URL` | Optional webhook for demo requests |
| `RESEND_API_KEY` | Optional Resend API key |
| `CONTACT_FROM_EMAIL` | Optional Resend from address |
| `CONTACT_TO_EMAIL` | Optional inbox for demo requests |

Coffee Add to Apple Wallet buttons and QR codes use the live Ninth Cup pass by default. CPG and festival still open a preview until their pass URLs are set. Drop a new URL into the matching Vercel environment variable to override any vertical with no code change.

The contact form validates and succeeds without webhook or Resend credentials. Add those variables when you want leads delivered automatically.

## Analytics

Vercel Web Analytics records page views, referrers, and key actions. Custom events never include names, emails, LinkedIn URLs, or message text.

## Deploy

Connect this repository to Vercel. The production host is `wrunn.com`. Enable Web Analytics on the Vercel project so `/_vercel/insights` can collect visits.
