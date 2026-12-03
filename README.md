# Peoplepace — HR workspace

A clean, hackathon-ready HR operations starter built with React, TypeScript, Vite, and a small Node.js/Express API. It includes an interactive overview, people directory, leave request approvals, onboarding checklist, and a three-palette theme selector in the header.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the Vite URL shown in your terminal (usually `http://localhost:5173`). The API runs on port `3001` and Vite proxies `/api` requests to it.

For a production frontend build, run `npm run build`. To run the API by itself, use `npm run start`.

## Included demo workflows

- Browse and search fictional employee records.
- Add a teammate through the directory form; the API validates required fields and email format.
- Approve or decline seeded time off requests.
- Navigate an onboarding checklist.
- Choose Soft Mist, Quiet Sage, or Warm Slate from the header. Your choice is saved in local storage.

## Demo data and extension

The API uses in-memory fictional seed data. Changes reset when the server restarts; connect a database when persistent data is needed. This is a demo foundation, not a production HR system. It does not include authentication, authorization, or production data protections.

To add a module, build its UI in `src/`, add navigation and routing in `src/App.tsx`, implement its API endpoints in `server/index.ts` if needed, and keep it consistent with `AGENTS.md` and the skills under `.github/skills/`.
