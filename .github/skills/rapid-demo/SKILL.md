---
name: rapid-demo
description: Turn an app idea into a polished, reliable hackathon demo with a focused end-to-end workflow.
---

# Build a Rapid Demo

Use this skill when prioritizing or implementing a feature under hackathon time constraints.

## Steps

1. Confirm the demo's main audience and the one workflow they should understand.
2. Prioritize a complete happy path over breadth: entry point, main action, visible outcome.
3. Reuse existing components and dependencies before adding new ones.
4. Use clearly labeled fictional seed data so the app is useful immediately after startup.
5. Make the primary action obvious and provide feedback after it succeeds or fails.
6. Ensure the app has a sensible empty state and does not rely on hidden setup steps.
7. Run the available build and type-check commands; fix regressions caused by the change.
8. State any shortcuts explicitly, especially in-memory persistence, mocked integrations, and demo-only access controls.

## Scope rules

- Do not add infrastructure that is not needed to demonstrate the workflow.
- Do not leave primary buttons inert; implement their action or label them as unavailable.
- Do not imply that mocked integrations or demo security controls are production-ready.
- Prefer a small number of cohesive screens over many incomplete modules.
