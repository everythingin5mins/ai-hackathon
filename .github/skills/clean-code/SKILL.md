---
name: clean-code
 description: Apply practical clean-code principles when writing or refactoring code, keeping changes readable, focused, and consistent with the project.
---

# Clean Code

Use this skill when implementing or refactoring code and when asked to improve code quality. Optimize for clarity and changeability rather than cleverness or style preferences.

## Workflow

1. Read the surrounding code, project instructions, and existing tests before editing. Follow local conventions unless they create a concrete problem.
2. State the behavior that must remain true, then make the smallest cohesive change that delivers it.
3. Keep functions and components focused on one understandable task. Extract helpers only when doing so clarifies intent or removes meaningful duplication.
4. Name variables, functions, types, and files for their domain purpose. Prefer explicit names over unexplained abbreviations or generic names such as `data` and `handleThing`.
5. Keep related behavior and data together. Separate concerns at real boundaries; avoid speculative layers, indirection, and abstractions used only once without a clear benefit.
6. Make state changes and side effects easy to find. Validate untrusted input at boundaries, handle expected failures explicitly, and avoid hiding errors with broad catches or silent fallbacks.
7. Preserve type safety. Avoid `any`, unsafe casts, and duplicated types when a reliable existing type can be reused; do not add complexity merely to eliminate a harmless repetition.
8. Remove dead code and update relevant tests, docs, and fixtures. Do not mix unrelated cleanup into a feature change.
9. Run relevant tests, lint, type-check, or build commands available in the repository. Report checks that could not be run.

## Review checklist

- Can a teammate understand the intent without tracing unnecessary indirection?
- Are names and control flow clear, including edge cases and errors?
- Is the change scoped to the requested behavior?
- Are inputs, state transitions, and side effects handled at the right boundary?
- Do tests cover the behavior that could regress?

Prefer a straightforward solution over a clever one. Clean code is contextual: do not apply rules mechanically when they make the code less clear or conflict with established project patterns.
