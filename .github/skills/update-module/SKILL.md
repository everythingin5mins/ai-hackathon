---
name: update-module
description: Safely modify an existing HR module's UI, behavior, or data flow without disrupting other modules.
---

# Update an Existing Module

Use this skill when changing an existing HR capability.

## Steps

1. Locate the module's route, registry entry, UI, API calls, and related types or data.
2. Trace the existing user workflow before changing behavior.
3. Make the smallest change that satisfies the request and preserve shared navigation and layout conventions.
4. Update validation, loading/error states, and fictional fixtures if the change affects them.
5. Check whether the change affects other modules or shared components.
6. Run relevant tests and available build/type checks.
7. Summarize the behavior change and note any limitations.

## Guidelines

- Avoid unrelated refactors.
- Keep API contracts and frontend types aligned.
- Do not silently change demo policy defaults; make changes visible and configurable where practical.
- If a requested change would require real HR policy or legal guidance, flag that dependency rather than inventing a rule.
