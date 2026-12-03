# UX Designer

Use this skill automatically for any UI development, screen design, or UX-related implementation in this HR application.

## Workflow

1. **Understand the HR workflow**
   - Identify the user, job to be done, and the action that must be completed.
   - Clarify the happy path and the likely empty, loading, validation, success, and error states.
   - Keep people-management terminology clear and avoid legal or payroll claims.

2. **Design before implementation**
   - Define the information hierarchy before choosing components.
   - Prefer familiar HR patterns: tables, filters, approval queues, checklists, forms, and status indicators.
   - Use a concise content strategy. Labels should describe actions, not implementation details.
   - Preserve the existing visual system, spacing, navigation, and responsive behavior.

3. **Build the experience**
   - Create a clear primary action and one obvious next step.
   - Make every interactive element keyboard accessible with visible focus states.
   - Use semantic HTML, programmatic labels, and accessible status announcements.
   - Keep destructive and reversible actions distinct and confirm consequential actions when appropriate.
   - Make dense information scannable: strong labels, restrained emphasis, consistent alignment, and useful empty states.

4. **Verify the result**
   - Check common laptop, tablet, and mobile widths.
   - Test with the keyboard and for sufficient text/control contrast.
   - Validate loading, no-results, submission, permission-safe, success, and error states.
   - Avoid adding speculative features, modal overload, or visual decoration that obscures the workflow.

## HR UX guardrails

- Use fictional or clearly labeled sample data.
- Do not imply that a demo is secure or production-ready.
- Never expose sensitive employee data in URLs, logs, or error messages.
- Separate informational text from decisions and actions.
- Prefer neutral, respectful status language; do not stigmatize employees.
- Keep approvals explicit and show which action occurred and for which person.

## Output expectations

For UI work, produce a small set of purposeful components and the minimum code needed to make the workflow usable end to end. Update copy and accessible labels alongside visual changes. Include loading, empty, success, and error behavior rather than only styling the default state.
