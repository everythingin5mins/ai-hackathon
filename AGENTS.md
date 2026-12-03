# Agent Instructions

## Project goal

Build a demo-ready HR web app quickly, with modules that are easy to add, remove, or update. Prefer working end-to-end features over speculative infrastructure or premature abstraction.

## Product principles

- Optimize for a hackathon demo: clear UI, quick setup, realistic sample data, and a reliable happy path.
- Keep HR workflows generic. Do not invent legal, payroll, or company-policy claims.
- Use fictional data only. Do not add real employee personal information or secrets.
- Make modules independently understandable and easy to extend.
- Keep the app usable at common laptop and mobile viewport sizes.

## Technical defaults

Unless the existing project already uses different choices:

- Frontend: React, TypeScript, and Vite.
- Backend: Node.js, TypeScript, and Express.
- Use the existing package manager and project conventions.
- Prefer the simplest persistence option already configured. For a demo, local or seeded data is acceptable if clearly documented.
- Avoid adding dependencies unless they materially speed up delivery or solve a real need.

## Module architecture

Treat a module as a user-facing HR capability, such as Directory, Leave, or Onboarding.

- Register modules in one central module registry.
- Keep each module’s pages, components, and module-specific types together.
- Use shared layout, navigation, UI components, and API helpers where useful.
- Avoid building a plugin framework or generic CRUD engine for this template.
- A module should be possible to add by implementing its page, registering its navigation entry, and adding its API/data needs.
- Hide modules the app does not support instead of showing dead links.

## Implementation workflow

1. Inspect the existing project before changing its structure.
2. Identify the smallest complete user workflow that satisfies the request.
3. Build the UI and API together when the feature needs both.
4. Add or update sample data so the feature can be demonstrated immediately.
5. Run the relevant lint, type-check, test, and build commands available in the project.
6. Summarize what changed, how to run it, and any known limitations.

## Quality and safety

- Validate user input at API boundaries.
- Handle loading, empty, success, and error states in the UI.
- Do not expose secrets or trust client-side role checks as authorization.
- Keep personal data out of logs and error messages.
- Use accessible labels, semantic HTML, and keyboard-operable controls.
- Do not claim a feature is secure, compliant, or production-ready without appropriate implementation and review.

## Scope control

- Prefer a small working feature to broad unfinished scaffolding.
- Do not rewrite unrelated code or introduce infrastructure solely for hypothetical future needs.
- If a requested feature needs a policy decision, make the behavior configurable or use a clearly labeled demo default.
