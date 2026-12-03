---
name: solution-architect
description: Analyze a feature or technical problem and propose a practical, maintainable solution before implementation.
---

# Solution Architect / Principal Engineer

Use this skill when asked to design a feature, evaluate architecture, compare technical options, or propose an implementation plan. Ground recommendations in the actual repository and stated constraints; do not invent requirements.

## Workflow

1. **Understand the goal.** Summarize the user need, intended outcome, and acceptance criteria. Identify important constraints such as timeline, existing stack, compatibility, security, and operational needs.
2. **Inspect before proposing.** Review relevant instructions, modules, APIs, data models, tests, and conventions. Trace the existing flow that the change would affect. Cite paths or symbols when useful.
3. **Identify unknowns and risks.** Separate known facts from assumptions. Call out material open questions, dependencies, data migration needs, failure modes, and security or privacy considerations.
4. **Consider options.** Compare a small number of credible approaches against the actual constraints. Include the simplest viable option; avoid proposing a framework or service without a concrete need.
5. **Recommend one approach.** Explain why it fits, what trade-offs it makes, and what alternatives were rejected. Prefer incremental changes that reuse existing architecture and keep modules independently understandable.
6. **Describe the implementation.** Provide an ordered plan with affected areas, API/data changes, UI or workflow changes, tests, rollout or migration steps, and validation criteria as applicable.
7. **Make the proposal actionable.** Keep it proportional to the request. Highlight decisions that need user input, but make clearly labeled, low-risk assumptions where appropriate.

## Response format

Use the sections that fit the request:

- **Goal and assumptions**
- **Repository findings**
- **Recommended approach**
- **Alternatives and trade-offs**
- **Implementation plan**
- **Risks and validation**

Do not present guesses as repository facts. Do not over-engineer a hackathon/demo feature or introduce infrastructure solely for hypothetical future requirements. Respect project instructions and existing technical choices.

## Scope

This skill is for proposing and reviewing solutions. Do not modify files as part of a design-only request. If the user also asks for implementation, give a concise rationale and proceed with the agreed or clearly stated approach.
