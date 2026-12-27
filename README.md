<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/readme-logo-dark.png">
    <img src="public/readme-logo-light.png" alt="shrwd" width="260">
  </picture>
  <p><strong>The home of the Shrwd beta</strong></p>
</div>

---

Shrwd is a budgeting app that works by importing your bank statements. It's in private beta, on Android only for now.

This is the beta site, where people ask to join and testers get the app.

**[Request beta access](https://shrwd-beta.vercel.app/join)**

## Pages

| Page | For |
| :--- | :--- |
| `/join` | anyone who wants to join the beta |
| `/` | testers signing in with a key |
| `/dashboard` | installing the app |
| `/releases` | what changed in each version |

## Run it locally

```bash
npm install
npm run dev
```

Add these to `.env.local`:

| Setting | What it does |
| :--- | :--- |
| `SESSION_SECRET` | signs sessions |
| `ALPHA_PASSCODE` | tester key |
| `GUEST_PASSCODE` | guest key |
| `BETA_OWNER_EMAIL` | where beta requests go |
| `RESEND_API_KEY` | sends beta requests |
| `FEEDBACK_WEBHOOK_URL` | where feedback goes |

Run `npm run lint` and `npm test` before pushing.

## Built with

Next.js, TypeScript and Tailwind CSS.
