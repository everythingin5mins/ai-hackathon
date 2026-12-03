---
name: add-hr-module
description: Add or update a user-facing HR capability in this app while keeping it easy to demo and maintain.
---

# Add or Update an HR Module

Use this skill when implementing a capability such as an employee directory, leave requests, onboarding checklist, or announcements.

## Steps

1. Inspect the app's existing module registry, routes, navigation, UI patterns, API helpers, and data model.
2. Define the smallest useful demo workflow. Identify its user, primary action, and visible result.
3. Keep module-specific pages, components, and types together using the existing project structure.
4. Add the module to the central registry and navigation. Do not add dead links or unsupported placeholder screens.
5. Connect to the existing API and persistence approach. If the project uses demo data, keep it fictional and easy to reset.
6. Include loading, empty, success, and error states where relevant.
7. Validate inputs on the server when an API is involved. Do not treat frontend checks as authorization.
8. Add or update tests if the project has a test setup; otherwise verify the primary workflow manually.
9. Run the available checks and report what was verified and what remains a demo limitation.

## Guidelines

- Match existing conventions before introducing new abstractions.
- Avoid building a generic plugin system or CRUD framework for a single feature.
- Keep the module easy to disable or replace.
- Use neutral, configurable demo defaults for policies such as approval steps or leave categories.
- Never use real employee personal data in fixtures.
