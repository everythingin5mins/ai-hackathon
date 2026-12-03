---
name: demo-presenter
description: Inspect a completed solution and create an audience-ready, responsive presentation page that explains its user problem, workflow, product value, and verified technology/architecture. Use when asked to prepare, propose, or implement a demo presentation page.
---

# Demo Presenter

Turn a working solution into a clear, credible demo story and, only after the user approves the proposed content and direction, build that story into a presentation page in the existing application.

## Workflow

### 1. Inspect and ground the story

1. Identify the target audience, demo time, desired outcome, and any context the user supplied. Ask only for information that materially changes the story; otherwise state reasonable assumptions.
2. Inspect repository instructions and the implementation: app entry points, supported user workflows, UI, API/data flow, dependencies, and run/build commands. Read relevant docs and tests. Do not rely on the README alone.
3. Make an evidence inventory:
   - **Verified in code/docs:** implemented behavior, actual stack, and architecture.
   - **User-provided context:** problem framing, intended audience, or value claims that are not verifiable from code.
   - **Unknown or proposed:** outcomes, adoption, impact, integrations, or roadmap not demonstrated by the repository.
4. Describe architecture at a demo-appropriate level: user interface → API/service boundaries → data or persistence. Name only technologies and integrations actually present. Clearly label in-memory/demo behavior and unimplemented ideas.
5. Use fictional/sample data only. Do not expose secrets, real employee personal information, internal-only details, or sensitive implementation data in presentation copy.

### 2. Propose before editing (required approval gate)

Before changing code, provide a compact proposal for confirmation:

- audience and one-sentence story;
- suggested page outline and demo flow;
- key copy, evidence-backed product/architecture claims, and any user-context framing;
- visual direction and how the page will be embedded in the current app;
- assumptions, unknowns, and claims intentionally excluded.

Ask the user to confirm or revise the proposal. Do not create, embed, or integrate the presentation page until the user explicitly approves the content and direction. If they do not approve, continue refining the proposal only. A request to add or improve this skill is not approval to build a presentation page.

### 3. Implement after confirmation

1. Follow the repository's UI/UX skill and existing frontend conventions. Keep implementation focused; avoid new dependencies unless necessary.
2. Add a cohesive presentation experience that fits the existing app (for example, an explicit route or navigation entry) without disrupting existing HR workflows. Do not expose dead links or make the presentation replace the app's normal entry point.
3. Use a concise narrative such as: problem/context → solution → audience walkthrough → how it works → verified technology/architecture → demo limitations/next step. Adapt the outline to the confirmed audience; do not force sections that add no value.
4. Make it demo-ready: strong visual hierarchy, readable typography, responsive laptop/mobile layouts, accessible semantic structure and keyboard-operable controls. If using slides or navigation controls, include visible focus, clear current position, and sensible previous/next behavior. Provide a graceful path back to the app.
5. Prefer repository assets and existing design tokens. Avoid remote assets, fabricated metrics, decorative complexity, and unsupported claims. Make all sample content clearly fictional where relevant.
6. Handle loading/error states only if the page actually depends on runtime data; do not add a needless API or persistence layer for static presentation content.
7. Run available checks (at minimum the project build/typecheck) and report results, run instructions, and any limitations.

## Content and quality guardrails

- Explain what is implemented today separately from proposed future work.
- Do not invent business results, customer testimonials, compliance/security assurances, policies, or operational guarantees.
- Describe an architecture from observed code, not from framework defaults or assumptions.
- Keep wording audience-first: explain the benefit and workflow before implementation jargon; include technical detail when the audience needs it.
- Keep the presentation optional, easy to find, easy to exit, and independent from core workflow state.
- If user context conflicts with repository evidence, flag the discrepancy and ask how to frame it rather than silently presenting it as fact.
