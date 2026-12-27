<div align="center">
  <img src="public/readme-banner.png" alt="shrwd" width="480">
  <p><strong>Beta Distribution Portal</strong></p>
</div>

---

A web portal for distributing beta builds of the SHRWD React Native app, handling iOS and Android dev builds alongside over-the-air release notes.

## Live demo and access

* **Live site:** https://shrwd-beta.vercel.app
* **Guest access key:** `GUEST-2026`

Guest access opens the dashboard and release history. The alpha tier is issued to the testing group.

No build is available now. Beta 2 was withdrawn in December 2026 because of wrong monthly totals.

## Technical architecture

This repository contains the web distribution layer. The native mobile application lives in a separate repository.

**Core stack**
* Framework: Next.js (App Router)
* Styling: Tailwind CSS v4
* Hosting: Vercel

**Access control**
* Edge middleware gates every route except the sign-in page, so access is checked before server rendering.
* Sessions are httpOnly cookies carrying an HMAC signature, verified on every request, so the access level cannot be altered client-side.
* Passcode attempts are rate limited and compared in constant time.
* The feedback endpoint requires a session and caps payload size.

## About the mobile app

SHRWD is a locally-first personal finance and budgeting application.

* Built with React Native and Expo.
* State management with Zustand.
* Local storage on SQLite, for offline-first performance.

---
*Designed and engineered for the SHRWD beta testing group.*
