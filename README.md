<div align="center">
  <img src="public/readme-banner.png" alt="shrwd" width="480">
  <p><strong>Beta Distribution Portal</strong></p>
</div>

---

A web portal for distributing beta builds of the SHRWD React Native app, handling Android builds alongside over-the-air release notes.

## Live demo and access

* **Live site:** https://shrwd-beta.vercel.app
* **Guest access key:** `GUEST-2026`

Guest access opens the dashboard and release history. The alpha tier is issued to the testing group.

No build is available right now.

## Technical architecture

This repository contains the web distribution layer. The native mobile application lives in a separate repository.

**Core stack**
* Framework: Next.js (App Router)
* Styling: Tailwind CSS v4
* Hosting: Vercel

**Access**
* Every page needs a key except sign-in and beta requests.

## Beta requests

Anyone can ask to join at `/join`. Requests open once these are set:

* `BETA_OWNER_EMAIL`: where requests go
* `RESEND_API_KEY`: sends the email

## About the mobile app

SHRWD is a locally-first personal finance and budgeting application.

* Built with React Native and Expo.
* State management with Zustand.
* Local storage on SQLite, for offline-first performance.

---
*Designed and engineered for the SHRWD beta testing group.*
