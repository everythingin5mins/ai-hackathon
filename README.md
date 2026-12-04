# Peoplepace — HR workspace

A clean, hackathon-ready HR operations starter built with React, TypeScript, Vite, and a small Node.js/Express API. It includes an interactive overview, people directory, leave request approvals, onboarding checklist, career pathways and skill-gap exploration, and three themes.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the Vite URL shown in your terminal (usually `http://localhost:5173`). The API runs on port `3001` and Vite proxies `/api` requests to it.

For a production frontend build, run `npm run build`. To run the API by itself, use `npm run start`.

## Career pathways demo

Open **Career pathways**, choose a fictional associate and target role, and select **Explore pathway**. The module displays an explainable skill-match score, skill gaps, suggested learning, and example milestones. All fixtures and skill levels are fictional; scores are simple weighted-by-requirement comparisons and are not employment decisions.

The default insight is deterministic, so the demo works without an LLM. To connect a custom lite LLM endpoint, configure the API process with `CAREER_LLM_ENDPOINT` and optionally `CAREER_LLM_API_KEY`. The server sends a `POST` JSON body shaped as `{ "task": "career-pathway-summary", "input": { "currentRole", "aspiration", "targetRole", "readiness", "gaps", "learning" } }`; return `{ "summary": "..." }`. The call has an 8-second timeout and falls back to the local summary on errors or invalid output. Keep credentials server-side. The model generates explanatory text only; role matching and scores remain deterministic.

## Included demo workflows

- Browse and search fictional employee records.
- Add a teammate through the directory form; the API validates required fields and email format.
- Approve or decline seeded time off requests.
- Navigate an onboarding checklist.
- Explore personalized fictional career pathways and skill gaps.
- Choose Soft Mist, Quiet Sage, or Warm Slate from the header. Your choice is saved in local storage.

## Demo data and extension

The API uses in-memory fictional seed data. Changes reset when the server restarts; connect a database when persistent data is needed. This is a demo foundation, not a production HR system. It does not include authentication, authorization, real integrations, or production data protections.

To add a module, build its UI in `src/`, add navigation in `src/App.tsx`, implement its API endpoints in `server/index.ts` if needed, and keep it consistent with `AGENTS.md` and the skills under `.github/skills/`.
